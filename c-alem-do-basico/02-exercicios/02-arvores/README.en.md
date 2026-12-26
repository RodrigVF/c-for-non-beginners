# Binary search trees

> Before this: lesson [05](../../01-exemplos/05-arvores-binarias/README.en.md).

Rules for this module:
- The type and the prototypes are in [`include/arvore.h`](../../include/arvore.h). Include it with `#include "arvore.h"` and **don't** copy the `struct` into your file.
- Don't write a `main`: the test in `testes/` has its own.
- `run.sh` runs `valgrind` on every exercise: a leak, an access to freed memory or a read of garbage counts as an error.
- Each exercise is independent: the test builds the trees by itself, without using your other functions.

Vocabulary: `arvore` = tree, `raiz` = root, `valor` = value, `esq` = left, `dir` = right.

To compile by hand, say where the header is with `-I`:

```bash
cc -Wall -Wextra -Werror -I include minha-versao/02-arvores/ex00/ft_arvore_novo.c testes/ft_arvore_novo/main.c
```

---

## Exercise 00: ft_arvore_novo 🟢

```
Exercise 00: ft_arvore_novo
Folder             : ex00/
File               : ft_arvore_novo.c
Allowed functions  : malloc
```

Allocate a tree node with `valor`, and with `esq` and `dir` equal to `NULL`, and return its address. If `malloc` fails, return `NULL`.

```c
#include "arvore.h"

t_arvore	*ft_arvore_novo(int valor);
```

```
ft_arvore_novo(50)   →   [50]  (esq = NULL, dir = NULL)
```

<details>
<summary>Hint</summary>

Same as `ft_lista_novo`, with two pointers to set to `NULL`.

</details>

---

## Exercise 01: ft_arvore_insere 🟡

```
Exercise 01: ft_arvore_insere
Folder             : ex01/
File               : ft_arvore_insere.c
Allowed functions  : malloc
```

Insert `valor` into the binary search tree: smaller values on the left, larger ones on the right. If the value already exists, don't insert it again. If the tree is empty, the new node becomes the root. If `raiz` is `NULL`, do nothing.

```c
#include "arvore.h"

void	ft_arvore_insere(t_arvore **raiz, int valor);
```

```
inserting 50, 30, 70, 20, 40:

        50
       /  \
     30    70
    /  \
  20    40
```

<details>
<summary>Hint</summary>

Recursion: if `*raiz` is `NULL`, this is where the new node goes. Otherwise, call the function on `&(*raiz)->esq` or `&(*raiz)->dir`.

</details>

---

## Exercise 02: ft_arvore_contem 🟢

```
Exercise 02: ft_arvore_contem
Folder             : ex02/
File               : ft_arvore_contem.c
Allowed functions  : none
```

Return 1 if `valor` is in the binary search tree and 0 if it isn't. Use the tree's rule: don't go through both sides.

```c
#include "arvore.h"

int	ft_arvore_contem(t_arvore *raiz, int valor);
```

```
tree with 50, 30, 70, 20, 40
ft_arvore_contem(raiz, 40)   →   1
ft_arvore_contem(raiz, 45)   →   0
```

<details>
<summary>Hint</summary>

You can do it with a `while`: at each node, either you found it or you go down one side only.

</details>

---

## Exercise 03: ft_arvore_conta 🟢

```
Exercise 03: ft_arvore_conta
Folder             : ex03/
File               : ft_arvore_conta.c
Allowed functions  : none
```

Return how many nodes the tree has. The empty tree has 0.

```c
#include "arvore.h"

int	ft_arvore_conta(t_arvore *raiz);
```

```
tree with 50, 30, 70, 20, 40   →   5
NULL                          →   0
```

<details>
<summary>Hint</summary>

A tree's nodes are: the root node, those of the left subtree and those of the right subtree.

</details>

---

## Exercise 04: ft_arvore_altura 🟡

```
Exercise 04: ft_arvore_altura
Folder             : ex04/
File               : ft_arvore_altura.c
Allowed functions  : none
```

Return the height of the tree: the number of nodes on the longest path from the root to a leaf. The empty tree has height 0, and a single node has height 1.

```c
#include "arvore.h"

int	ft_arvore_altura(t_arvore *raiz);
```

```
        50
       /  \
     30    70        →   3
    /  \
  20    40

1 ─ 2 ─ 3 ─ 4 ─ 5  (all to the right)   →   5
```

<details>
<summary>Hint</summary>

The height is 1 + the larger of the two subtrees' heights.

</details>

---

## Exercise 05: ft_arvore_em_ordem 🟡

```
Exercise 05: ft_arvore_em_ordem
Folder             : ex05/
File               : ft_arvore_em_ordem.c
Allowed functions  : none
```

Traverse the tree **in order** (left, node, right) and write the values into the array `saida` ("output"), starting at position `*pos`. Each value written advances `*pos` by 1. The array has enough room. In a search tree, the values come out sorted.

```c
#include "arvore.h"

void	ft_arvore_em_ordem(t_arvore *raiz, int *saida, int *pos);
```

```
int saida[10]; int pos = 0;
tree with 50, 30, 70, 20, 40
ft_arvore_em_ordem(raiz, saida, &pos);
saida = {20, 30, 40, 50, 70},  pos = 5
```

<details>
<summary>Hint</summary>

Why is `pos` a pointer? Every call in the recursion needs to write to the **same** next position.

</details>

---

## Exercise 06: ft_arvore_libera 🟡

```
Exercise 06: ft_arvore_libera
Folder             : ex06/
File               : ft_arvore_libera.c
Allowed functions  : free
```

Free all the nodes of the tree and leave `*raiz` equal to `NULL`. If `raiz` is `NULL`, do nothing.

```c
#include "arvore.h"

void	ft_arvore_libera(t_arvore **raiz);
```

```
ft_arvore_libera(&raiz);
raiz: NULL   (and valgrind reports no leaks)
```

<details>
<summary>Hint</summary>

Children before the parent (post-order): after the parent's `free`, you can no longer read `esq` and `dir`.

</details>
