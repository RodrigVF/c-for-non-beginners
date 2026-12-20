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
