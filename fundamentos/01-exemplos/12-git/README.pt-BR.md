# Aula 12 — Git básico

⏱️ ~7 minutos

## Por que git

O **git** guarda o histórico do seu código: cada versão que você salvar fica registrada, e dá para voltar a qualquer uma. Com um serviço como o GitHub, esse histórico também fica guardado fora do seu computador, o que serve de backup e permite trabalhar em grupo.

Quase todo projeto de programação usa git. Vale a pena guardar seus exercícios num repositório desde o começo.

## O ciclo em 4 comandos

```
  sua pasta           área de preparo          histórico local         servidor
(working dir) ──add──> (staging) ──commit──> (repositório .git) ──push──> (remoto)
```

```bash
git clone <url-do-repositorio> meus-exercicios   # 1. baixa o repositório (uma vez)
cd meus-exercicios
mkdir ex00
# ... escreve ex00/ft_putchar.c ...
git add ex00/ft_putchar.c              # 2. escolhe o que vai no commit
git commit -m "ex00: ft_putchar"       # 3. grava uma "foto" local
git push                               # 4. envia para o servidor
```

> 💡 Analogia: `add` é colocar coisas na caixa, `commit` é fechar e etiquetar a caixa, `push` é mandar a caixa pelo correio. Sem `push`, a caixa está fechada na sua casa.

Comandos para se localizar:

```bash
git status          # o que mudou, o que está no staging
git log --oneline   # histórico de commits
git diff            # o que mudou e ainda não foi para o staging
```

Rode `git status` **antes de cada commit e depois de cada push**. É o comando mais útil.

## Organizando os exercícios

Uma pasta por exercício, com nomes previsíveis, deixa o repositório fácil de navegar (e é o formato que o `run.sh` deste material entende):

```
meus-exercicios/               ← raiz do repositório
├── ex00/
│   └── ft_putchar.c
├── ex01/
│   └── ft_print_alphabet.c
└── ex02/
    └── ft_print_numbers.c
```

Cuidados:

- **Nomes exatos** de pasta e arquivo (`ex00`, não `Ex00` nem `ex0`; `ft_putchar.c`, não `putchar.c`).
- **Só o que importa no repositório.** Nada de `a.out`, `.o` ou arquivos temporários. Um `.gitignore` ajuda, mas o melhor é olhar o `git status` e evitar `git add .` sem conferir.
- **Sem `main`** nos arquivos de função (aula 02): o `main.c` de teste fica separado.

## Erros comuns de git

| Situação | O que fazer |
|---|---|
| `git commit` pede para configurar nome/email | `git config --global user.name "Seu Nome"` e `git config --global user.email "seu_email"` |
| Fiz `add` de um arquivo errado | `git restore --staged arquivo` (tira do staging) |
| Comitei um arquivo que não devia | `git rm --cached arquivo`, depois `commit` e `push` |
| `push` rejeitado (`rejected`, `fetch first`) | alguém (ou você em outra máquina) enviou antes: `git pull` e depois `git push` |

## Fluxo recomendado para cada exercício

```bash
# 1. escreve ex03/ft_is_negative.c
# 2. testa com um main.c FORA do repositório
cc -Wall -Wextra -Werror ex03/ft_is_negative.c ~/testes/main.c && ./a.out
# 3. guarda
git add ex03/ft_is_negative.c
git commit -m "ex03: ft_is_negative"
git push
git status
```

## Treine agora

Crie um repositório local para treinar o ciclo completo, sem precisar de conta em nenhum serviço:

```bash
mkdir -p ~/treino-git/remoto && cd ~/treino-git/remoto && git init --bare
cd ~/treino-git && git clone remoto meus-exercicios && cd meus-exercicios
mkdir ex00 && touch ex00/ft_putchar.c
git add ex00/ft_putchar.c && git commit -m "ex00" && git push
git log --oneline
```

`git init --bare` cria um repositório "servidor" na sua máquina, só para treinar.

## É normal estranhar

Ter três "lugares" (pasta, staging, repositório) e um quarto (servidor) parece burocracia. A vantagem é que você escolhe exatamente o que entra em cada commit, e cada commit vira um ponto para onde dá para voltar.

## Perguntas de fixação

1. Um arquivo commitado mas sem `push` já está no servidor?
2. Para que serve o `git add`?
3. Por que não dar `git add .` sem pensar?
4. Qual comando mostra o que vai entrar no próximo commit?
5. Onde fica o `main.c` de teste?

<details>
<summary>Respostas</summary>

1. Não. Ele está só no histórico local; o `push` é que envia para o servidor.
2. Escolher quais mudanças entram no próximo commit (colocar no staging).
3. Porque ele adiciona tudo, inclusive `a.out`, `main.c` e outros arquivos que não deveriam ir para o repositório.
4. `git status` (e `git diff --staged` para ver o conteúdo).
5. Fora da pasta do exercício (ou, no mínimo, nunca adicionado ao git).

</details>
