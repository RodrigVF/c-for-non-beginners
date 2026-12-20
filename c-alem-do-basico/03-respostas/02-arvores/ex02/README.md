# Resposta — árvores/ex02: ft_arvore_contem

## Solução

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

Arquivo: [`ft_arvore_contem.c`](ft_arvore_contem.c)

## Raciocínio

1. Em cada nó: se é o valor, devolve 1.
2. Senão, a regra diz de que lado ele estaria: esquerda se for menor, direita se for maior.
3. Chegou a `NULL`: o valor não está na árvore.

## Erros comuns

- Procurar nos dois lados: funciona, mas visita a árvore toda e perde a vantagem da árvore de busca.

## Casos extremos

- Árvore vazia → 0.

## Testando

```bash
./run.sh ft_arvore_contem
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
