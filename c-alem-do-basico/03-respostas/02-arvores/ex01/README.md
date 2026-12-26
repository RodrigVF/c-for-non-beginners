# Answer — trees/ex01: ft_arvore_insere

## Solution

```c
#include <stdlib.h>
#include "arvore.h"

void	ft_arvore_insere(t_arvore **raiz, int valor)
{
	if (raiz == NULL)
		return ;
	if (*raiz == NULL)
	{
		*raiz = malloc(sizeof(t_arvore));
		if (*raiz == NULL)
			return ;
		(*raiz)->valor = valor;
		(*raiz)->esq = NULL;
		(*raiz)->dir = NULL;
	}
	else if (valor < (*raiz)->valor)
		ft_arvore_insere(&(*raiz)->esq, valor);
	else if (valor > (*raiz)->valor)
		ft_arvore_insere(&(*raiz)->dir, valor);
}
```

File: [`ft_arvore_insere.c`](ft_arvore_insere.c)

## Reasoning

1. Base case: `*raiz == NULL` is the value's place. It allocates the node and writes the address **directly** into `*raiz`, which is the caller's root or the parent's `esq`/`dir` field.
2. Smaller: go down to the left, passing `&(*raiz)->esq`, the address of the field. Larger: to the right.
3. Equal: it doesn't enter any `if`, and the repeated value is ignored.

## Common mistakes

- Passing `(*raiz)->esq` (without `&`): the recursion receives a copy, the new node isn't linked and leaks.
- Using `<=` to go left: repeated values enter the tree.

## Edge cases

- Empty tree → the node becomes the root.
- Values in ascending order → each one goes to the right of the previous one, and the tree becomes a "list".
- `raiz == NULL` → does nothing.

## How to test

```bash
./run.sh ft_arvore_insere
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
