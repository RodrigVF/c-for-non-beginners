# Resposta — árvores/ex01: ft_arvore_insere

## Solução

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

Arquivo: [`ft_arvore_insere.c`](ft_arvore_insere.c)

## Raciocínio

1. Caso base: `*raiz == NULL` é o lugar do valor. Aloca o nó e escreve o endereço **direto** em `*raiz`, que é a raiz de quem chamou ou o campo `esq`/`dir` do pai.
2. Menor: desce para a esquerda passando `&(*raiz)->esq`, o endereço do campo. Maior: para a direita.
3. Igual: não entra em nenhum `if`, e o valor repetido é ignorado.

## Erros comuns

- Passar `(*raiz)->esq` (sem `&`): a recursão recebe uma cópia, o nó novo não fica ligado e vaza.
- Usar `<=` para ir à esquerda: os repetidos entram na árvore.

## Casos extremos

- Árvore vazia → o nó vira a raiz.
- Valores em ordem crescente → cada um vai para a direita do anterior, e a árvore vira uma "lista".
- `raiz == NULL` → não faz nada.

## Testando

```bash
./run.sh ft_arvore_insere
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
