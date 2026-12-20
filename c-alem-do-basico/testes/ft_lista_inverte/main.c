#include <stdio.h>
#include <stdlib.h>
#include "lista.h"

t_no	*no(int valor)
{
	t_no	*n;

	n = malloc(sizeof(t_no));
	n->valor = valor;
	n->prox = NULL;
	return (n);
}

t_no	*monta(int *valores, int quantidade)
{
	t_no	*lista;
	t_no	*novo;
	int		i;

	lista = NULL;
	i = quantidade - 1;
	while (i >= 0)
	{
		novo = no(valores[i]);
		novo->prox = lista;
		lista = novo;
		i--;
	}
	return (lista);
}

void	mostra(char *rotulo, t_no *lista)
{
	printf("%s", rotulo);
	while (lista != NULL)
	{
		printf("%d -> ", lista->valor);
		lista = lista->prox;
	}
	printf("NULL\n");
}

void	solta(t_no *lista)
{
	t_no	*seguinte;

	while (lista != NULL)
	{
		seguinte = lista->prox;
		free(lista);
		lista = seguinte;
	}
}

void	teste(int *valores, int quantidade)
{
	t_no	*lista;

	lista = monta(valores, quantidade);
	mostra("antes:  ", lista);
	ft_lista_inverte(&lista);
	mostra("depois: ", lista);
	solta(lista);
}

int	main(void)
{
	int	a[] = {1, 2, 3, 4, 5};
	int	b[] = {10, 20};
	int	c[] = {42};

	teste(a, 5);
	teste(b, 2);
	teste(c, 1);
	teste(c, 0);
	ft_lista_inverte(NULL);
	printf("ponteiro NULL: nao quebrou\n");
	return (0);
}
