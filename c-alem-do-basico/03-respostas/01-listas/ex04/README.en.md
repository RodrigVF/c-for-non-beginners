# Answer — lists/ex04: ft_lista_libera

## Solution

```c
#include <stdlib.h>
#include "lista.h"

void	ft_lista_libera(t_no **lista)
{
	t_no	*seguinte;

	if (lista == NULL)
		return ;
	while (*lista != NULL)
	{
		seguinte = (*lista)->prox;
		free(*lista);
		*lista = seguinte;
	}
}
```

File: [`ft_lista_libera.c`](ft_lista_libera.c)

(`seguinte` = "following", the next node.)

## Reasoning

1. It saves `seguinte = (*lista)->prox` **before** the `free`.
2. It frees the current node and moves on: `*lista = seguinte`.
3. When the loop ends, `*lista` is already `NULL`: the caller isn't left with a pointer to freed memory.

## Common mistakes

- `free(*lista); *lista = (*lista)->prox;`: reads a node that was already freed (`Invalid read` in `valgrind`).
- Freeing only the first node: the others leak.

## Edge cases

- Empty list → doesn't enter the loop.
- `lista == NULL` → does nothing.

## How to test

```bash
./run.sh ft_lista_libera
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
