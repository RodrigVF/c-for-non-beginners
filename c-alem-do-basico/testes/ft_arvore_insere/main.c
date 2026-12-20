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
	int			i;

	raiz = NULL;
	ft_arvore_insere(&raiz, 50);
	mostra("so a raiz:      ", raiz);
	i = 1;
	while (i < 7)
	{
		ft_arvore_insere(&raiz, v[i]);
		i++;
	}
	mostra("7 valores:      ", raiz);
	ft_arvore_insere(&raiz, 30);
	ft_arvore_insere(&raiz, 80);
	mostra("repetidos:      ", raiz);
	ft_arvore_insere(&raiz, 65);
	ft_arvore_insere(&raiz, 10);
	mostra("mais 65 e 10:   ", raiz);
	solta(raiz);
	raiz = NULL;
	i = 1;
	while (i <= 4)
	{
		ft_arvore_insere(&raiz, i);
		i++;
	}
	mostra("1, 2, 3, 4:     ", raiz);
	solta(raiz);
	ft_arvore_insere(NULL, 1);
	printf("ponteiro NULL: nao quebrou\n");
	return (0);
}
