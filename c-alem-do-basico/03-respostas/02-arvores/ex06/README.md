# Answer — trees/ex06: ft_arvore_libera

## Solution

```c
#include <stdlib.h>
#include "arvore.h"

void	ft_arvore_libera(t_arvore **raiz)
{
	if (raiz == NULL || *raiz == NULL)
		return ;
	ft_arvore_libera(&(*raiz)->esq);
	ft_arvore_libera(&(*raiz)->dir);
	free(*raiz);
	*raiz = NULL;
}
```

File: [`ft_arvore_libera.c`](ft_arvore_libera.c)

## Reasoning

1. Base case: nothing to free.
2. It frees the left and the right **first**: they are only reachable through the current node.
3. `free(*raiz)` and `*raiz = NULL`: along the way, each parent's child field is also set to `NULL`, and the caller gets `NULL`.

## Common mistakes

- Calling `free` on the parent first and then reading `esq`: reading freed memory.
- Forgetting `*raiz = NULL`: the caller is left with a pointer to freed memory, and freeing it again causes a *double free*.

## Edge cases

- Empty tree → does nothing.
- `raiz == NULL` → does nothing.

## How to test

```bash
./run.sh ft_arvore_libera
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
