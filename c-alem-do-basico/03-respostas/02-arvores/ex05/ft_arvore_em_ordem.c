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
