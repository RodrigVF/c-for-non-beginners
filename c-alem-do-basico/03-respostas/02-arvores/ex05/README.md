# Answer — trees/ex05: ft_arvore_em_ordem

## Solution

```c
#include "arvore.h"

void	ft_arvore_em_ordem(t_arvore *raiz, int *saida, int *pos)
{
	if (raiz == NULL)
		return ;
	ft_arvore_em_ordem(raiz->esq, saida, pos);
	saida[*pos] = raiz->valor;
	(*pos)++;
	ft_arvore_em_ordem(raiz->dir, saida, pos);
}
```

File: [`ft_arvore_em_ordem.c`](ft_arvore_em_ordem.c)

## Reasoning

1. Base case: empty tree, nothing to write.
2. First the whole left subtree (the smaller ones), then the node itself, then the right one (the larger ones).
3. `pos` is a pointer so that every call shares the same counter. With a plain `int pos`, each call would have its own copy, and the ones on the right would overwrite the ones on the left.

## Common mistakes

- `*pos++`: by precedence, it advances the **pointer** and not the value. The right form is `(*pos)++`.
- Writing the node before the left side: that's pre-order, and the output isn't sorted.

## Edge cases

- Empty tree → writes nothing, and `*pos` stays the same.

## How to test

```bash
./run.sh ft_arvore_em_ordem
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
