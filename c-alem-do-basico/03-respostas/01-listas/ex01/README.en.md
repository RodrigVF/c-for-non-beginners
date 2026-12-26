# Answer — lists/ex01: ft_lista_add_inicio

## Solution

```c
#include "lista.h"

void	ft_lista_add_inicio(t_no **lista, t_no *novo)
{
	if (lista == NULL || novo == NULL)
		return ;
	novo->prox = *lista;
	*lista = novo;
}
```

File: [`ft_lista_add_inicio.c`](ft_lista_add_inicio.c)

## Reasoning

1. It guards both pointers: with `lista == NULL`, `*lista` would be a segfault.
2. `novo->prox = *lista;` links the new node to the old first one (or to `NULL`, if the list was empty).
3. `*lista = novo;` changes the caller's pointer. That's why the function receives `t_no **`.

## Common mistakes

- Swapping the steps: `*lista = novo; novo->prox = *lista;` makes the node point to itself, and the rest of the list is lost.
- Receiving `t_no *lista` and doing `lista = novo;`: only the local copy changes, and the caller doesn't see the new node.

## Edge cases

- Empty list: `novo->prox` becomes `NULL` and `*lista` becomes `novo`. It works without a special case.
- `novo == NULL` or `lista == NULL`: does nothing.

## How to test

```bash
./run.sh ft_lista_add_inicio
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
