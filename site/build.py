#!/usr/bin/env python3
"""Gera o site estatico em docs/ a partir dos .md e do codigo do repositorio.

Uso: python3 site/build.py

Cada pasta da raiz que tem um trilha.json vira uma "trilha" (uma aba no site).
O site nao tem backend: e HTML + CSS + JS, publicado pela Vercel.
"""
import hashlib
import json
import os
import re
import shutil

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(RAIZ, "site")
SAIDA = os.path.join(RAIZ, "docs")
REPO = "https://github.com/RodrigVF/c-for-non-beginners"
IGNORAR = {".git", "docs", "site", ".vercel", "node_modules"}
EXT_CODIGO = {".c": "c", ".h": "c", ".sh": "bash", ".py": "python",
              ".txt": "plaintext", ".json": "json"}


def arquivos():
    for pasta, dirs, nomes in os.walk(RAIZ):
        dirs[:] = sorted(d for d in dirs if d not in IGNORAR)
        for n in sorted(x for x in nomes if not x.startswith(".env")):
            yield os.path.relpath(os.path.join(pasta, n), RAIZ)


def id_da_pagina(rel):
    if os.path.basename(rel) == "README.md":
        return os.path.dirname(rel)
    return rel[:-3]


def titulo_md(texto, padrao):
    m = re.search(r"^# (.+)$", texto, re.M)
    return m.group(1) if m else padrao


def carregar():
    paginas = {}
    codigos = {}
    for rel in arquivos():
        ext = os.path.splitext(rel)[1]
        if ext != ".md" and ext not in EXT_CODIGO and os.path.basename(rel) != "Makefile":
            continue
        texto = open(os.path.join(RAIZ, rel), encoding="utf-8").read()
        if ext == ".md":
            paginas[rel] = texto
        elif ext in EXT_CODIGO and os.path.basename(rel) != "trilha.json":
            codigos[rel] = {"lang": EXT_CODIGO[ext], "texto": texto}
        elif os.path.basename(rel) == "Makefile":
            codigos[rel] = {"lang": "makefile", "texto": texto}
    return paginas, codigos


def achar_trilhas():
    trilhas = []
    for d in sorted(os.listdir(RAIZ)):
        cfg = os.path.join(RAIZ, d, "trilha.json")
        if d not in IGNORAR and os.path.isfile(cfg):
            t = json.load(open(cfg, encoding="utf-8"))
            t["id"] = d
            trilhas.append(t)
    return sorted(trilhas, key=lambda t: (t.get("ordem", 99), t["id"]))


def extras_da_trilha(local, pasta_local, prefixo, paginas, codigos):
    """Links extras nas páginas que seguem o formato aulas/exercícios/respostas."""
    extras = []
    p = prefixo + "/"
    if pasta_local.startswith("01-exemplos/") and pasta_local.count("/") == 1:
        fs = [c for c in codigos if c.startswith(p + pasta_local + "/")]
        if fs:
            extras.append("\n\n---\n\n## Arquivos desta aula\n")
            extras += ["- [`%s`](#/arquivo/%s)" % (c[len(p + pasta_local) + 1:], c)
                       for c in fs]
    if pasta_local.startswith("02-exercicios/") and pasta_local != "02-exercicios/simulados":
        mod = pasta_local.split("/")[1]
        resp = sorted(x for x in paginas
                      if x.startswith(p + "03-respostas/%s/" % mod))
        if resp:
            extras.append("\n\n---\n\n## Respostas deste módulo\n")
            extras.append("Tente antes de abrir.\n")
            extras += ["- [%s](#/%s)" % (
                titulo_md(paginas[x], x).replace("Resposta — ", ""), id_da_pagina(x))
                for x in resp]
    if pasta_local.startswith("03-respostas/") and pasta_local.count("/") == 2:
        fonte = [c for c in codigos if c.startswith(p + pasta_local + "/")]
        if fonte:
            fn = os.path.splitext(os.path.basename(fonte[0]))[0]
            t = [c for c in codigos if c.startswith(p + "testes/%s/" % fn)]
            if t:
                extras.append("\n\n---\n\n## Teste usado pelo `run.sh`\n")
                extras += ["- [`%s`](#/arquivo/%s)" % (c[len(p):], c) for c in t]
    return extras


def itens_numerados(linhas):
    """Separa uma lista numerada em markdown ('1. ...') em itens, com as linhas de continuação."""
    itens = []
    em_codigo = False
    for linha in linhas:
        if linha.strip().startswith("```"):
            em_codigo = not em_codigo
        m = None if em_codigo else re.match(r"^(\d+)\.(?:\s+(.*))?$", linha)
        if m:
            itens.append([m.group(2) or ""])
        elif itens:
            itens[-1].append(linha[3:] if linha.startswith("   ") else linha)
    return ["\n".join(i).strip() for i in itens]


def cartoes_de_revisao(pid, texto, titulo):
    """Extrai as perguntas de fixação de uma aula e as respostas do bloco <details>."""
    m = re.search(r"^## Perguntas de fixação\s*$(.*)", texto, re.M | re.S)
    if not m:
        return []
    resto = m.group(1)
    if "<details>" not in resto:
        return []
    perguntas_txt, _, depois = resto.partition("<details>")
    respostas_txt = depois.partition("</details>")[0]
    respostas_txt = re.sub(r"<summary>.*?</summary>", "", respostas_txt)
    respostas_txt = re.split(r"^Mini-exercício", respostas_txt, flags=re.M)[0]
    perguntas = itens_numerados(perguntas_txt.split("\n"))
    respostas = itens_numerados(respostas_txt.split("\n"))
    if not perguntas or len(perguntas) != len(respostas):
        print("  aviso: revisão ignorada em %s (%d perguntas, %d respostas)"
              % (pid, len(perguntas), len(respostas)))
        return []
    return [{"id": pid, "aula": titulo, "q": q, "a": a}
            for q, a in zip(perguntas, respostas)]


def nav_trilha_completa(pre, pags, inicio="Visão geral"):
    """Menu de uma trilha com aulas, exercícios, simulados e respostas."""
    def tit(pid):
        return pags[pid]["titulo"]

    def curto(pid):
        t = re.sub(r"^(Aula )?\d+ — ", "", tit(pid))
        return re.sub(r"^Resposta — ", "", t)

    def nome_modulo(m):
        pid = pre + "/02-exercicios/" + m
        return tit(pid).split(" — ")[0] if pid in pags else m

    aulas = sorted(p for p in pags if re.match(r"^" + pre + r"/01-exemplos/\d\d-", p))
    mods = sorted(p.split("/")[2] for p in pags
                  if re.match(r"^" + pre + r"/02-exercicios/\d\d-[^/]+$", p))
    simulados = sorted(p for p in pags if re.match(r"^" + pre + r"/02-exercicios/simulados/simulado-\d+$", p))
    extras = [{"id": pre + "/02-exercicios/comandos-man", "titulo": "Comandos man para C"}] \
        if pre + "/02-exercicios/comandos-man" in pags else []
    comeco = [{"id": pre, "titulo": inicio}]
    if pre + "/testes" in pags:
        comeco.append({"id": pre + "/testes", "titulo": "Como os testes funcionam"})
    if pre + "/03-respostas" in pags:
        comeco.append({"id": pre + "/03-respostas", "titulo": "Índice das respostas"})
    sim = [{"id": pre + "/02-exercicios/simulados", "titulo": "Simulados cronometrados"}] + [
        {"id": p, "titulo": "Simulado " + p[-2:]} for p in simulados] \
        if pre + "/02-exercicios/simulados" in pags else []
    nav = [
        {"grupo": "Começo", "itens": comeco},
        {"grupo": "Aulas", "itens": [
            {"id": pre + "/01-exemplos", "titulo": "Índice das aulas"}] + [
            {"id": p, "titulo": "%s · %s" % (p.split("/")[2][:2], curto(p))}
            for p in aulas]},
        {"grupo": "Exercícios", "itens": [
            {"id": pre + "/02-exercicios", "titulo": "Como fazer"}] + [
            {"id": pre + "/02-exercicios/" + m, "titulo": nome_modulo(m)} for m in mods] + sim + extras},
    ]
    for mod in mods + (["simulados"] if sim else []):
        ids = sorted(p for p in pags if p.startswith(pre + "/03-respostas/%s/" % mod))
        rotulo = "Simulados" if mod == "simulados" else nome_modulo(mod)
        nav.append({"grupo": "Respostas · " + rotulo, "fechado": True,
                    "itens": [{"id": p, "titulo": curto(p).split(": ")[-1]}
                              for p in ids]})
    return nav


def nav_generica(pre, pags):
    """Menu para trilhas novas: as páginas das subpastas, em ordem alfabética."""
    ids = sorted(p for p in pags if p.startswith(pre + "/"))

    def titulo(pid):
        return re.sub(r"^\d+\s*[—–-]\s*", "", pags[pid]["titulo"])

    return [
        {"grupo": "Começo", "itens": [{"id": pre, "titulo": "Visão geral"}]},
        {"grupo": "Aulas", "itens": [
            {"id": p, "titulo": "%s · %s" % (p.split("/")[1][:2], titulo(p))
             if re.match(r"^\d\d", p.split("/")[1]) else titulo(p)}
            for p in ids]},
    ]


def main():
    paginas, codigos = carregar()
    trilhas = achar_trilhas()
    ids_trilha = {t["id"] for t in trilhas}

    def resolve(md_rel, link):
        if re.match(r"^(https?:|mailto:|#)", link):
            return link
        alvo = link.partition("#")[0]
        p = os.path.normpath(os.path.join(os.path.dirname(md_rel), alvo))
        if p == ".":
            p = ""
        if p in paginas:
            return "#/" + id_da_pagina(p)
        leia = os.path.join(p, "README.md") if p else "README.md"
        if leia in paginas:
            return "#/" + id_da_pagina(leia)
        if p in codigos:
            return "#/arquivo/" + p
        if os.path.isdir(os.path.join(RAIZ, p)):
            return REPO + "/tree/main/" + p
        return REPO + "/blob/main/" + p

    saida = {}
    for rel, texto in paginas.items():
        pid = id_da_pagina(rel)
        trilha = rel.split("/")[0] if rel.split("/")[0] in ids_trilha else ""
        texto_links = re.sub(r"\]\(([^)\s]+)\)",
                             lambda m: "](" + resolve(rel, m.group(1)) + ")", texto)
        extras = []
        pasta_local = ""
        if trilha:
            pasta_local = os.path.dirname(rel)[len(trilha) + 1:]
            extras = extras_da_trilha(rel, pasta_local, trilha, paginas, codigos)
        saida[pid] = {
            "titulo": titulo_md(texto, pid),
            "md": texto_links + "\n".join(extras),
            "resposta": pasta_local.startswith("03-respostas/") and pasta_local.count("/") >= 2,
            "trilha": trilha,
        }

    for t in trilhas:
        t["revisao"] = []
        for pid in sorted(saida):
            if saida[pid]["trilha"] == t["id"]:
                t["revisao"] += cartoes_de_revisao(pid, saida[pid]["md"], saida[pid]["titulo"])
        if os.path.isdir(os.path.join(RAIZ, t["id"], "01-exemplos")):
            t["nav"] = nav_trilha_completa(t["id"], saida, t.get("inicio", "Visão geral"))
        else:
            t["nav"] = nav_generica(t["id"], saida)
        if t["revisao"]:
            t["nav"][0]["itens"].insert(1, {"id": "revisao/" + t["id"],
                                            "titulo": "🧠 Revisão rápida"})
        for g in t["nav"]:
            for it in g["itens"]:
                it["titulo"] = it["titulo"].replace("`", "")

    config = json.load(open(os.path.join(SITE, "config.json"), encoding="utf-8"))
    conteudo = {"paginas": saida, "arquivos": codigos, "trilhas": trilhas,
                "repo": REPO, "config": config}
    js = "window.CONTEUDO = " + json.dumps(conteudo, ensure_ascii=False) + ";\n"
    h = hashlib.sha1(js.encode())
    for n in sorted(os.listdir(SITE)):
        if n not in ("build.py", "config.json"):
            h.update(open(os.path.join(SITE, n), "rb").read())
    versao = h.hexdigest()[:10]

    if os.path.isdir(SAIDA):
        shutil.rmtree(SAIDA)
    os.makedirs(SAIDA)
    open(os.path.join(SAIDA, "conteudo.js"), "w", encoding="utf-8").write(js)
    for n in ["index.html", "app.js", "style.css", "sw.js", "icon.svg",
              "manifest.webmanifest"]:
        t = open(os.path.join(SITE, n), encoding="utf-8").read()
        t = t.replace("__VERSAO__", versao)
        open(os.path.join(SAIDA, n), "w", encoding="utf-8").write(t)
    for n in sorted(os.listdir(SITE)):
        if n.endswith(".png"):
            shutil.copy(os.path.join(SITE, n), os.path.join(SAIDA, n))
    open(os.path.join(SAIDA, ".nojekyll"), "w").close()
    print("site gerado em docs/ (versao %s): %d trilha(s), %d paginas, %d arquivos de codigo"
          % (versao, len(trilhas), len(saida), len(codigos)))


if __name__ == "__main__":
    main()
