# Answer — trees/ex04: ft_arvore_altura

## Solution

```c
#include "arvore.h"

int	ft_arvore_altura(t_arvore *raiz)
{
	int	esquerda;
	int	direita;

	if (raiz == NULL)
		return (0);
	esquerda = ft_arvore_altura(raiz->esq);
	direita = ft_arvore_altura(raiz->dir);
	if (esquerda > direita)
		return (1 + esquerda);
	return (1 + direita);
}
```

File: [`ft_arvore_altura.c`](ft_arvore_altura.c)

## Reasoning

1. Base case: empty tree → 0.
2. It computes the height of each side **once** and stores it in variables.
3. It returns 1 + the larger of the two.

## Common mistakes

- Calling the function again inside the `if` (`if (ft_arvore_altura(esq) > ft_arvore_altura(dir)) return (1 + ft_arvore_altura(esq));`): the result is right, but each level recomputes everything, and on large trees the time explodes.
- Counting edges instead of nodes: gives 1 less than asked.

## Edge cases

- Empty tree → 0. One node → 1.
- A "crooked" tree with N nodes → N.

## How to test

```bash
./run.sh ft_arvore_altura
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
