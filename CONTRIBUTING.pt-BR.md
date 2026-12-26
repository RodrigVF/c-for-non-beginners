# Como contribuir

Este projeto é **open-source** e aceita contribuições: correções de texto, explicações melhores, exercícios novos ou trilhas inteiras.

## Antes de abrir um pull request

1. **Código C** segue a [convenção deste material](fundamentos/convencao.pt-BR.md) e compila com `cc -Wall -Wextra -Werror`.
2. **Exercício novo** precisa de teste em `<trilha>/testes/<nome>/` (`main.c` e `esperado.txt`) e de resposta em `<trilha>/03-respostas/`. Confira com:
   ```bash
   cd fundamentos && ./testes/rodar_todos.sh --resposta
   cd ../c-alem-do-basico && ./testes/rodar_todos.sh --resposta
   ```
3. **Tradução:** o texto principal é em inglês. Cada `README.md` tem uma versão em português ao lado, `README.pt-BR.md`. Se mudar um, mude o outro. Os textos da interface ficam em `site/locales/`.
4. **Site:** gere de novo e inclua a pasta `docs/` no commit:
   ```bash
   python3 site/build.py
   ```
5. **Conteúdo próprio.** Escreva exercícios e textos seus; não copie material de cursos ou livros sem permissão.

## Estrutura do repositório

```
c-for-non-beginners/
├── README.md            ← página inicial
├── fundamentos/         ← trilha "Fundamentos de C"
├── c-alem-do-basico/    ← trilha "C além do básico"
├── site/                ← código do site e o gerador (build.py)
├── docs/                ← site pronto, gerado (não edite à mão)
├── vercel.json          ← configuração da Vercel
└── .vscode/             ← configuração do editor (tabs, régua de 80 colunas)
```

Cada trilha segue o mesmo formato: `01-exemplos/` (aulas), `02-exercicios/` (enunciados), `03-respostas/` (uma pasta por exercício), `testes/` e `run.sh`.

## Como adicionar uma trilha nova

1. Crie uma pasta na raiz, por exemplo `ponteiros-avancados/`, com um `README.md` curto em inglês (a página inicial da trilha) e um `trilha.json`:

```json
{
  "ordem": 3,
  "titulo": "Advanced pointers",
  "curto": "Pointers",
  "descricao": "One sentence about the track.",
  "guia": ["ambiente"],
  "etapas": [
    {"titulo": "Function pointers", "aulas": ["01", "02"], "exercicios": ["01-funcoes"]}
  ],
  "pt": {
    "titulo": "Ponteiros avançados",
    "curto": "Ponteiros",
    "descricao": "Uma frase sobre a trilha.",
    "etapas": ["Ponteiros para função"]
  }
}
```

2. `etapas` monta o menu por assunto: as aulas (`01-exemplos/01-...`) e, logo depois, os módulos de exercício (`02-exercicios/01-funcoes/`). `guia` lista páginas `.md` da raiz da trilha que aparecem no começo do menu. Sem `etapas`, o menu lista as pastas em ordem alfabética. `pt` guarda os títulos em português, com os assuntos na mesma ordem.
3. Num módulo de exercícios, cada exercício começa com `## Exercise 00: name` (`## Exercício 00: nome` em português). A resposta em `03-respostas/<módulo>/ex00/README.md` aparece embutida, escondida, logo abaixo do enunciado.
4. Num README, o que estiver entre `<!-- so-github -->` e `<!-- /so-github -->` aparece só no GitHub (no site, o menu e a lista de assuntos já fazem esse papel).

## O site

É **estático** (HTML, CSS e JavaScript, sem backend). O botão "Apoie o projeto" e o texto da licença do rodapé ficam em [`site/config.json`](site/config.json).

```bash
python3 site/build.py                       # gera docs/
python3 -m http.server 8000 --directory docs # vê localmente
```

**Vercel:** o [`vercel.json`](vercel.json) diz que não há framework e que os arquivos prontos estão em `docs/`. Se um deploy aparecer como **Blocked** (*"the commit author doesn't have permission"*), conecte a conta do GitHub à Vercel (Account Settings → Authentication). Enquanto isso, dá para publicar a partir de uma pasta sem git:

```bash
python3 site/build.py
rm -rf /tmp/cfnb-deploy && mkdir /tmp/cfnb-deploy
cp -r docs vercel.json .vercel /tmp/cfnb-deploy/
cd /tmp/cfnb-deploy && npx vercel deploy --prod
```

## Licença das contribuições

Ao contribuir, você concorda que o seu código fica sob a licença [MIT](LICENSE) e os seus textos sob a [CC BY 4.0](LICENSE-CONTEUDO.pt-BR.md), como o resto do projeto.
