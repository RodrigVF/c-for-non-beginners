# Resposta — árvores/ex05: ft_arvore_em_ordem

## Solução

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

Arquivo: [`ft_arvore_em_ordem.c`](ft_arvore_em_ordem.c)

## Raciocínio

1. Caso base: árvore vazia, nada a escrever.
2. Primeiro a subárvore esquerda inteira (os menores), depois o próprio nó, depois a direita (os maiores).
3. `pos` é um ponteiro para que todas as chamadas compartilhem o mesmo contador. Com um `int pos` comum, cada chamada teria a sua cópia, e as da direita escreveriam por cima das da esquerda.

## Erros comuns

- `*pos++`: pela precedência, avança o **ponteiro** e não o valor. O certo é `(*pos)++`.
- Escrever o nó antes da esquerda: isso é pré-ordem, e a saída não fica ordenada.

## Casos extremos

- Árvore vazia → não escreve nada, e `*pos` continua igual.

## Testando

```bash
./run.sh ft_arvore_em_ordem
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
