#include <stdio.h>
#include <stdlib.h>
#include "arvore.h"

t_arvore	*no(int valor)
{
	t_arvore	*n;

	n = malloc(sizeof(t_arvore));
	n->valor = valor;
	n->esq = NULL;
	n->dir = NULL;
	return (n);
}

void	poe(t_arvore **raiz, int valor)
{
	while (*raiz != NULL)
	{
		if (valor < (*raiz)->valor)
			raiz = &(*raiz)->esq;
		else
			raiz = &(*raiz)->dir;
	}
	*raiz = no(valor);
}

t_arvore	*monta(int *valores, int quantidade)
{
	t_arvore	*raiz;
	int			i;

	raiz = NULL;
	i = 0;
	while (i < quantidade)
	{
		poe(&raiz, valores[i]);
		i++;
	}
	return (raiz);
}

void	desenha(t_arvore *raiz)
{
	if (raiz == NULL)
	{
		printf(".");
		return ;
	}
	printf("%d", raiz->valor);
	if (raiz->esq == NULL && raiz->dir == NULL)
		return ;
	printf("(");
	desenha(raiz->esq);
	printf(" ");
	desenha(raiz->dir);
	printf(")");
}

void	mostra(char *rotulo, t_arvore *raiz)
{
	printf("%s", rotulo);
	desenha(raiz);
	printf("\n");
}

void	solta(t_arvore *raiz)
{
	if (raiz == NULL)
		return ;
	solta(raiz->esq);
	solta(raiz->dir);
	free(raiz);
}

void	teste(int valor)
{
	t_arvore	*n;

	n = ft_arvore_novo(valor);
	if (n == NULL)
	{
		printf("ft_arvore_novo(%d) = NULL\n", valor);
		return ;
	}
	printf("ft_arvore_novo(%d): valor = %d, esq = %s, dir = %s\n", valor,
		n->valor, n->esq == NULL ? "NULL" : "NAO E NULL",
		n->dir == NULL ? "NULL" : "NAO E NULL");
	free(n);
}

int	main(void)
{
	teste(50);
	teste(-3);
	teste(0);
	return (0);
}
