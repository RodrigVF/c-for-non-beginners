# 01 — Exemplos (aulas)

Cada aula tem um `README.md` curto (5 a 10 minutos) e programas `.c` ao lado. Leia, **compile e rode** cada exemplo: ver a saída com seus olhos fixa muito mais do que só ler.

| # | Aula | Ideia |
|---|---|---|
| 01 | [Anatomia de um programa](01-anatomia/README.pt-BR.md) | `main`, `write`, `return`, `echo $?` |
| 02 | [Compilação](02-compilacao/README.pt-BR.md) | pré-processador, compilador, linker, protótipos |
| 03 | [Tipos e variáveis](03-tipos/README.pt-BR.md) | tamanhos fixos, `char` é número, lixo |
| 04 | [Operadores e armadilhas](04-operadores/README.pt-BR.md) | divisão inteira, `=` vs `==`, 0 é falso |
| 05 | [`if` e `while`](05-if-while/README.pt-BR.md) | viver sem `for` |
| 06 | [Funções e escopo](06-funcoes/README.pt-BR.md) | stack, passagem por valor |
| 07 | [Arrays e strings](07-arrays-strings/README.pt-BR.md) | `'\0'`, literal vs array |
| 08 | [Ponteiros](08-ponteiros/README.pt-BR.md) | `&`, `*`, referência, aritmética |
| 09 | [`malloc` e `free`](09-malloc/README.pt-BR.md) | heap, leaks, `valgrind` |
| 10 | [Recursão](10-recursao/README.pt-BR.md) | a pilha de chamadas |
| 11 | [Terminal e shell](11-shell/README.pt-BR.md) | comandos, `chmod`, `grep`, pipes, `man` |
| 12 | [Git](12-git/README.pt-BR.md) | clone, add, commit, push, `ex00/` |
| 13 | [Erros](13-erros/README.pt-BR.md) | ler mensagens do `cc`, segfault |
| 14 | [`argc` e `argv`](14-argc-argv/README.pt-BR.md) | programas que recebem argumentos |
| 15 | [Depurando com `gdb -tui`](15-gdb/README.pt-BR.md) | breakpoints, passo a passo, `print`, `watch`, `bt` |

## Sobre os comentários nos trechos de código

Nos `README.md`, alguns trechos têm comentários `/* ... */` **dentro** das funções, para explicar linha por linha. Isso é só anotação de aula: **a convenção proíbe comentários dentro de funções.** Os arquivos `.c` seguem a regra, e as suas soluções também devem seguir.

## A pasta `util/`

A partir da aula 02, os exemplos usam funções de apoio (`ft_putchar`, `ft_putstr`, `ft_putendl`, `ft_putnbr`, `ft_putptr`) de [`util/ft_util.c`](util/ft_util.c), para não repetir código. Por isso o comando de compilação inclui esse arquivo:

```bash
cd 01-exemplos/03-tipos
cc -Wall -Wextra -Werror tamanhos.c ../util/ft_util.c && ./a.out
```

Todos os exemplos seguem a convenção de estilo do material, exceto os de [`13-erros/quebrados/`](13-erros/quebrados/), que são errados de propósito.
