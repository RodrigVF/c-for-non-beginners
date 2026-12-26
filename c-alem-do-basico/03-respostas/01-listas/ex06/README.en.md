# Answer — lists/ex06: ft_lista_remove_valor

## Solution

```c
#include <stdlib.h>
#include "lista.h"

void	ft_lista_remove_valor(t_no **lista, int valor)
{
	t_no	*removido;

	if (lista == NULL)
		return ;
	while (*lista != NULL)
	{
		if ((*lista)->valor == valor)
		{
			removido = *lista;
			*lista = removido->prox;
			free(removido);
		}
		else
			lista = &(*lista)->prox;
	}
}
```

File: [`ft_lista_remove_valor.c`](ft_lista_remove_valor.c)

(`removido` = "removed".)

## Reasoning

1. `lista` always points to the pointer that leads to the current node: at first, the start of the list; after that, the previous node's `prox` field.
2. If the current node has the value: `*lista = removido->prox` skips the node (links the previous one straight to the following one) and `free` releases it. It does **not** move on, because the following node is now in the same place and also needs to be checked.
3. Otherwise, it moves on: `lista = &(*lista)->prox` (the address of the current node's `prox` field).
4. Since changing the start and changing the middle are the same code, there's no special case for the first node.

## Common mistakes

- Taking the node out of the list and forgetting the `free`: `valgrind` reports a leak.
- Moving on after removing: with two consecutive nodes with the value (`[7] ──> [7]`), the second one escapes.
- With a `t_no *anterior`, forgetting to handle the case where the first node is removed: the caller's start points to freed memory.

## Edge cases

- All the nodes have the value → the list becomes `NULL`.
- A value that isn't there → nothing changes.
- Empty list → does nothing.

## How to test

```bash
./run.sh ft_lista_remove_valor
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
