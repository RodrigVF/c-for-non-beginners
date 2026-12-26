# Answer — lists/ex03: ft_lista_add_fim

## Solution

```c
#include "lista.h"

void	ft_lista_add_fim(t_no **lista, t_no *novo)
{
	t_no	*atual;

	if (lista == NULL || novo == NULL)
		return ;
	if (*lista == NULL)
	{
		*lista = novo;
		return ;
	}
	atual = *lista;
	while (atual->prox != NULL)
		atual = atual->prox;
	atual->prox = novo;
}
```

File: [`ft_lista_add_fim.c`](ft_lista_add_fim.c)

(`atual` = "current".)

## Reasoning

1. Empty list: there is no last node, so the new one becomes the start (`*lista = novo`).
2. Otherwise, it goes down to the node with `prox == NULL`. The condition is `atual->prox != NULL`, to stop **at** the last one, not after it.
3. It links: `atual->prox = novo`. The start of the list doesn't change.

## Common mistakes

- Walking with `*lista` instead of an `atual` variable: the caller ends up pointing to the last node, and the beginning of the list is lost (leak).
- Stopping at `atual == NULL`: by then you're past the last one, and there's nowhere to link the new node.

## Edge cases

- Empty list → the new node becomes the first.
- `novo == NULL` or `lista == NULL` → does nothing.

## How to test

```bash
./run.sh ft_lista_add_fim
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
