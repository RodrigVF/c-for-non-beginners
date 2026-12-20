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

void	teste(int *valores, int quantidade)
{
	t_arvore	*raiz;

	raiz = monta(valores, quantidade);
	mostra("", raiz);
	printf("  altura = %d\n", ft_arvore_altura(raiz));
	solta(raiz);
}

int	main(void)
{
	int	a[] = {50, 30, 70, 20, 40, 60, 80};
	int	b[] = {1, 2, 3, 4, 5};
	int	c[] = {50, 30, 20, 10, 70};
	int	d[] = {8};

	teste(a, 0);
	teste(d, 1);
	teste(a, 3);
	teste(a, 7);
	teste(b, 5);
	teste(c, 5);
	return (0);
}
