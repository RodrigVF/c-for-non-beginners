# 05 — Binary search trees

⏱️ ~15 minutes · Files: [`arvore.h`](exemplo/arvore.h), [`arvore.c`](exemplo/arvore.c), [`main.c`](exemplo/main.c)

> Before this: the [linked lists](../04-listas-ligadas/README.en.md) lesson and the [recursion](../../../fundamentos/01-exemplos/10-recursao/README.en.md) lesson from the C Fundamentals track.

## The core idea

In a list, each node points to **one** next node. In a **binary tree**, each node points to up to **two**: a left child and a right child.

```c
typedef struct s_arvore
{
	int				valor;
	struct s_arvore	*esq;
	struct s_arvore	*dir;
}	t_arvore;
```

(`arvore` = "tree"; `valor` = "value"; `esq`, short for *esquerda* = "left"; `dir`, short for *direita* = "right"; `raiz` = "root".)

```
                 ┌────┐
       raiz ───> │ 50 │
                 └────┘
               ╱        ╲
          ┌────┐        ┌────┐
          │ 30 │        │ 70 │
          └────┘        └────┘
          ╱    ╲        ╱    ╲
       [20]   [40]   [60]   [80]      ← leaves: esq and dir are NULL
```

| Word | Meaning |
|---|---|
| root | the top node, the entry point (`raiz` is a `t_arvore *`) |
| child | the node pointed to by `esq` or `dir` |
| leaf | a node with no children (`esq == NULL` and `dir == NULL`) |
| subtree | a child and everything below it: it's a tree too |
| height | how many nodes there are on the longest path from the root to a leaf |

## The rule of a **search** tree

A binary search tree (BST) follows one rule at **every** node:

- everything on the **left** is **smaller** than it;
- everything on the **right** is **larger** than it.

In the picture: 20 and 40 (in the subtree of 30) are smaller than 50, and 60 and 80 are larger. In this material, repeated values aren't inserted.

> 💡 Analogy: guessing a number from 1 to 100 with "higher" or "lower". Each question rules out half. In a balanced tree, each step down also rules out half of the nodes.

## Searching: a single path

To find out whether 40 is in the tree: 40 < 50, go left; 40 > 30, go right; found. Only three nodes visited, instead of going through everything.

```c
int	ft_contem(t_arvore *raiz, int valor)
{
	while (raiz != NULL)
	{
		if (valor == raiz->valor)
			return (1);
		if (valor < raiz->valor)
			raiz = raiz->esq;
		else
			raiz = raiz->dir;
	}
	return (0);
}
```

Reaching `NULL` means the value isn't there: that's exactly where it would be.

## Inserting: go down to a `NULL`

Inserting means searching until you find the `NULL` where the value should be and putting a new node there. Since the `NULL` that will change is a field (`esq` or `dir`) or the caller's own `raiz`, the function receives a **pointer to a pointer**, just like `ft_add_inicio` in the lists lesson.

```c
void	ft_insere(t_arvore **raiz, int valor)
{
	if (*raiz == NULL)
	{
		*raiz = malloc(sizeof(t_arvore));
		if (*raiz == NULL)
			return ;
		(*raiz)->valor = valor;
		(*raiz)->esq = NULL;
		(*raiz)->dir = NULL;
	}
	else if (valor < (*raiz)->valor)
		ft_insere(&(*raiz)->esq, valor);
	else if (valor > (*raiz)->valor)
		ft_insere(&(*raiz)->dir, valor);
}
```

`&(*raiz)->esq` is "the address of the current node's `esq` field". When the recursion reaches a `NULL`, it writes the new node **directly into that field**, and it's already linked to its parent.

The insertion **order** decides the shape of the tree. Inserting 1, 2, 3, 4 in that order, each one goes to the right of the previous one, and the tree becomes a "crooked list", with height 4:

```
1
 ╲
  2
   ╲
    3
     ╲
      4
```

## Traversing: recursion does the work

Almost every tree function has the same shape: "if it's `NULL`, base case; otherwise, do something with the node and call the function on both children".

```c
void	ft_mostra_em_ordem(t_arvore *raiz)
{
	if (raiz == NULL)
		return ;
	ft_mostra_em_ordem(raiz->esq);   /* 1. everything smaller */
	printf("%d ", raiz->valor);      /* 2. the node itself */
	ft_mostra_em_ordem(raiz->dir);   /* 3. everything larger */
}
```

This traversal is called **in-order**. In a search tree, it shows the values **sorted**: first the smaller ones, then the node, then the larger ones, at every node.

| Traversal | Order | Useful for |
|---|---|---|
| pre-order | node, left, right | copying the tree, drawing it |
| in-order | left, node, right | listing in sorted order |
| post-order | left, right, node | **freeing** (the children before the parent) |

## Freeing: children first

```c
void	ft_libera(t_arvore **raiz)
{
	if (*raiz == NULL)
		return ;
	ft_libera(&(*raiz)->esq);
	ft_libera(&(*raiz)->dir);
	free(*raiz);
	*raiz = NULL;
}
```

It's a post-order traversal: if the parent were freed first, you could no longer read `esq` and `dir`, and the children would leak.

## Running the example

```bash
cd exemplo
cc -Wall -Wextra -Werror main.c arvore.c
./a.out
```

```
em ordem: 20 30 40 50 60 70 80 
raiz: 50, esquerda: 30, direita: 70
tem 40? 1  tem 45? 0
depois de liberar: raiz == NULL
```

The values went in as 50, 30, 70, 20, 40, 60, 80 and came out sorted. (`em ordem` = "in order"; `tem 40?` = "has 40?"; `depois de liberar` = "after freeing".) Also run it with `valgrind ./a.out`.

## Common mistakes

| Mistake | What happens |
|---|---|
| Forgetting `esq = NULL` and `dir = NULL` in the new node | the recursion follows garbage: segmentation fault |
| `ft_insere(t_arvore *raiz, ...)` (a single `*`) | the new node is linked to a copy and gets lost (leak) |
| Freeing the parent before the children | reading freed memory, and the children leak |
| Forgetting the `NULL` case in the recursion | `raiz->esq` with `raiz == NULL`: segmentation fault |

## Mini exercise

Write `int	ft_menor(t_arvore *raiz)`, which returns the smallest value of a **non-empty** search tree. Hint: where is the smallest? Test it with the example's tree: it should give 20.

## Check yourself

1. What is the rule of a binary **search** tree?
2. Why is searching a balanced tree faster than searching a list?
3. Why does `ft_insere` receive `t_arvore **`?
4. Which traversal shows the values sorted?
5. Why does freeing use post-order?
6. Inserting 1, 2, 3, 4, 5 in that order, what is the height of the tree?

<details>
<summary>Answers</summary>

1. At every node, what's on the left is smaller and what's on the right is larger.
2. Because each step down rules out a whole subtree. In a balanced tree with 1000 nodes, it takes about 10 steps; in a list, up to 1000.
3. Because the `NULL` that becomes a new node belongs to the caller (the `raiz` or the parent's `esq`/`dir` field), and the function needs to write to it.
4. In-order: left, node, right.
5. Because, after the parent's `free`, you can no longer read `esq` and `dir`. The children have to be freed first.
6. 5: each value goes to the right of the previous one, and the tree becomes a list.

Mini exercise:

```c
int	ft_menor(t_arvore *raiz)
{
	while (raiz->esq != NULL)
		raiz = raiz->esq;
	return (raiz->valor);
}
```

The smallest value is the leftmost one: just keep going left until you can't anymore.

</details>

To practice: [binary tree exercises](../../02-exercicios/02-arvores/README.en.md).
