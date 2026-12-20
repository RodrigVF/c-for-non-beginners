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
	int			saida[20];
	int			pos;
	int			i;

	raiz = monta(valores, quantidade);
	mostra("", raiz);
	pos = 0;
	ft_arvore_em_ordem(raiz, saida, &pos);
	printf("  em ordem (%d):", pos);
	i = 0;
	while (i < pos)
	{
		printf(" %d", saida[i]);
		i++;
	}
	printf("\n");
	solta(raiz);
}

int	main(void)
{
	int	a[] = {50, 30, 70, 20, 40, 60, 80};
	int	b[] = {5, 4, 3, 2, 1};
	int	c[] = {13, 2, 21, -8, 5, 34, 1, 0};

	teste(a, 0);
	teste(a, 1);
	teste(a, 7);
	teste(b, 5);
	teste(c, 8);
	return (0);
}
