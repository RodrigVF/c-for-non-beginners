# Answer — trees/ex03: ft_arvore_conta

## Solution

```c
#include "arvore.h"

int	ft_arvore_conta(t_arvore *raiz)
{
	if (raiz == NULL)
		return (0);
	return (1 + ft_arvore_conta(raiz->esq) + ft_arvore_conta(raiz->dir));
}
```

File: [`ft_arvore_conta.c`](ft_arvore_conta.c)

## Reasoning

1. Base case: an empty tree has 0 nodes.
2. Otherwise: 1 (the node itself) + the nodes on the left + the nodes on the right. Each subtree is counted by the same function.

## Common mistakes

- Forgetting the `NULL` case: the recursion reaches a leaf, calls itself on `esq == NULL` and does `raiz->esq` with `raiz == NULL`.

## Edge cases

- Empty tree → 0. A single node → 1.

## How to test

```bash
./run.sh ft_arvore_conta
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
