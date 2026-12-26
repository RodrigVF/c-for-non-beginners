# testes/ (tests)

One folder per exercise. These files **are not part of your solutions**: they only exist for testing.

```
testes/ft_lista_novo/
├── main.c          ← calls your function with several cases (may use printf)
└── esperado.txt    ← the correct output, byte by byte
```

Each `main.c` builds the lists and trees with its own functions (`no`, `monta`, `mostra`, `solta`: node, build, show, release). That way, each exercise can be tested on its own: the `ft_lista_inverte` test works even if your `ft_lista_add_fim` isn't ready yet.

## How the structures appear in the output

- List: `1 -> 2 -> 3 -> NULL`. The empty list is just `NULL`.
- Tree: `50(30(20 40) 70)`. Each node is written as `value(left right)`; a leaf is just the value, and a missing child appears as `.`. Example: `10(. 20)` is 10 with only one child, 20, on the right.

## Running

```bash
./run.sh ft_lista_novo                  # your version (minha-versao/)
./run.sh ft_lista_novo --resposta       # version from 03-respostas/
./testes/rodar_todos.sh                 # all, your version
./testes/rodar_todos.sh --resposta      # all, answers
./run.sh --lista                        # available names
```

What `run.sh` checks, in order:

1. Finds the file (`ft_lista_novo.c`) in `minha-versao/`.
2. Compiles with `cc -Wall -Wextra -Werror -g -I include` together with `testes/ft_lista_novo/main.c`. The `-I include` is what makes `#include "lista.h"` work.
3. Runs it (with a 5-second limit, to catch infinite loops) and detects a *segmentation fault*.
4. Compares the output with `esperado.txt` and shows the difference (`-` expected, `+` your output).
5. Runs `valgrind` on **every** exercise, not only those that call `malloc`: an `ft_lista_libera` that forgets nodes, or an `ft_lista_remove_valor` without `free`, only shows up here.

The script's messages are in Portuguese: `OK` means it passed, `ERRO` means it failed and `AVISO` is a warning.

## Reading `valgrind` errors

| Message | Likely cause |
|---|---|
| `definitely lost` | a node left the list (or the tree) without a `free` |
| `Invalid read` | you read a field (`->prox`, `->esq`) of a node already freed |
| `Invalid free` or `double free` | you freed the same node twice (pointer not set to `NULL` after the `free`) |
| `Conditional jump ... uninitialised value` | a field of the new node was left without a value (missing `= NULL`) |
