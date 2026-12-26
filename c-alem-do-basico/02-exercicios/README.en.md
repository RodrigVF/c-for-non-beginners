# 02 — Exercises

Short exercises, in order of difficulty, each with an automated test and a commented answer.

| Module | Topic | Exercises |
|---|---|---|
| [01-listas](01-listas/README.en.md) | linked lists | 7 |
| [02-arvores](02-arvores/README.en.md) | binary search trees | 7 |

## How to do each exercise

1. Read the **whole** exercise, twice.
2. Create the file inside `minha-versao/` ("my version"), with one folder per exercise:
   ```
   c-alem-do-basico/minha-versao/01-listas/ex00/ft_lista_novo.c
   ```
3. Start the file by including the module's header, which already has the `struct`:
   ```c
   #include "lista.h"
   ```
4. Test it, from inside `c-alem-do-basico/`:
   ```bash
   ./run.sh ft_lista_novo
   ```
   The script compiles with `cc -Wall -Wextra -Werror -I include` together with `testes/ft_lista_novo/main.c`, compares the output and runs `valgrind`.
5. Only after passing (or being stuck for about 20 minutes), open the answer in `03-respostas/`.

## Draw before you code

Almost every mistake with lists and trees is a misplaced arrow. Before writing the code, draw the boxes and arrows on paper and simulate the loop (or the recursion) by hand with 3 nodes. Then draw it again for the empty list and for a single node.

## Legend

- **Difficulty**: shown next to each exercise's title (easy, medium or hard).
- **Allowed functions**: only these external functions may be used.
- The hints are hidden in "Hint" blocks. Try without them first.
