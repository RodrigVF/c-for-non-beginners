# 04 — Linked lists

⏱️ ~12 minutes · Files: [`lista.h`](exemplo/lista.h), [`lista.c`](exemplo/lista.c), [`main.c`](exemplo/main.c)

## The core idea

An array is a single block with a fixed size. To "grow" it, you have to allocate a larger block and copy everything. A **linked list** solves this another way: each element is a separate block (a **node**), and each node stores the address of the next one.

```c
typedef struct s_no
{
	int			valor;
	struct s_no	*prox;
}	t_no;
```

(`no` = "node"; `valor` = "value"; `prox`, short for *próximo* = "next".) Notice that, inside the struct, the field is `struct s_no *` and not `t_no *`: on that line the `typedef` hasn't finished yet, so the nickname `t_no` doesn't exist yet.

```
lista
  │
  ▼
┌────┬──────┐    ┌────┬──────┐    ┌────┬──────┐
│ 10 │ prox─┼───>│ 20 │ prox─┼───>│ 30 │ NULL │
└────┴──────┘    └────┴──────┘    └────┴──────┘
```

- The variable `lista` ("list") is just a pointer to the **first** node.
- The last node has `prox = NULL`: that's how you know the list has ended.
- An **empty** list is `lista = NULL`.
- The nodes can be anywhere in memory: each one comes from a different `malloc`.

> 💡 Analogy: a treasure hunt. Each clue tells you where the next one is. To reach the fifth, you have to go through the first four.

## Array or list?

| | Array | Linked list |
|---|---|---|
| Get element `i` | instantly: `tab[i]` | walks through `i` nodes |
| Insert at the start | moves every element | just changes two pointers |
| Grow | reallocates and copies everything | one `malloc` per node |
| Extra memory | none | one pointer per node |

## Creating a node

```c
t_no	*ft_novo(int valor)
{
	t_no	*no;

	no = malloc(sizeof(t_no));
	if (no == NULL)
		return (NULL);
	no->valor = valor;
	no->prox = NULL;
	return (no);
}
```

Always leave `prox = NULL` in a new node. Garbage in that field becomes a pointer to nowhere.

## Walking the list: the loop you'll write a thousand times

```c
while (lista != NULL)
{
	printf("%d -> ", lista->valor);
	lista = lista->prox;
}
```

Here `lista` is a **copy** of the pointer (a function parameter), so moving it along doesn't damage the caller's list.

## Why `t_no **lista` to change the start?

To put a node at the beginning, the caller's `lista` pointer has to change: it will point to the new node. Remember the [pointers lesson](../../../fundamentos/01-exemplos/08-ponteiros/README.en.md)? For a function to change a variable, it receives the variable's **address**. Here the variable is already a pointer, so the function receives a pointer to a pointer.

```c
void	ft_add_inicio(t_no **lista, t_no *novo)
{
	novo->prox = *lista;   /* the new one points to the old first one */
	*lista = novo;         /* the caller now points to the new one */
}
```

```
before:  lista ──> [20] ──> [30] ──> NULL        novo ──> [10]

1. novo->prox = *lista;      novo ──> [10] ──> [20] ──> [30] ──> NULL
2. *lista = novo;            lista ──> [10] ──> [20] ──> [30] ──> NULL
```

Order matters: if you do step 2 first, you lose the address of `[20]`.

## Freeing: save the next one before the `free`

```c
while (*lista != NULL)
{
	seguinte = (*lista)->prox;   /* after the free, you can't read it anymore */
	free(*lista);
	*lista = seguinte;
}
```

After `free(no)`, reading `no->prox` is an access to freed memory (`valgrind` reports "Invalid read"). That's why the address of the next one (`seguinte` = "following") is saved **before**. At the end, `*lista` is `NULL`, and the caller isn't left with a dangling pointer.

## Running the example

```bash
cd exemplo
cc -Wall -Wextra -Werror main.c lista.c
./a.out
```

```
NULL
10 -> 20 -> 30 -> NULL
primeiro: 10, segundo: 20
NULL
```

The nodes were added in the order 30, 20, 10, always at the start, so the list comes out as `10 -> 20 -> 30`. (`primeiro` = "first"; `segundo` = "second".) Also run it with `valgrind ./a.out`: no leaks.

## Common mistakes

| Mistake | What happens |
|---|---|
| Forgetting `prox = NULL` in the new node | the loop follows a garbage address: segmentation fault |
| Walking with `*lista` instead of a copy | the caller loses the start of the list |
| `free(no)` and then `no->prox` | reading freed memory |
| Not handling the empty list | `lista->valor` with `lista == NULL`: segmentation fault |

## Mini exercise

Write `int	ft_soma(t_no *lista)`, which returns the sum of the list's values (0 for the empty list). Test it with the example's list: it should give 60.

## Check yourself

1. How do you know a linked list has ended?
2. How do you represent an empty list?
3. Why does `ft_add_inicio` receive `t_no **` and not `t_no *`?
4. Why save `prox` in a variable before the `free`?
5. Why is the field inside the struct `struct s_no *` and not `t_no *`?

<details>
<summary>Answers</summary>

1. The last node has `prox == NULL`.
2. With the start pointer equal to `NULL`.
3. Because the function needs to change the caller's pointer (the start of the list). To change a variable, the function receives its address, and the address of a `t_no *` is a `t_no **`.
4. After the `free`, the node can't be read anymore. Without saving it first, the rest of the list is lost (and leaks).
5. Because, on that line, the `typedef` hasn't finished yet: the name `t_no` only exists after `}	t_no;`.

Mini exercise:

```c
int	ft_soma(t_no *lista)
{
	int	soma;

	soma = 0;
	while (lista != NULL)
	{
		soma = soma + lista->valor;
		lista = lista->prox;
	}
	return (soma);
}
```

</details>

To practice: [linked list exercises](../../02-exercicios/01-listas/README.en.md).
