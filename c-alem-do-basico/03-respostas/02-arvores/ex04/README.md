# Resposta — árvores/ex04: ft_arvore_altura

## Solução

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

Arquivo: [`ft_arvore_altura.c`](ft_arvore_altura.c)

## Raciocínio

1. Caso base: árvore vazia → 0.
2. Calcula a altura de cada lado **uma vez** e guarda em variáveis.
3. Devolve 1 + a maior das duas.

## Erros comuns

- Chamar a função de novo dentro do `if` (`if (ft_arvore_altura(esq) > ft_arvore_altura(dir)) return (1 + ft_arvore_altura(esq));`): o resultado sai certo, mas cada nível recalcula tudo, e em árvores grandes o tempo explode.
- Contar arestas em vez de nós: dá 1 a menos que o pedido.

## Casos extremos

- Árvore vazia → 0. Um nó → 1.
- Árvore "torta" com N nós → N.

## Testando

```bash
./run.sh ft_arvore_altura
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
