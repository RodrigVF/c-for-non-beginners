#include "arvore.h"

int	ft_arvore_conta(t_arvore *raiz)
{
	if (raiz == NULL)
		return (0);
	return (1 + ft_arvore_conta(raiz->esq) + ft_arvore_conta(raiz->dir));
}
