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
