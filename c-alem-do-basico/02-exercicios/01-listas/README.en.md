# Linked lists

> Before this: lesson [04](../../01-exemplos/04-listas-ligadas/README.en.md).

Rules for this module:
- The type and the prototypes are in [`include/lista.h`](../../include/lista.h). Include it with `#include "lista.h"` and **don't** copy the `struct` into your file.
- Don't write a `main`: the test in `testes/` has its own.
- `run.sh` runs `valgrind` on every exercise: a leak, an access to freed memory or a read of garbage counts as an error.
- Each exercise is independent: the test builds the lists by itself, without using your other functions.

Vocabulary: `no` = node, `lista` = list, `valor` = value, `prox` = next, `novo` = new.

To compile by hand, say where the header is with `-I`:

```bash
cc -Wall -Wextra -Werror -I include minha-versao/01-listas/ex00/ft_lista_novo.c testes/ft_lista_novo/main.c
```

---

## Exercise 00: ft_lista_novo 🟢

```
Exercise 00: ft_lista_novo
Folder             : ex00/
File               : ft_lista_novo.c
Allowed functions  : malloc
```

Allocate a new node with `valor` and with `prox` equal to `NULL`, and return its address. If `malloc` fails, return `NULL`.

```c
#include "lista.h"

t_no	*ft_lista_novo(int valor);
```

```
ft_lista_novo(42)   →   [42] ──> NULL
```

<details>
<summary>Hint</summary>

`malloc(sizeof(t_no))`. Both fields must be filled in: `malloc` doesn't zero anything.

</details>

---

## Exercise 01: ft_lista_add_inicio 🟢

```
Exercise 01: ft_lista_add_inicio
Folder             : ex01/
File               : ft_lista_add_inicio.c
Allowed functions  : none
```

Put the node `novo` at the **start** of the list. After the call, `*lista` points to `novo`. If `lista` or `novo` is `NULL`, do nothing.

```c
#include "lista.h"

void	ft_lista_add_inicio(t_no **lista, t_no *novo);
```

```
lista: [2] ──> [3] ──> NULL
ft_lista_add_inicio(&lista, ft_lista_novo(1));
lista: [1] ──> [2] ──> [3] ──> NULL
```

<details>
<summary>Hint</summary>

Two steps, and the order matters: first link the new node to the old first one, then change the start.

</details>

---

## Exercise 02: ft_lista_tamanho 🟢

```
Exercise 02: ft_lista_tamanho
Folder             : ex02/
File               : ft_lista_tamanho.c
Allowed functions  : none
```

Return how many nodes the list has. The empty list (`NULL`) has 0.

```c
#include "lista.h"

int	ft_lista_tamanho(t_no *lista);
```

```
[1] ──> [2] ──> [3] ──> NULL   →   3
NULL                          →   0
```

<details>
<summary>Hint</summary>

The classic walking loop, with a counter.

</details>

---

## Exercise 03: ft_lista_add_fim 🟡

```
Exercise 03: ft_lista_add_fim
Folder             : ex03/
File               : ft_lista_add_fim.c
Allowed functions  : none
```

Put the node `novo` at the **end** of the list. If the list is empty, `novo` becomes the first. If `lista` or `novo` is `NULL`, do nothing.

```c
#include "lista.h"

void	ft_lista_add_fim(t_no **lista, t_no *novo);
```

```
lista: [1] ──> [2] ──> NULL
ft_lista_add_fim(&lista, ft_lista_novo(3));
lista: [1] ──> [2] ──> [3] ──> NULL
```

<details>
<summary>Hint</summary>

Walk to the node whose `prox` is `NULL` (the last one) and link the new node to it. The empty list is a separate case: there, what changes is `*lista`.

</details>

---

## Exercise 04: ft_lista_libera 🟡

```
Exercise 04: ft_lista_libera
Folder             : ex04/
File               : ft_lista_libera.c
Allowed functions  : free
```

Free all the nodes of the list and leave `*lista` equal to `NULL`. If `lista` is `NULL`, do nothing.

```c
#include "lista.h"

void	ft_lista_libera(t_no **lista);
```

```
lista: [1] ──> [2] ──> [3] ──> NULL
ft_lista_libera(&lista);
lista: NULL   (and valgrind reports no leaks)
```

<details>
<summary>Hint</summary>

Before the `free`, save the address of the next node. After the `free`, the node can't be read anymore.

</details>

---

## Exercise 05: ft_lista_inverte 🔴

```
Exercise 05: ft_lista_inverte
Folder             : ex05/
File               : ft_lista_inverte.c
Allowed functions  : none
```

Reverse the order of the list **by changing the pointers** (without creating or freeing nodes, and without swapping the values). At the end, `*lista` points to the old last node. If `lista` is `NULL`, do nothing.

```c
#include "lista.h"

void	ft_lista_inverte(t_no **lista);
```

```
[1] ──> [2] ──> [3] ──> NULL   →   [3] ──> [2] ──> [1] ──> NULL
```

<details>
<summary>Hint</summary>

Three pointers: `anterior` (previous), `atual` (current) and `seguinte` (following). At each step, make `atual` point to `anterior`.

</details>

---

## Exercise 06: ft_lista_remove_valor 🔴

```
Exercise 06: ft_lista_remove_valor
Folder             : ex06/
File               : ft_lista_remove_valor.c
Allowed functions  : free
```

Remove from the list **all** the nodes with `valor`, freeing each one, and keep the rest linked. If `lista` is `NULL`, do nothing.

```c
#include "lista.h"

void	ft_lista_remove_valor(t_no **lista, int valor);
```

```
[1] ──> [2] ──> [1] ──> [3] ──> NULL,  value 1   →   [2] ──> [3] ──> NULL
[7] ──> [7] ──> NULL,              value 7   →   NULL
```

<details>
<summary>Hint</summary>

The short way: walk with a `t_no **` that points to "the pointer that leads to the current node" (first `*lista`, then each node's `prox`). That way, removing the first node and removing from the middle become the same code.

</details>
