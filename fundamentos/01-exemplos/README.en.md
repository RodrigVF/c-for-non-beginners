# 01 — Examples (lessons)

Each lesson has a short `README.md` (5 to 10 minutes) with `.c` programs next to it. Read, then **compile and run** each example: seeing the output with your own eyes sticks far better than just reading.

| # | Lesson | Idea |
|---|---|---|
| 01 | [Anatomy of a program](01-anatomia/README.en.md) | `main`, `write`, `return`, `echo $?` |
| 02 | [Compilation](02-compilacao/README.en.md) | preprocessor, compiler, linker, prototypes |
| 03 | [Types and variables](03-tipos/README.en.md) | fixed sizes, `char` is a number, garbage |
| 04 | [Operators and pitfalls](04-operadores/README.en.md) | integer division, `=` vs `==`, 0 is false |
| 05 | [`if` and `while`](05-if-while/README.en.md) | living without `for` |
| 06 | [Functions and scope](06-funcoes/README.en.md) | stack, pass by value |
| 07 | [Arrays and strings](07-arrays-strings/README.en.md) | `'\0'`, literal vs array |
| 08 | [Pointers](08-ponteiros/README.en.md) | `&`, `*`, reference, arithmetic |
| 09 | [`malloc` and `free`](09-malloc/README.en.md) | heap, leaks, `valgrind` |
| 10 | [Recursion](10-recursao/README.en.md) | the call stack |
| 11 | [Terminal and shell](11-shell/README.en.md) | commands, `chmod`, `grep`, pipes, `man` |
| 12 | [Git](12-git/README.en.md) | clone, add, commit, push, `ex00/` |
| 13 | [Errors](13-erros/README.en.md) | reading `cc` messages, segfaults |
| 14 | [`argc` and `argv`](14-argc-argv/README.en.md) | programs that take arguments |
| 15 | [Debugging with `gdb -tui`](15-gdb/README.en.md) | breakpoints, step by step, `print`, `watch`, `bt` |

## About the comments in the code snippets

In the `README.md` files, some snippets have `/* ... */` comments **inside** functions, to explain them line by line. That's only a lesson note: **the style guide forbids comments inside functions.** The `.c` files follow the rule, and so should your solutions.

## The `util/` folder

From lesson 02 on, the examples use helper functions (`ft_putchar`, `ft_putstr`, `ft_putendl`, `ft_putnbr`, `ft_putptr`) from [`util/ft_util.c`](util/ft_util.c), to avoid repeating code. That's why the compile command includes that file:

```bash
cd 01-exemplos/03-tipos
cc -Wall -Wextra -Werror tamanhos.c ../util/ft_util.c && ./a.out
```

All the examples follow this material's style guide, except the ones in [`13-erros/quebrados/`](13-erros/quebrados/), which are wrong on purpose.
