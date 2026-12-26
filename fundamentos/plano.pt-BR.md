# Plano de 7 dias

O site organiza o material por **assunto**. Este plano diz **quanto** fazer por dia, para quem quer um ritmo.

Ritmo pensado para **3 a 5 horas por dia**. Se um dia atrasar, não pule: as aulas dependem umas das outras. Os dias 6 e 7 têm folga para recuperar.

## Dia 1 — O programa, a compilação e o terminal
- Aulas: [01 Anatomia](01-exemplos/01-anatomia/README.pt-BR.md), [02 Compilação](01-exemplos/02-compilacao/README.pt-BR.md), [03 Tipos](01-exemplos/03-tipos/README.pt-BR.md), [11 Shell](01-exemplos/11-shell/README.pt-BR.md)
- Exercícios: shell ex00, ex01, ex02 · básico ex00 (`ft_putchar`), ex01, ex02
- Meta: compilar sem pensar nas flags e navegar no terminal sem mouse.

## Dia 2 — Controle de fluxo, funções e git
- Aulas: [04 Operadores](01-exemplos/04-operadores/README.pt-BR.md), [05 if/while](01-exemplos/05-if-while/README.pt-BR.md), [06 Funções](01-exemplos/06-funcoes/README.pt-BR.md), [12 Git](01-exemplos/12-git/README.pt-BR.md)
- Exercícios: básico ex03 (`ft_is_negative`), ex04 (`ft_putstr`), ex05 (`ft_strlen`) · shell ex03, ex04
- Extra: monte o repositório de treino da aula 12 e guarde nele os exercícios do básico, em `ex00/`, `ex01/`...

## Dia 3 — Strings e erros
- Aulas: [07 Arrays e strings](01-exemplos/07-arrays-strings/README.pt-BR.md), [13 Erros](01-exemplos/13-erros/README.pt-BR.md), [10 Recursão](01-exemplos/10-recursao/README.pt-BR.md) (curta; o `ft_putnbr` precisa dela), [15 gdb](01-exemplos/15-gdb/README.pt-BR.md) (o exemplo 1 já dá para fazer; o 2 usa `argv`, da aula 14)
- Exercícios: básico ex06 (`ft_putnbr`, com INT_MIN) · strings ex00 (`ft_strcpy`), ex03 (`ft_str_is_numeric`)
- Meta: entender por que toda função de string é "anda até o `'\0'`".

## Dia 4 — Ponteiros (o dia mais importante)
- Aula: [08 Ponteiros](01-exemplos/08-ponteiros/README.pt-BR.md) (leia duas vezes, desenhe no papel)
- Exercícios: ponteiros inteiro (`ft_swap`, `ft_div_mod`, `ft_ultimate_div_mod`) · strings ex01 (`ft_strcmp`), ex02 (`ft_strrev`), ex04 (`ft_strcat`)

## Dia 5 — Memória dinâmica + primeiro simulado
- Aula: [09 malloc/free/valgrind](01-exemplos/09-malloc/README.pt-BR.md)
- Exercícios: memória inteiro (`ft_strdup`, `ft_range`, `ft_strjoin`)
- Simulado: [Simulado 01](02-exercicios/simulados/simulado-01.pt-BR.md) (30 min, sem consulta)

## Dia 6 — Recursão, programas + segundo simulado
- Releia a aula [10 Recursão](01-exemplos/10-recursao/README.pt-BR.md) (lida no dia 3)
- Aula: [14 argc e argv](01-exemplos/14-argc-argv/README.pt-BR.md) (programas que recebem argumentos)
- Exercícios: recursão inteiro (`ft_factorial`, `ft_power`) · programas inteiro (`ft_show_name`, `ft_show_args`, `ft_rev_args`, `ft_sort_args`)
- Simulado: [Simulado 02](02-exercicios/simulados/simulado-02.pt-BR.md) (40 min)
- Refaça, do zero e sem olhar, os exercícios em que você errou até agora.

## Dia 7 — Últimos simulados e revisão
- Simulados: [Simulado 03](02-exercicios/simulados/simulado-03.pt-BR.md) (45 min) e [Simulado 04](02-exercicios/simulados/simulado-04.pt-BR.md) (40 min, só programas)
- Refaça de memória, em arquivos novos: `ft_putnbr`, `ft_strcmp`, `ft_strdup`, `ft_strjoin`, `ft_atoi`.
- Responda de novo as **perguntas de fixação** de todas as aulas, sem abrir as respostas. No site, a **Revisão rápida** junta todas elas em cartões (dá para embaralhar).
- Rode `./testes/rodar_todos.sh` e deixe tudo verde.

## Se sobrar tempo
- [Desafios](02-exercicios/08-desafios/README.pt-BR.md) (`ft_strncmp`, `ft_putnbr_base`, `ft_split`). São mais difíceis e juntam tudo o que você viu.
- Comece a trilha [C além do básico](../c-alem-do-basico/README.pt-BR.md): headers próprios, `struct` e `Makefile`.

## Dicas de estudo

- **Leia o enunciado inteiro.** Nome de arquivo e protótipo errados fazem o teste falhar mesmo com a lógica certa.
- **Teste com seu próprio `main.c`**, com casos extremos, antes de olhar a resposta.
- **Explique para alguém.** Explicar ponteiros para outra pessoa é a melhor forma de aprender ponteiros.
- `man` é seu amigo: `man 2 write`, `man 3 malloc`, `man ascii`. Veja os [comandos `man` úteis para C](02-exercicios/comandos-man.pt-BR.md).
