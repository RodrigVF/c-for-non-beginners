(function () {
  "use strict";

  var C = window.CONTEUDO;
  C.arquivos = window.ARQUIVOS;

  /* ---------- idioma (textos em site/locales/*.json) ---------- */
  var recursos = {};
  recursos[C.idioma] = { translation: C.textos };
  i18next.init({ lng: C.idioma, resources: recursos, initImmediate: false, interpolation: { escapeValue: false } });
  function tr(chave, opcoes) { return i18next.t(chave, opcoes); }
  var el = function (id) { return document.getElementById(id); };
  var menu = el("menu");
  var fundo = el("fundo");
  var main = el("conteudo");
  var reveladas = {};

  function ler(chave, padrao) {
    try {
      var v = localStorage.getItem(chave);
      return v === null ? padrao : JSON.parse(v);
    } catch (e) { return padrao; }
  }
  function gravar(chave, valor) {
    try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) { /* sem storage: tudo bem */ }
  }

  document.querySelectorAll("[data-i18n-aria]").forEach(function (n) { n.setAttribute("aria-label", tr(n.getAttribute("data-i18n-aria"))); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (n) { n.placeholder = tr(n.getAttribute("data-i18n-placeholder")); });
  document.querySelector('meta[name="description"]').content = tr("site.descricao");

  /* botão PT/EN: recarrega a mesma página no outro idioma */
  function desenharIdioma() {
    var outro = C.idioma === "pt" ? "en" : "pt";
    var b = el("btn-idioma");
    b.href = "?lang=" + outro + location.hash;
    b.textContent = outro.toUpperCase();
    b.lang = b.hreflang = outro === "pt" ? "pt-BR" : "en";
    b.title = tr("topo.outroIdioma");
    b.setAttribute("aria-label", tr("topo.outroIdioma"));
  }

  /* ---------- trilhas ---------- */
  var trilhas = C.trilhas;
  var porId = {};
  trilhas.forEach(function (t) {
    porId[t.id] = t;
    t.ordem = [];
    t.grupoDe = {};
    t.nav.forEach(function (g) {
      g.itens.forEach(function (it) {
        if (t.ordem.indexOf(it.id) < 0 && it.id.indexOf("revisao/") !== 0) t.ordem.push(it.id);
        if (!(it.id in t.grupoDe)) t.grupoDe[it.id] = g.grupo;
      });
    });
    t.aulas = t.ordem.filter(function (id) { return /\/01-exemplos\/\d\d-/.test(id); });
  });
  var PADRAO = trilhas.length ? trilhas[0].id : "";

  function trilhaDe(id) {
    if (C.paginas[id]) return porId[C.paginas[id].trilha] || null;
    if (String(id).indexOf("revisao/") === 0) return porId[String(id).slice(8)] || null;
    return porId[String(id).split("/")[0]] || null;
  }

  /* endereços antigos que mudaram de nome */
  var RENOMES = [
    ["/piscine-42", "/fundamentos"],
    ["/shell00", "/01-shell"], ["/c00-basico", "/02-basico"], ["/c01-ponteiros", "/03-ponteiros"],
    ["/c02-strings", "/04-strings"], ["/c03-memoria", "/05-memoria"], ["/c04-recursao", "/06-recursao"],
    ["/c05-programas", "/07-programas"], ["/c06-desafios", "/08-desafios"],
    ["/02-exercicios/exames/man", "/02-exercicios/comandos-man"],
    ["/exames/exame-0", "/simulados/simulado-0"], ["/exames", "/simulados"],
    ["/01-headers-e-arquivos", "/01-exemplos/01-headers-e-arquivos"],
    ["/02-struct-typedef", "/01-exemplos/02-struct-typedef"], ["/03-makefile", "/01-exemplos/03-makefile"]
  ];
  function renomear(rota) {
    var s = "/" + rota;
    RENOMES.forEach(function (r) { s = s.split(r[0]).join(r[1]); });
    return s.slice(1);
  }

  /* procura uma página antiga (renomeada ou sem o prefixo da trilha) */
  function acharEmTrilha(rotaAntiga) {
    var nova = renomear(rotaAntiga);
    if (C.paginas[nova]) return nova;
    for (var i = 0; i < trilhas.length; i++) {
      var id = trilhas[i].id + "/" + nova;
      if (C.paginas[id]) return id;
    }
    return null;
  }
  function acharArquivoEmTrilha(caminho) {
    var novo = renomear(caminho);
    if (C.arquivos[novo]) return novo;
    for (var i = 0; i < trilhas.length; i++) {
      var c = trilhas[i].id + "/" + novo;
      if (C.arquivos[c]) return c;
    }
    return null;
  }

  /* migra o progresso salvo antes das abas existirem (ids sem o prefixo da trilha) */
  var feitos = ler("cfnb-feitos", {});
  (function () {
    var mudou = false;
    Object.keys(feitos).forEach(function (k) {
      if (C.paginas[k] && k !== "") return;
      var novo = k === "" ? PADRAO : acharEmTrilha(k);
      if (novo && C.paginas[novo]) { feitos[novo] = feitos[k]; }
      delete feitos[k];
      mudou = true;
    });
    if (mudou) gravar("cfnb-feitos", feitos);
  })();

  function tituloNav(id) {
    var t = trilhaDe(id);
    if (t) {
      for (var i = 0; i < t.nav.length; i++)
        for (var j = 0; j < t.nav[i].itens.length; j++)
          if (t.nav[i].itens[j].id === id) {
            var it = t.nav[i].itens[j];
            return it.tipo === "exercicios" ? tr("nav.exerciciosDe", { grupo: t.nav[i].grupo }) : it.titulo;
          }
    }
    return C.paginas[id] ? C.paginas[id].titulo.replace(/`/g, "") : id;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- abas e menu ---------- */
  function desenharAbas(t) {
    var html = '<a class="aba' + (!t ? " ativa" : "") + '" href="#/">' + esc(tr("topo.inicio")) + "</a>";
    trilhas.forEach(function (x) {
      html += '<a class="aba' + (t && t.id === x.id ? " ativa" : "") + '" href="#/' + esc(x.id) + '">' +
        (x.emoji ? '<span aria-hidden="true">' + esc(x.emoji) + "</span> " : "") + esc(x.curto || x.titulo) + "</a>";
    });
    el("abas").innerHTML = html;
    el("abas-topo").innerHTML = html;
    var ativa = el("abas").querySelector(".ativa");
    if (ativa) el("abas").scrollLeft = Math.max(0, ativa.offsetLeft - 18);
  }

  function abrirMenu(abrir) {
    menu.classList.toggle("aberto", abrir);
    fundo.hidden = !abrir;
    el("btn-menu").setAttribute("aria-expanded", abrir ? "true" : "false");
    document.body.style.overflow = abrir ? "hidden" : "";
  }
  el("btn-menu").addEventListener("click", function () { abrirMenu(!menu.classList.contains("aberto")); });
  fundo.addEventListener("click", function () { abrirMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") abrirMenu(false); });

  /* sanfona: abrir um grupo do menu fecha os outros */
  el("arvore").addEventListener("toggle", function (e) {
    var d = e.target;
    if (!d.open || !d.classList || !d.classList.contains("grupo")) return;
    el("arvore").querySelectorAll("details.grupo[open]").forEach(function (o) { if (o !== d) o.open = false; });
  }, true);

  function desenharMenu(atual, t) {
    var html = '<details class="grupo"' + (t ? "" : " open") + "><summary>" + esc(tr("topo.trilhas")) + "</summary>" +
      '<a class="item' + (atual === "" ? " atual" : "") + '" href="#/"><span>' + esc(tr("topo.inicio")) + "</span></a>";
    trilhas.forEach(function (x) {
      html += '<a class="item' + (t && t.id === x.id ? " na-trilha" : "") +
        '" href="#/' + esc(x.id) + '"><span>' + esc((x.emoji ? x.emoji + " " : "") + x.titulo) + "</span></a>";
    });
    html += "</details>";
    if (t) {
      t.nav.forEach(function (g) {
        var temAtual = g.itens.some(function (it) { return it.id === atual; });
        var aberto = temAtual;
        html += '<details class="grupo"' + (aberto ? " open" : "") + "><summary>" + esc(g.grupo) + "</summary>";
        g.itens.forEach(function (it) {
          var num = /^(\d\d) · (.*)$/.exec(it.titulo);
          html += '<a class="item' + (it.id === atual ? " atual" : "") + '" href="#/' + esc(it.id) + '">' +
            (num ? '<span class="num">' + num[1] + "</span><span>" + esc(num[2]) + "</span>" : "<span>" + esc(it.titulo) + "</span>") +
            (feitos[it.id] ? '<span class="feito" aria-label="' + esc(tr("nav.estudado")) + '">✓</span>' : "") + "</a>";
        });
        html += "</details>";
      });
    }
    el("arvore").innerHTML = html;
    if (t && !el("arvore").querySelector("details[open]")) {
      var primeiro = el("arvore").querySelectorAll("details.grupo")[1];
      if (primeiro) primeiro.open = true;
    }
    var a = el("arvore").querySelector(".atual");
    if (a && a.scrollIntoView && window.innerWidth >= 1000) a.scrollIntoView({ block: "nearest" });
  }

  /* ---------- tema e tamanho da letra ---------- */
  el("btn-tema").addEventListener("click", function () {
    var raiz = document.documentElement;
    var escuroAgora = raiz.getAttribute("data-theme") === "dark" ||
      (!raiz.getAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    var novo = escuroAgora ? "light" : "dark";
    raiz.setAttribute("data-theme", novo);
    try { localStorage.setItem("cfnb-tema", novo); } catch (e) { /* ok */ }
  });
  el("btn-fonte").addEventListener("click", function () {
    var raiz = document.documentElement;
    var atual = Number(raiz.getAttribute("data-fonte") || "2");
    var novo = atual >= 3 ? 1 : atual + 1;
    raiz.setAttribute("data-fonte", String(novo));
    try { localStorage.setItem("cfnb-fonte", String(novo)); } catch (e) { /* ok */ }
  });

  /* ---------- barra de progresso da leitura ---------- */
  var barra = el("progresso");
  function atualizarProgresso() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    barra.style.width = (max > 40 ? Math.min(100, (window.scrollY / max) * 100) : 0) + "%";
  }
  window.addEventListener("scroll", atualizarProgresso, { passive: true });
  window.addEventListener("resize", atualizarProgresso);

  /* ---------- renderização ---------- */
  marked.use({ gfm: true });

  var NOMES_LING = { c: "C", bash: tr("pagina.terminal"), sh: tr("pagina.terminal"), python: "Python", json: "JSON", makefile: "Makefile", make: "Makefile" };

  function dicaDeRolagem(caixa, rolavel) {
    requestAnimationFrame(function () {
      if (rolavel.scrollWidth > rolavel.clientWidth + 4) {
        caixa.classList.add("rola");
        var rotulo = caixa.querySelector(".barra span");
        if (rotulo) rotulo.insertAdjacentHTML("beforeend", ' <em class="deslize">· ' + tr("pagina.deslize") + " →</em>");
        rolavel.addEventListener("scroll", function () {
          caixa.classList.toggle("fim", rolavel.scrollLeft + rolavel.clientWidth >= rolavel.scrollWidth - 8);
        }, { passive: true });
      }
    });
  }

  function semLinguagem(no) {
    if (!no || no.tagName !== "PRE") return false;
    var c = no.querySelector("code");
    return !(c && /language-\w+/.test(c.className)) && !/^(Exercício|Exercise)\s*(\d|:)/.test(no.textContent);
  }

  function blocosDeCodigo(raiz) {
    raiz.querySelectorAll("pre").forEach(function (pre) {
      if (pre.dataset.feito) return;
      var code = pre.querySelector("code");
      var m = code && /language-(\w+)/.exec(code.className);
      var ling = m ? m[1] : "";
      var w = document.createElement("div");
      w.className = "bloco";
      pre.parentNode.insertBefore(w, pre);
      if (NOMES_LING[ling]) {
        if (window.hljs && hljs.getLanguage(ling)) hljs.highlightElement(code);
        var topo = document.createElement("div");
        topo.className = "barra";
        topo.innerHTML = "<span>" + NOMES_LING[ling] + '</span><button class="copiar" type="button">' + tr("pagina.copiar") + "</button>";
        w.appendChild(topo);
        if ((ling === "bash" || ling === "sh")) w.classList.add("terminal");
        var b = topo.querySelector("button");
        b.addEventListener("click", function () {
          var pronto = function () { b.textContent = tr("pagina.copiado"); setTimeout(function () { b.textContent = tr("pagina.copiar"); }, 1500); };
          if (navigator.clipboard) navigator.clipboard.writeText(code.innerText).then(pronto, function () {});
        });
      } else if (/^(Exercício|Exercise)\s*(\d|:)/.test(pre.textContent)) {
        w.classList.add("enunciado");
      } else {
        w.classList.add("diagrama");
      }
      w.appendChild(pre);
      dicaDeRolagem(w, pre);
      /* um bloco de terminal seguido da saída vira uma caixa só */
      var depois = w.nextElementSibling;
      if (w.classList.contains("terminal") && semLinguagem(depois)) {
        depois.dataset.feito = "1";
        var s = document.createElement("div");
        s.className = "saida";
        s.innerHTML = '<span class="rotulo-saida">' + tr("pagina.saida") + "</span>";
        s.appendChild(depois);
        w.appendChild(s);
        dicaDeRolagem(s, depois);
      }
    });
  }

  function tabelas(raiz) {
    raiz.querySelectorAll("table").forEach(function (t) {
      var w = document.createElement("div");
      w.className = "tabela";
      t.parentNode.insertBefore(w, t);
      w.appendChild(t);
      dicaDeRolagem(w, w);
    });
  }

  function citacoes(raiz) {
    raiz.querySelectorAll("blockquote").forEach(function (q) {
      var texto = q.textContent.trim();
      var tipo = null;
      if (/^💡/.test(texto)) tipo = ["dica", tr("pagina.dica")];
      else if (/^⚠️/.test(texto)) tipo = ["atencao", tr("pagina.atencao")];
      if (!tipo) return;
      q.classList.add(tipo[0]);
      var andador = document.createTreeWalker(q, NodeFilter.SHOW_TEXT);
      var no;
      while ((no = andador.nextNode())) {
        if (no.nodeValue.trim()) { no.nodeValue = no.nodeValue.replace(/^\s*(💡|⚠️)\s*/, ""); break; }
      }
      var r = document.createElement("span");
      r.className = "rotulo";
      r.textContent = tipo[1];
      q.insertBefore(r, q.firstChild);
    });
  }

  /* as páginas podem estar em português ou inglês: cada seção tem os dois nomes */
  var SECOES = [
    [/^(É normal estranhar|It's normal to find this odd)/, "acolhe", "🤝"],
    [/^(Mini-exercício|Mini exercise)/, "pratica", "✍️"],
    [/^(Perguntas de fixação|Check yourself)/, "pratica", "❓"],
    [/^(A ideia central|The core idea)/, "ideia", "🎯"],
    [/^(Antes de começar|Por onde começar|Before you start|Where to start)/, "comece", "📌"],
    [/^(Erros comuns|Common mistakes)/, "atencao", "⚠️"],
    [/^(Armadilhas|Pitfalls)/, null, "⚠️"],
    [/^(Casos extremos|Edge cases)/, "nota", "🧪"],
    [/^(Pratique agora|Practice now)/, "pratica", "✍️"],
    [/^(Exercício|Exercise) \d/, "exercicio", null],
    [/^(Arquivos desta aula|Files in this lesson)/, null, "📁"],
    [/^(Rodando o exemplo|Running the example)/, null, "▶️"]
  ];
  function secaoDe(texto) {
    return SECOES.filter(function (x) { return x[0].test(texto); })[0] || [null, null, null];
  }
  function icones(raiz) {
    raiz.querySelectorAll("h2").forEach(function (h) {
      var ic = secaoDe(h.textContent.trim())[2];
      if (ic) h.insertAdjacentHTML("afterbegin", '<span class="ico" aria-hidden="true">' + ic + "</span>");
    });
    raiz.querySelectorAll("details:not(.sumario) > summary").forEach(function (sm) {
      var t = sm.textContent.trim();
      var ic = /^(Dica|Hint)/.test(t) ? "💡" : /^(Respostas?|Ver a resposta|Answers?|See the commented answer)/.test(t) ? "✅" : "";
      if (ic) sm.insertAdjacentHTML("afterbegin", '<span class="ico" aria-hidden="true">' + ic + "</span>");
    });
  }

  function secoes(raiz) {
    Array.prototype.slice.call(raiz.children).forEach(function (h) {
      if (h.tagName !== "H2") return;
      var tipo = secaoDe(h.textContent.trim())[1];
      var caixa = document.createElement("section");
      caixa.className = tipo ? "secao caixa " + tipo : "secao";
      raiz.insertBefore(caixa, h);
      var no = h;
      while (no && !(no !== h && (no.tagName === "H2" || no.tagName === "HR"))) {
        var prox = no.nextElementSibling;
        caixa.appendChild(no);
        no = prox;
      }
    });
  }

  var NIVEIS = { "🟢": "facil", "🟡": "medio", "🔴": "dificil" };
  function niveis(raiz) {
    raiz.querySelectorAll("h2, h3").forEach(function (h) {
      var m = /\s*(🟢|🟡|🔴)\s*$/.exec(h.textContent);
      if (!m) return;
      var n = NIVEIS[m[1]];
      h.innerHTML = h.innerHTML.replace(/\s*(🟢|🟡|🔴)\s*$/, "") + ' <span class="nivel ' + n + '">' + tr("nivel." + n) + "</span>";
    });
  }

  function linhaMeta(raiz) {
    var p = raiz.querySelector("h1 + p");
    if (!p || !/^⏱/.test(p.textContent.trim())) return;
    var partes = p.innerHTML.split(" · ");
    var html = '<span class="chip">' + partes[0].replace(/^\s*⏱️?\s*/, "").replace(/minutos|minutes/, tr("pagina.minLeitura")) + "</span>";
    var tmp = document.createElement("div");
    tmp.innerHTML = partes.slice(1).join(" · ");
    tmp.querySelectorAll("a").forEach(function (a) {
      a.classList.add("chip");
      html += a.outerHTML;
    });
    var div = document.createElement("div");
    div.className = "meta";
    div.innerHTML = html;
    p.replaceWith(div);
  }

  function textoTitulo(h) {
    var c = h.cloneNode(true);
    c.querySelectorAll(".nivel, .ico").forEach(function (x) { x.remove(); });
    return c.textContent.trim();
  }

  function sumario(raiz) {
    var hs = raiz.querySelectorAll("h2");
    if (hs.length < 4) return;
    var html = '<details class="sumario"><summary>' + tr("pagina.nestaPartes", { n: hs.length }) + "</summary><ol>";
    hs.forEach(function (h, i) {
      h.id = "secao-" + i;
      html += '<li><button type="button" data-alvo="secao-' + i + '">' + esc(textoTitulo(h)) + "</button></li>";
    });
    html += "</ol></details>";
    var ancora = raiz.querySelector(".meta") || raiz.querySelector("h1");
    if (!ancora) return;
    ancora.insertAdjacentHTML("afterend", html);
    var lado = '<div class="toc-titulo">' + tr("pagina.nesta") + "</div><ol>";
    hs.forEach(function (h, i) {
      lado += '<li><button type="button" data-alvo="secao-' + i + '">' + esc(textoTitulo(h)) + "</button></li>";
    });
    el("toc").innerHTML = lado + "</ol>";
    el("toc").hidden = false;
    document.querySelectorAll(".sumario button, #toc button").forEach(function (b) {
      b.addEventListener("click", function () { el(b.getAttribute("data-alvo")).scrollIntoView({ behavior: "smooth" }); });
    });
    marcarParteAtual();
  }

  /* marca no painel lateral a parte que está na tela */
  function marcarParteAtual() {
    var hs = main.querySelectorAll("h2[id^='secao-']");
    if (!hs.length || el("toc").hidden) return;
    var atual = 0;
    hs.forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) atual = i; });
    el("toc").querySelectorAll("button").forEach(function (b, i) { b.classList.toggle("ativo", i === atual); });
  }
  window.addEventListener("scroll", marcarParteAtual, { passive: true });

  /* modo de leitura: completa ou resumo (só o essencial, para repassar) */
  var modo = ler("cfnb-modo", "completa");
  function barraDeModo(raiz) {
    if (raiz.querySelectorAll(".secao").length < 3) return;
    var html = '<div class="modo" role="group" aria-label="' + tr("pagina.modo") + '">' +
      '<button type="button" data-modo="completa">' + tr("pagina.completa") + "</button>" +
      '<button type="button" data-modo="resumo">' + tr("pagina.resumo") + "</button></div>";
    var ancora = raiz.querySelector(".meta") || raiz.querySelector("h1");
    if (!ancora) return;
    ancora.insertAdjacentHTML("afterend", html);
    var aplicar = function () {
      raiz.classList.toggle("resumo", modo === "resumo");
      raiz.querySelectorAll(".modo button").forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-modo") === modo ? "true" : "false");
      });
    };
    raiz.querySelectorAll(".modo button").forEach(function (b) {
      b.addEventListener("click", function () {
        modo = b.getAttribute("data-modo");
        gravar("cfnb-modo", modo);
        aplicar();
        marcarParteAtual();
      });
    });
    aplicar();
  }

  function linksExternos(raiz) {
    raiz.querySelectorAll("a[href^='http']").forEach(function (a) {
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  function enfeitar(raiz, completo, semSumario) {
    if (completo) {
      linhaMeta(raiz);
      niveis(raiz);
      citacoes(raiz);
      secoes(raiz);
      raiz.querySelectorAll(".col-intro").forEach(secoes);
      icones(raiz);
      if (!semSumario) { barraDeModo(raiz); sumario(raiz); }
    }
    blocosDeCodigo(raiz);
    tabelas(raiz);
    linksExternos(raiz);
  }

  function rodape(id, t) {
    if (!t) return "";
    var ordem = t.ordem;
    var i = ordem.indexOf(id);
    var html = '<div class="rodape-pagina">';
    if (i >= 0) {
      html += '<label class="estudado"><input type="checkbox" id="chk-feito"' + (feitos[id] ? " checked" : "") +
        "> " + tr("pagina.marcar") + "</label>";
      html += '<div class="navegacao">';
      if (i > 0) html += '<a href="#/' + esc(ordem[i - 1]) + '"><small>← ' + tr("pagina.anterior") + "</small>" + esc(tituloNav(ordem[i - 1])) + "</a>";
      if (i < ordem.length - 1) html += '<a class="prox" href="#/' + esc(ordem[i + 1]) + '"><small>' + tr("pagina.proxima") + " →</small>" + esc(tituloNav(ordem[i + 1])) + "</a>";
      html += "</div>";
    }
    return html + "</div>";
  }

  var CFG = C.config || {};
  var APOIO = CFG.apoio || {};
  /* rodapé do site: uma linha só, fora do conteúdo da página */
  function desenharRodapeSite() {
    var f = el("rodape");
    if (!f) return;
    var partes = [
      '<a href="' + esc(C.repo) + '" target="_blank" rel="noopener" title="' + esc(CFG.licenca || "") + '">' + tr("site.openSource") + '<span class="so-largo"> (MIT · CC BY 4.0)</span></a>',
    ];
    if (APOIO.link) partes.push('<a class="apoiar" href="' + esc(APOIO.link) + '" target="_blank" rel="noopener">' + esc(APOIO.rotulo_link) + "</a>");
    f.innerHTML = '<div class="rodape-dentro">' + partes.join('<span class="sep" aria-hidden="true">·</span>') + "</div>";
  }

  /* página inicial do site: escolhe a trilha */
  function inicioSite(intro) {
    var html = '<div class="hero"><div class="caminho">C4NonBeginners</div>' +
      "<h1>" + tr("site.titulo") + "</h1>" +
      "<p>" + tr("site.chamada") + "</p>" +
      '<p class="selos">' + tr("site.gratuito") + ' · <a href="' + esc(C.repo) + '" target="_blank" rel="noopener">' + tr("site.codigoAberto") + "</a></p></div>" +
      '<div class="inicio-grade home"><div class="col-intro">' + (intro || "") + '</div><div class="col-assuntos">' +
      '<h2 class="titulo-secao">' + tr("topo.trilhas") + '</h2><div class="trilhas">';
    trilhas.forEach(function (t) {
      var total = t.ordem.length;
      var feitas = t.ordem.filter(function (id) { return feitos[id]; }).length;
      html += '<a class="trilha" href="#/' + esc(t.id) + '">' +
        "<strong>" + esc(t.titulo) + "</strong><small>" + esc(t.descricao || "") + "</small>" +
        '<div class="trilho"><span style="width:' + Math.round((feitas / Math.max(1, total)) * 100) + '%"></span></div>' +
        '<small class="progresso-txt">' + tr("trilha.paginasEstudadas", { a: feitas, b: total }) + "</small></a>";
    });
    return html + "</div></div></div>";
  }

  /* os assuntos da trilha, em ordem: aulas e exercícios juntos */
  function assuntos(t) {
    var grupos = t.nav.filter(function (g) { return g.tipo !== "guia" && g.tipo !== "revisao"; });
    if (!grupos.length) return "";
    var html = '<h2 class="titulo-assuntos">' + tr("trilha.assuntos") + '</h2><ol class="assuntos">';
    grupos.forEach(function (g) {
      var aulas = g.itens.filter(function (it) { return /\/01-exemplos\/\d\d-/.test(it.id); });
      var exs = g.itens.filter(function (it) { return it.tipo === "exercicios"; });
      var feitas = g.itens.filter(function (it) { return feitos[it.id]; }).length;
      var partes = [];
      if (aulas.length) partes.push("📖 " + tr("trilha.aulas", { count: aulas.length }));
      exs.forEach(function (it) { partes.push("🛠️ " + tr("trilha.exercicios", { count: it.n })); });
      var sims = g.itens.filter(function (it) { return it.tipo === "simulado"; });
      if (sims.length) partes.push("⏱️ " + tr("trilha.simulados", { count: sims.length }));
      else if (!aulas.length && !exs.length) partes.push(tr("trilha.paginas", { count: g.itens.length }));
      var completo = feitas === g.itens.length;
      html += '<li class="assunto' + (completo ? " completo" : "") + '"><a href="#/' + esc(g.itens[0].id) + '">' +
        "<strong>" + esc(g.grupo) + "</strong>" +
        "<small>" + esc(aulas.map(function (it) { return it.titulo.replace(/^\d\d · /, ""); }).join(" · ") || (sims.length ? tr("trilha.treinos") : tr("trilha.dificeis"))) + "</small>" +
        '<span class="assunto-rodape"><span>' + partes.join(" · ") + "</span><span>" + (completo ? "✅ " + tr("trilha.concluido") : tr("trilha.deN", { a: feitas, b: g.itens.length })) + "</span></span></a></li>";
    });
    html += "</ol>";
    if (t.revisao && t.revisao.length)
      html += '<p class="revisao-fim">🛠️ ' + tr("trilha.revisaoFim", { link: "#/revisao/" + esc(t.id), n: t.revisao.length }) + "</p>";
    return html;
  }

  /* página inicial de uma trilha com aulas: progresso e atalhos */
  function inicioTrilha(t) {
    var feitas = t.aulas.filter(function (id) { return feitos[id]; }).length;
    var total = t.ordem.filter(function (id) { return id !== t.id; });
    var estudadas = total.filter(function (id) { return feitos[id]; }).length;
    var proxima = t.aulas.filter(function (id) { return !feitos[id]; })[0];
    var p = t.id + "/";
    var temSimulados = !!C.paginas[p + "02-exercicios/simulados"];
    var botao = proxima
      ? '<a class="botao primario" href="#/' + esc(proxima) + '">' + tr(feitas ? "trilha.continuar" : "trilha.comecar", { titulo: esc(tituloNav(proxima)) }) + " →</a>"
      : temSimulados
        ? '<a class="botao primario" href="#/' + p + '02-exercicios/simulados">' + tr("trilha.irSimulados") + " →</a>"
        : '<a class="botao primario" href="#/' + p + '02-exercicios">' + tr("trilha.irExercicios") + " →</a>";
    return '<div class="hero"><div class="caminho">' + esc(t.emoji ? t.emoji + " " : "") + tr("trilha.trilha") + "</div>" +
      "<h1>" + esc(t.titulo) + "</h1><p>" + esc(t.descricao || "") + "</p></div>" +
      '<div class="painel"><div class="linha"><span>' + tr("trilha.aulasEstudadas") + "</span><strong>" + tr("trilha.deN", { a: feitas, b: t.aulas.length }) + "</strong></div>" +
      '<div class="trilho"><span style="width:' + Math.round((feitas / Math.max(1, t.aulas.length)) * 100) + '%"></span></div>' +
      botao +
      '<div class="linha" style="margin:10px 0 0"><span>' + tr("trilha.paginasMarcadas") + "</span><span>" + tr("trilha.deN", { a: estudadas, b: total.length }) + "</span></div></div>";
  }

  function trocarTitulo(tmp, texto) {
    var h = tmp.querySelector("h1");
    if (h) h.outerHTML = "<h2>" + texto + "</h2>";
    tmp.querySelectorAll("p").forEach(function (pp) { if (/^📱/.test(pp.textContent.trim())) pp.remove(); });
  }

  function limparPagina() {
    el("toc").hidden = true;
    el("toc").innerHTML = "";
    main.classList.remove("resumo");
  }

  function mostrarPagina(id) {
    var p = C.paginas[id];
    if (!p) return naoAchou(id);
    var t = trilhaDe(id);
    var corpo = marked.parse(p.md);
    var grupo = t && t.grupoDe[id] && id !== t.id ? t.grupoDe[id] : "";
    var caminho = t && id !== t.id ? '<div class="caminho">' + esc(t.curto || t.titulo) + (grupo ? " · " + esc(grupo) : "") + "</div>" : "";
    var tmp = document.createElement("div");
    tmp.innerHTML = corpo;
    if (id === "") {
      /* o "Por onde começar" vem antes das trilhas; o resto do README, depois */
      trocarTitulo(tmp, tr("site.sobre"));
      var comeco = "";
      var hc = Array.prototype.filter.call(tmp.querySelectorAll("h2"), function (h) { return /^(Por onde começar|Where to start)/.test(h.textContent); })[0];
      if (hc) {
        var bloco = document.createElement("div");
        var no = hc;
        while (no && !(no !== hc && no.tagName === "H2")) { var pr = no.nextElementSibling; bloco.appendChild(no); no = pr; }
        comeco = bloco.innerHTML;
      }
      var sobre = tmp.querySelector("h2");
      if (sobre && sobre.textContent.trim() === tr("site.sobre")) {
        var prox = sobre.nextElementSibling;
        while (prox && prox.tagName !== "H2") { var nx = prox.nextElementSibling; prox.remove(); prox = nx; }
        sobre.remove();
      }
      main.innerHTML = inicioSite(comeco) + tmp.innerHTML;
    } else if (t && id === t.id && t.aulas.length) {
      var h1t = tmp.querySelector("h1");
      if (h1t) { var intro = h1t.nextElementSibling; h1t.remove(); if (intro && intro.tagName === "P") intro.remove(); }
      main.innerHTML = '<div class="inicio-grade">' + inicioTrilha(t) + '<div class="col-intro">' + tmp.innerHTML + "</div>" +
        '<div class="col-assuntos">' + assuntos(t) + "</div></div>" + rodape(id, t);
    } else if (p.resposta && !reveladas[id]) {
      var h1 = tmp.querySelector("h1");
      main.innerHTML = caminho + (h1 ? h1.outerHTML : "") +
        '<div class="spoiler-aviso"><p><strong>' + tr("pagina.jaTentou") + "</strong><br>" + tr("pagina.jaTentouTexto") + "</p>" +
        '<button class="botao primario" id="btn-revelar" type="button">' + tr("pagina.mostrar") + "</button></div>" + rodape(id, t);
      el("btn-revelar").addEventListener("click", function () { reveladas[id] = true; mostrarPagina(id); });
    } else {
      main.innerHTML = caminho + corpo + rodape(id, t);
    }
    var inicio = id === "" || (t && id === t.id);
    main.classList.toggle("sem-numeros", !!inicio);
    enfeitar(main, true, inicio);
    var chk = el("chk-feito");
    if (chk) chk.addEventListener("change", function () {
      if (chk.checked) feitos[id] = 1; else delete feitos[id];
      gravar("cfnb-feitos", feitos);
      desenharMenu(id, t);
    });
    definirTitulo(id === "" ? tr("topo.inicio") : (t && id === t.id ? t.titulo : p.titulo));
    desenharAbas(t);
    desenharMenu(id, t);
  }

  function mostrarArquivo(caminho) {
    var f = C.arquivos[caminho];
    if (!f) return naoAchou("arquivo/" + caminho);
    var t = trilhaDe(caminho);
    var nome = caminho.split("/").pop();
    var cerca = "````";
    main.innerHTML = '<div class="caminho">' + (t ? esc(t.curto || t.titulo) + " · " : "") + tr("pagina.arquivo") + "</div><h1><code>" + esc(nome) + "</code></h1>" +
      '<div class="meta"><span class="chip">' + esc(caminho) + '</span><a class="chip" href="' +
      esc(C.repo + "/blob/main/" + caminho) + '">' + tr("pagina.verGithub") + " ↗</a></div>" +
      marked.parse(cerca + f.lang + "\n" + f.texto + "\n" + cerca) +
      '<p><a class="botao" href="javascript:history.back()">← ' + tr("pagina.voltar") + "</a></p>";
    enfeitar(main, false);
    definirTitulo(nome);
    desenharAbas(t);
    desenharMenu(null, t);
  }

  /* ---------- revisão rápida (cartões de pergunta e resposta) ---------- */
  var revisao = { trilha: null, filtro: "", embaralhar: false, lista: [], pos: 0, aberta: false };

  function montarLista() {
    var t = revisao.trilha;
    var base = t.revisao.filter(function (c) { return !revisao.filtro || c.id === revisao.filtro; });
    if (revisao.embaralhar) {
      base = base.slice();
      for (var i = base.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = base[i]; base[i] = base[j]; base[j] = tmp;
      }
    }
    revisao.lista = base;
    revisao.pos = 0;
    revisao.aberta = false;
  }

  function desenharCartao() {
    var area = el("cartao-revisao");
    var c = revisao.lista[revisao.pos];
    if (!c) { area.innerHTML = "<p>" + tr("revisao.nenhuma") + "</p>"; return; }
    area.innerHTML = '<div class="rev-topo"><span>' + esc(c.aula.replace(/`/g, "")) + "</span><span>" + tr("trilha.deN", { a: revisao.pos + 1, b: revisao.lista.length }) + "</span></div>" +
      '<div class="rev-pergunta">' + marked.parse(c.q) + "</div>" +
      (revisao.aberta
        ? '<div class="rev-resposta"><span class="rotulo">' + tr("revisao.resposta") + "</span>" + marked.parse(c.a) + '<p class="rev-fonte"><a href="#/' + esc(c.id) + '">' + tr("revisao.rever") + " →</a></p></div>"
        : '<button class="botao primario rev-mostrar" type="button" id="rev-mostrar">' + tr("revisao.mostrar") + "</button>") +
      '<div class="rev-nav"><button class="botao" type="button" id="rev-ant"' + (revisao.pos === 0 ? " disabled" : "") + ">← " + tr("revisao.anterior") + "</button>" +
      '<button class="botao" type="button" id="rev-prox"' + (revisao.pos >= revisao.lista.length - 1 ? " disabled" : "") + ">" + tr("revisao.proxima") + " →</button></div>";
    enfeitar(area, false);
    var m = el("rev-mostrar");
    if (m) m.addEventListener("click", function () { revisao.aberta = true; desenharCartao(); });
    el("rev-ant").addEventListener("click", function () { revisao.pos--; revisao.aberta = false; desenharCartao(); irParaCartao(); });
    el("rev-prox").addEventListener("click", function () { revisao.pos++; revisao.aberta = false; desenharCartao(); irParaCartao(); });
  }

  function irParaCartao() {
    var area = el("cartao-revisao");
    var topo = area.getBoundingClientRect().top;
    if (topo < 70) window.scrollTo(0, window.scrollY + topo - 70);
  }

  function mostrarRevisao(t) {
    if (!t || !t.revisao || !t.revisao.length) return naoAchou("revisao");
    if (revisao.trilha !== t) { revisao.trilha = t; revisao.filtro = ""; revisao.embaralhar = false; montarLista(); }
    var aulas = [];
    t.revisao.forEach(function (c) { if (aulas.indexOf(c.id) < 0) aulas.push(c.id); });
    var opcoes = '<option value="">' + tr("revisao.todas", { n: t.revisao.length }) + "</option>";
    aulas.forEach(function (id) {
      var n = t.revisao.filter(function (c) { return c.id === id; }).length;
      opcoes += '<option value="' + esc(id) + '"' + (revisao.filtro === id ? " selected" : "") + ">" + esc(tituloNav(id)) + " (" + n + ")</option>";
    });
    main.innerHTML = '<div class="caminho">' + esc(t.curto || t.titulo) + "</div><h1>🛠️ " + tr("revisao.titulo") + "</h1>" +
      "<p>" + tr("revisao.texto") + "</p>" +
      '<div class="rev-controles"><select id="rev-filtro" aria-label="' + tr("revisao.escolher") + '">' + opcoes + "</select>" +
      '<button class="botao" type="button" id="rev-embaralhar" aria-pressed="' + revisao.embaralhar + '">' + (revisao.embaralhar ? tr("revisao.embaralhado") : tr("revisao.embaralhar")) + "</button></div>" +
      '<div id="cartao-revisao" class="cartao-revisao"></div>';
    el("rev-filtro").addEventListener("change", function () { revisao.filtro = this.value; montarLista(); mostrarRevisao(t); });
    el("rev-embaralhar").addEventListener("click", function () { revisao.embaralhar = !revisao.embaralhar; montarLista(); mostrarRevisao(t); });
    desenharCartao();
    definirTitulo(tr("revisao.titulo"));
    desenharAbas(t);
    desenharMenu("revisao/" + t.id, t);
  }

  function naoAchou(rotaPedida) {
    if (rotaPedida.indexOf("revisao/") === 0) {
      var tr = renomear(rotaPedida);
      if (tr !== rotaPedida && porId[tr.slice(8)]) { location.replace("#/" + tr); return; }
    }
    var achado = rotaPedida.indexOf("arquivo/") === 0
      ? acharArquivoEmTrilha(rotaPedida.slice(8))
      : acharEmTrilha(rotaPedida);
    if (achado) {
      location.replace("#/" + (rotaPedida.indexOf("arquivo/") === 0 ? "arquivo/" : "") + achado);
      return;
    }
    main.innerHTML = "<h1>" + tr("pagina.naoEncontrada") + "</h1><p><a href='#/'>" + tr("pagina.voltarInicio") + "</a></p>";
    definirTitulo(tr("pagina.naoEncontrada"));
    desenharAbas(null);
    desenharMenu(null, null);
  }

  function definirTitulo(t) {
    var limpo = t.replace(/`/g, "");
    document.title = limpo + " · C4NonBeginners";
    el("titulo-topo").textContent = limpo;
  }

  function rota() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    abrirMenu(false);
    desenharIdioma();
    limparPagina();
    if (h.indexOf("arquivo/") === 0) mostrarArquivo(h.slice(8));
    else if (h.indexOf("revisao/") === 0) (porId[h.slice(8).replace(/\/$/, "")] ? mostrarRevisao(porId[h.slice(8).replace(/\/$/, "")]) : naoAchou(h));
    else mostrarPagina(h.replace(/\/$/, ""));
    window.scrollTo(0, 0);
    atualizarProgresso();
    main.focus({ preventScroll: true });
  }
  window.addEventListener("hashchange", rota);

  /* ---------- busca ---------- */
  function normal(s) {
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }
  var indice = Object.keys(C.paginas).map(function (id) {
    var texto = C.paginas[id].md
      .replace(/```[a-z]*\n/g, "").replace(/\]\([^)]*\)/g, "]")
      .replace(/[#*`>|_\[\]]/g, " ").replace(/<\/?\w+[^>]*>/g, " ").replace(/\s+/g, " ").normalize("NFC");
    var t = porId[C.paginas[id].trilha];
    return { id: id, titulo: C.paginas[id].titulo, trilha: t ? (t.curto || t.titulo) : "", texto: texto, norm: normal(texto), tnorm: normal(C.paginas[id].titulo) };
  });
  var timer = null;
  el("busca").addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(buscar, 120);
  });
  function buscar() {
    var q = normal(el("busca").value.trim());
    var box = el("resultados");
    if (q.length < 2) { box.hidden = true; el("arvore").hidden = false; return; }
    var achados = [];
    indice.forEach(function (p) {
      var i = p.norm.indexOf(q);
      var noTitulo = p.tnorm.indexOf(q) >= 0;
      if (i < 0 && !noTitulo) return;
      var n = 0, pos = i;
      while (pos >= 0 && n < 50) { n++; pos = p.norm.indexOf(q, pos + q.length); }
      achados.push({ p: p, i: i, peso: (noTitulo ? 100 : 0) + n });
    });
    achados.sort(function (a, b) { return b.peso - a.peso; });
    var html = "";
    achados.slice(0, 25).forEach(function (a) {
      var trecho = "";
      if (a.i >= 0) {
        var ini = Math.max(0, a.i - 40);
        var t = a.p.texto;
        trecho = (ini > 0 ? "…" : "") + esc(t.slice(ini, a.i)) + "<mark>" + esc(t.slice(a.i, a.i + q.length)) + "</mark>" +
          esc(t.slice(a.i + q.length, a.i + q.length + 60)) + "…";
      }
      html += '<a href="#/' + esc(a.p.id) + '">' + (a.p.trilha ? '<span class="de-trilha">' + esc(a.p.trilha) + "</span>" : "") +
        esc(a.p.titulo.replace(/`/g, "")) + (trecho ? "<small>" + trecho + "</small>" : "") + "</a>";
    });
    box.innerHTML = html || '<div class="vazio">' + tr("busca.nada") + "</div>";
    box.hidden = false;
    el("arvore").hidden = true;
  }

  desenharRodapeSite();
  rota();

  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();
