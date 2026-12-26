# 02 — Exercises

Short exercises, in order of difficulty, each with an automated test and a commented answer. Some function names (like `ft_putchar` and `ft_strlen`) are C classics; the texts and examples were written for this repository.

## Modules (in order)

| Module | Topic | Exercises |
|---|---|---|
| [01-shell](01-shell/README.en.md) | permissions, scripts, `grep`, pipes | 5 |
| [02-basico](02-basico/README.en.md) | `write`, loops, `char`, `ft_putnbr` | 7 |
| [03-ponteiros](03-ponteiros/README.en.md) | `ft_swap`, `ft_div_mod` | 3 |
| [04-strings](04-strings/README.en.md) | copying, comparing, reversing | 5 |
| [05-memoria](05-memoria/README.en.md) | `malloc` | 3 |
| [06-recursao](06-recursao/README.en.md) | factorial, power | 2 |
| [07-programas](07-programas/README.en.md) | programs with `argc`/`argv` | 4 |
| [08-desafios](08-desafios/README.en.md) | `ft_strncmp`, `ft_putnbr_base`, `ft_split` (extra, harder) | 3 |
| [simulados](simulados/README.en.md) | 4 timed mock exams | — |

And a support page: [useful `man` commands for C](comandos-man.en.md).

## How to do each exercise

1. Read the **whole** exercise, twice. Many people get it wrong by missing a detail.
2. Create the file inside `minha-versao/` ("my version"), with one folder per exercise:
   ```
   fundamentos/minha-versao/02-basico/ex00/ft_putchar.c
   ```
3. Test:
   ```bash
   ./run.sh ft_putchar
   ```
   The script compiles with `cc -Wall -Wextra -Werror` together with `testes/ft_putchar/main.c`, compares the output and runs `valgrind` (if there is a `malloc`).
4. Only after passing (or being stuck for about 20 minutes), open the answer in `03-respostas/`.

## Legend

- **Difficulty**: shown next to each exercise's title (easy, medium or hard).
- **Allowed functions**: only these external functions may be used. Using another one (like `printf` or `strlen`) defeats the purpose of the exercise, which is to write the function yourself.
- The hints are hidden in "Hint" blocks. Try without them first.
