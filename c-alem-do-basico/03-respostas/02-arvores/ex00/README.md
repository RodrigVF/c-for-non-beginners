# Answer — trees/ex00: ft_arvore_novo

## Solution

```c
#include <stdlib.h>
#include "arvore.h"

t_arvore	*ft_arvore_novo(int valor)
{
	t_arvore	*no;

	no = malloc(sizeof(t_arvore));
	if (no == NULL)
		return (NULL);
	no->valor = valor;
	no->esq = NULL;
	no->dir = NULL;
	return (no);
}
```

File: [`ft_arvore_novo.c`](ft_arvore_novo.c)

## Reasoning

1. `malloc(sizeof(t_arvore))`, then check the return value.
2. Fill in all three fields: `malloc` doesn't zero anything.

## Common mistakes

- Forgetting to set `esq` or `dir` to `NULL`: the recursive functions follow garbage.

## Edge cases

- Any `int`.

## How to test

```bash
./run.sh ft_arvore_novo
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
