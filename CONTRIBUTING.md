# How to contribute

This project is **open source** and welcomes contributions: text fixes, better explanations, new exercises or whole new tracks.

## Before opening a pull request

1. **C code** follows [this material's style guide](fundamentos/convencao.md) and compiles with `cc -Wall -Wextra -Werror`.
2. **A new exercise** needs a test in `<track>/testes/<name>/` (`main.c` and `esperado.txt`) and an answer in `<track>/03-respostas/`. Check it with:
   ```bash
   cd fundamentos && ./testes/rodar_todos.sh --resposta
   cd ../c-alem-do-basico && ./testes/rodar_todos.sh --resposta
   ```
3. **Translation:** the main text is in English. Each `README.md` has a Portuguese version next to it, `README.pt-BR.md`. If you change one, change the other. Interface texts live in `site/locales/`.
4. **Site:** build it again and include the `docs/` folder in the commit:
   ```bash
   python3 site/build.py
   ```
5. **Original content.** Write your own exercises and texts; don't copy material from courses or books without permission.

## Repository structure

```
c-for-non-beginners/
├── README.md            ← home page
├── fundamentos/         ← "C Fundamentals" track
├── c-alem-do-basico/    ← "C Beyond the Basics" track
├── site/                ← site code and generator (build.py)
├── docs/                ← finished, generated site (don't edit by hand)
├── vercel.json          ← Vercel configuration
└── .vscode/             ← editor settings (tabs, 80-column ruler)
```

Every track has the same layout: `01-exemplos/` (lessons), `02-exercicios/` (exercises), `03-respostas/` (answers, one folder per exercise), `testes/` (tests) and `run.sh`.

## How to add a new track

1. Create a folder at the root, for example `ponteiros-avancados/`, with a short `README.md` (the track's home page) and a `trilha.json`:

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

2. `etapas` builds the menu by topic: the lessons (`01-exemplos/01-...`) and, right after them, the exercise modules (`02-exercicios/01-funcoes/`). `guia` lists `.md` pages from the track's root that appear at the start of the menu. Without `etapas`, the menu lists the folders in alphabetical order. `pt` holds the Portuguese titles, with the topics in the same order.
3. In an exercise module, each exercise starts with `## Exercise 00: name` (`## Exercício 00: nome` in Portuguese). The answer in `03-respostas/<module>/ex00/README.md` is embedded, hidden, right below the exercise.
4. In a README, anything between `<!-- so-github -->` and `<!-- /so-github -->` only shows on GitHub (on the site, the menu and the topic list already do that job).

## The site

It is **static** (HTML, CSS and JavaScript, no backend). The "Support the project" link and the license text in the footer are in [`site/config.json`](site/config.json).

```bash
python3 site/build.py                       # builds docs/
python3 -m http.server 8000 --directory docs # view it locally
```

**Vercel:** [`vercel.json`](vercel.json) says there is no framework and that the finished files are in `docs/`. If a deploy shows up as **Blocked** (*"the commit author doesn't have permission"*), connect your GitHub account to Vercel (Account Settings → Authentication). In the meantime, you can publish from a folder without git:

```bash
python3 site/build.py
rm -rf /tmp/cfnb-deploy && mkdir /tmp/cfnb-deploy
cp -r docs vercel.json .vercel /tmp/cfnb-deploy/
cd /tmp/cfnb-deploy && npx vercel deploy --prod
```

## License of contributions

By contributing, you agree that your code is released under the [MIT](LICENSE) license and your texts under [CC BY 4.0](LICENSE-CONTEUDO.md), like the rest of the project.
