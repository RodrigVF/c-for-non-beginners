# Fundamentos de C — 7 dias de C e shell

Trilha de estudo para quem **já programa** em outra linguagem e **nunca escreveu C**. Não explica lógica de programação: foca no que é específico de C (a sintaxe, por que ela é assim e como a memória funciona) e no shell. É gratuita e [open-source](../README.md#licença).

## Estrutura

```
fundamentos/
├── README.md            ← você está aqui (plano de 7 dias no fim)
├── run.sh               ← compila e testa um exercício pelo nome
├── 01-exemplos/         ← 15 aulas curtas, cada uma com código que roda
├── 02-exercicios/       ← enunciados dos exercícios (sem resposta)
├── 03-respostas/        ← soluções + explicação detalhada
├── testes/              ← main.c e saída esperada de cada exercício
└── minha-versao/        ← onde VOCÊ escreve as suas soluções
```

## Preparando o ambiente (Ubuntu no WSL)

```bash
sudo apt update
sudo apt install build-essential valgrind manpages-dev git
```

- `build-essential` traz o `cc` e o `make`.
- `valgrind` encontra leaks (aula 09).
- `manpages-dev` traz as seções 2 e 3 do `man` (`man 2 write`, `man 3 malloc`).

**VS Code:** instale a extensão **WSL** no Windows, entre na pasta pelo terminal do Ubuntu e rode `code .`. A pasta [`.vscode/`](../.vscode/settings.json), na raiz do repositório, já configura tabs de largura 4 (sem espaços) e uma régua na coluna 80.

> 💡 Guarde seus arquivos **dentro do Linux** (`~/...`), não em `/mnt/c/...`. No disco do Windows, as permissões de arquivo não funcionam direito, e os exercícios de shell dependem delas.

## Como usar

Todos os comandos abaixo são rodados **de dentro da pasta `fundamentos/`** (`cd fundamentos`).

1. Leia uma aula em [`01-exemplos/`](01-exemplos/), compile e rode os exemplos.
2. Faça os exercícios correspondentes de [`02-exercicios/`](02-exercicios/), escrevendo em `minha-versao/` (por exemplo, `minha-versao/02-basico/ex00/ft_putchar.c`).
3. Teste:

```bash
./run.sh ft_putchar
```

```
== ft_putchar
  arquivo: minha-versao/02-basico/ex00/ft_putchar.c
  OK    compilacao com -Wall -Wextra -Werror
  OK    saida igual a esperada
```

4. Depois de passar (ou de travar por uns 20 minutos), leia a resposta em [`03-respostas/`](03-respostas/). Mesmo acertando, leia: as seções de "erros comuns" e "casos extremos" valem muito.

Outros comandos:

```bash
./run.sh --lista                  # exercícios disponíveis
./run.sh ft_putnbr --resposta     # testa a resposta deste repositório
./testes/rodar_todos.sh           # testa tudo o que você já fez
```

## A convenção de estilo deste material

Todo o código daqui segue um estilo rígido, de propósito. Ele força você a escrever cada passo por extenso e a quebrar o código em funções pequenas. Fora deste material, muitas dessas regras são opcionais (o `for`, por exemplo, é normal em C); as aulas avisam quando algo é convenção e não regra da linguagem.

| Regra | Exemplo |
|---|---|
| Indentação com **tab** (largura 4); tab entre tipo e nome | `int	main(void)` |
| Máximo de 25 linhas por função, 80 colunas por linha | |
| Máximo de 4 parâmetros por função e 5 funções por arquivo | |
| Variáveis no início da função, uma por linha, sem inicializar na declaração, seguidas de uma linha em branco | `int	i;` ↵ ↵ `i = 0;` |
| Laços só com `while` (sem `for`, `do...while`, `switch`, `goto` nem ternário `? :`) | só `while` |
| Sem comentários **dentro** das funções | |
| `return` com parênteses | `return (0);` |
| Prefixo `ft_` e arquivo com o nome da função | `ft_putnbr.c` |
| Compilar sempre com `cc -Wall -Wextra -Werror` | |
| Sem `printf` nas funções de exercício: use `write` | `printf` só nos `main.c` de teste |

## Plano de 7 dias

Ritmo pensado para **3 a 5 horas por dia**. Se um dia atrasar, não pule: as aulas dependem umas das outras. Os dias 6 e 7 têm folga para recuperar.

### Dia 1 — O programa, a compilação e o terminal
- Aulas: [01 Anatomia](01-exemplos/01-anatomia/), [02 Compilação](01-exemplos/02-compilacao/), [03 Tipos](01-exemplos/03-tipos/), [11 Shell](01-exemplos/11-shell/)
- Exercícios: shell ex00, ex01, ex02 · básico ex00 (`ft_putchar`), ex01, ex02
- Meta: compilar sem pensar nas flags e navegar no terminal sem mouse.

### Dia 2 — Controle de fluxo, funções e git
- Aulas: [04 Operadores](01-exemplos/04-operadores/), [05 if/while](01-exemplos/05-if-while/), [06 Funções](01-exemplos/06-funcoes/), [12 Git](01-exemplos/12-git/)
- Exercícios: básico ex03 (`ft_is_negative`), ex04 (`ft_putstr`), ex05 (`ft_strlen`) · shell ex03, ex04
- Extra: monte o repositório de treino da aula 12 e guarde nele os exercícios do básico, em `ex00/`, `ex01/`...

### Dia 3 — Strings e erros
- Aulas: [07 Arrays e strings](01-exemplos/07-arrays-strings/), [13 Erros](01-exemplos/13-erros/), [10 Recursão](01-exemplos/10-recursao/) (curta; o `ft_putnbr` precisa dela), [15 gdb](01-exemplos/15-gdb/) (o exemplo 1 já dá para fazer; o 2 usa `argv`, da aula 14)
- Exercícios: básico ex06 (`ft_putnbr`, com INT_MIN) · strings ex00 (`ft_strcpy`), ex03 (`ft_str_is_numeric`)
- Meta: entender por que toda função de string é "anda até o `'\0'`".

### Dia 4 — Ponteiros (o dia mais importante)
- Aula: [08 Ponteiros](01-exemplos/08-ponteiros/) (leia duas vezes, desenhe no papel)
- Exercícios: ponteiros inteiro (`ft_swap`, `ft_div_mod`, `ft_ultimate_div_mod`) · strings ex01 (`ft_strcmp`), ex02 (`ft_strrev`), ex04 (`ft_strcat`)

### Dia 5 — Memória dinâmica + primeiro simulado
- Aula: [09 malloc/free/valgrind](01-exemplos/09-malloc/)
- Exercícios: memória inteiro (`ft_strdup`, `ft_range`, `ft_strjoin`)
- Simulado: [Simulado 01](02-exercicios/simulados/simulado-01.md) (30 min, sem consulta)

### Dia 6 — Recursão, programas + segundo simulado
- Releia a aula [10 Recursão](01-exemplos/10-recursao/) (lida no dia 3)
- Aula: [14 argc e argv](01-exemplos/14-argc-argv/) (programas que recebem argumentos)
- Exercícios: recursão inteiro (`ft_factorial`, `ft_power`) · programas inteiro (`ft_show_name`, `ft_show_args`, `ft_rev_args`, `ft_sort_args`)
- Simulado: [Simulado 02](02-exercicios/simulados/simulado-02.md) (40 min)
- Refaça, do zero e sem olhar, os exercícios em que você errou até agora.

### Dia 7 — Últimos simulados e revisão
- Simulados: [Simulado 03](02-exercicios/simulados/simulado-03.md) (45 min) e [Simulado 04](02-exercicios/simulados/simulado-04.md) (40 min, só programas)
- Refaça de memória, em arquivos novos: `ft_putnbr`, `ft_strcmp`, `ft_strdup`, `ft_strjoin`, `ft_atoi`.
- Responda de novo as **perguntas de fixação** de todas as aulas, sem abrir as respostas. No site, a **Revisão rápida** junta todas elas em cartões (dá para embaralhar).
- Rode `./testes/rodar_todos.sh` e deixe tudo verde.

### Se sobrar tempo
- [Desafios](02-exercicios/08-desafios/) (`ft_strncmp`, `ft_putnbr_base`, `ft_split`). São mais difíceis e juntam tudo o que você viu.
- Comece a trilha [C além do básico](../c-alem-do-basico/): headers próprios, `struct` e `Makefile`.

## Dicas de estudo

- **Leia o enunciado inteiro.** Nome de arquivo e protótipo errados fazem o teste falhar mesmo com a lógica certa.
- **Teste com seu próprio `main.c`**, com casos extremos, antes de olhar a resposta.
- **Explique para alguém.** Explicar ponteiros para outra pessoa é a melhor forma de aprender ponteiros.
- `man` é seu amigo: `man 2 write`, `man 3 malloc`, `man ascii`. Veja os [comandos `man` úteis para C](02-exercicios/comandos-man.md).
