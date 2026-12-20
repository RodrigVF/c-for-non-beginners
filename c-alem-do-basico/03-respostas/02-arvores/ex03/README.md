# Resposta — árvores/ex03: ft_arvore_conta

## Solução

```c
#include "arvore.h"

int	ft_arvore_conta(t_arvore *raiz)
{
	if (raiz == NULL)
		return (0);
	return (1 + ft_arvore_conta(raiz->esq) + ft_arvore_conta(raiz->dir));
}
```

Arquivo: [`ft_arvore_conta.c`](ft_arvore_conta.c)

## Raciocínio

1. Caso base: árvore vazia tem 0 nós.
2. Senão: 1 (o próprio nó) + os nós da esquerda + os nós da direita. Cada subárvore é contada pela mesma função.

## Erros comuns

- Esquecer o caso `NULL`: a recursão chega numa folha, chama para `esq == NULL` e faz `raiz->esq` com `raiz == NULL`.

## Casos extremos

- Árvore vazia → 0. Um nó só → 1.

## Testando

```bash
./run.sh ft_arvore_conta
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
