#include <stdio.h>
#include <stdlib.h>
#include "arvore.h"

void	ft_insere(t_arvore **raiz, int valor)
{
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
		ft_insere(&(*raiz)->esq, valor);
	else if (valor > (*raiz)->valor)
		ft_insere(&(*raiz)->dir, valor);
}

void	ft_mostra_em_ordem(t_arvore *raiz)
{
	if (raiz == NULL)
		return ;
	ft_mostra_em_ordem(raiz->esq);
	printf("%d ", raiz->valor);
	ft_mostra_em_ordem(raiz->dir);
}

int	ft_contem(t_arvore *raiz, int valor)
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

void	ft_libera(t_arvore **raiz)
{
	if (*raiz == NULL)
		return ;
	ft_libera(&(*raiz)->esq);
	ft_libera(&(*raiz)->dir);
	free(*raiz);
	*raiz = NULL;
}
