# Answer — lists/ex05: ft_lista_inverte

## Solution

```c
#include "lista.h"

void	ft_lista_inverte(t_no **lista)
{
	t_no	*anterior;
	t_no	*atual;
	t_no	*seguinte;

	if (lista == NULL)
		return ;
	anterior = NULL;
	atual = *lista;
	while (atual != NULL)
	{
		seguinte = atual->prox;
		atual->prox = anterior;
		anterior = atual;
		atual = seguinte;
	}
	*lista = anterior;
}
```

File: [`ft_lista_inverte.c`](ft_lista_inverte.c)

(`anterior` = "previous"; `atual` = "current"; `seguinte` = "following".)

## Reasoning

1. It starts with `anterior = NULL`: the first node will become the last, and the last one points to `NULL`.
2. At each node: save `seguinte`, flip the arrow (`atual->prox = anterior`) and move both pointers one step.
3. When `atual` reaches `NULL`, `anterior` is the old last node: the new start.
4. Draw three boxes on paper and run the loop by hand: it becomes much clearer.

## Common mistakes

- Not saving `seguinte` before flipping the arrow: the rest of the list is lost.
- Forgetting `*lista = anterior;` at the end: the caller still points to the old first node, which is now the last (the list seems to have a single node).

## Edge cases

- Empty list and one-node list: the loop works without a special case.

## How to test

```bash
./run.sh ft_lista_inverte
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
