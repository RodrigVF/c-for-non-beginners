# Answer — trees/ex02: ft_arvore_contem

## Solution

```c
#include "arvore.h"

int	ft_arvore_contem(t_arvore *raiz, int valor)
{
	while (raiz != NULL)
	{
		if (valor == raiz->valor)
			return (1);
		if (valor < raiz->valor)
			raiz = raiz->esq;
		else
			raiz = raiz->dir;
	}
	return (0);
}
```

File: [`ft_arvore_contem.c`](ft_arvore_contem.c)

## Reasoning

1. At each node: if it's the value, return 1.
2. Otherwise, the rule says which side it would be on: left if smaller, right if larger.
3. Reached `NULL`: the value isn't in the tree.

## Common mistakes

- Searching both sides: it works, but it visits the whole tree and loses the advantage of a search tree.

## Edge cases

- Empty tree → 0.

## How to test

```bash
./run.sh ft_arvore_contem
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
