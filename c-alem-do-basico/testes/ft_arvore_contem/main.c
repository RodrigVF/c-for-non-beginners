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

int	main(void)
{
	t_arvore	*raiz;
	int			v[] = {50, 30, 70, 20, 40, 60, 80};
	int			busca[] = {50, 20, 40, 80, 60, 45, 10, 90, 55, -1};
	int			i;

	raiz = monta(v, 7);
	mostra("arvore: ", raiz);
	i = 0;
	while (i < 10)
	{
		printf("ft_arvore_contem(%d) = %d\n", busca[i],
			ft_arvore_contem(raiz, busca[i]));
		i++;
	}
	printf("arvore vazia, 5: %d\n", ft_arvore_contem(NULL, 5));
	solta(raiz);
	return (0);
}
