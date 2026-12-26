# C Beyond the Basics

Picks up where the [C Fundamentals](../fundamentos/README.en.md) track ends: how to **organize** a real C program, and the two data structures that show up everywhere, **linked lists** and **binary trees**. There are 5 lessons and 14 exercises with automated tests and commented answers.

## Before you start

1. **Prerequisites:** the lessons on [pointers](../fundamentos/01-exemplos/08-ponteiros/README.en.md), [`malloc`](../fundamentos/01-exemplos/09-malloc/README.en.md) and [recursion](../fundamentos/01-exemplos/10-recursao/README.en.md) from the C Fundamentals track. Without them, lists and trees won't make sense.
2. **Follow the topics in order.** Each topic has the lesson and, right after, the exercises.
3. **Write your solutions in `minha-versao/` and test them**, from inside `c-alem-do-basico/`:
   ```bash
   ./run.sh ft_lista_novo
   ```
   `valgrind` runs on **every** exercise: a node you forgot to `free` counts as an error.
4. **Start each file with the module's header** (`#include "lista.h"` or `#include "arvore.h"`). The `struct` is already in [`include/`](include/); don't copy it.
5. **Draw before you code.** Almost every mistake with lists and trees is a misplaced arrow: simulate on paper with 3 nodes, with the empty list and with a single node.

<!-- so-github -->
## Topics

1. **Organizing the code:** lessons [01 headers and multiple files](01-exemplos/01-headers-e-arquivos/README.en.md), [02 `struct` and `typedef`](01-exemplos/02-struct-typedef/README.en.md), [03 `Makefile`](01-exemplos/03-makefile/README.en.md)
2. **Linked lists:** lesson [04](01-exemplos/04-listas-ligadas/README.en.md) · [7 exercises](02-exercicios/01-listas/README.en.md)
3. **Binary trees:** lesson [05](01-exemplos/05-arvores-binarias/README.en.md) · [7 exercises](02-exercicios/02-arvores/README.en.md)

See also [how the tests work](testes/README.en.md).
<!-- /so-github -->
