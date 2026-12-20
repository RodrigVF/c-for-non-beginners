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

void	teste(int valor)
{
	t_no	*n;

	n = ft_lista_novo(valor);
	if (n == NULL)
	{
		printf("ft_lista_novo(%d) = NULL\n", valor);
		return ;
	}
	printf("ft_lista_novo(%d): valor = %d, prox = %s\n", valor, n->valor,
		n->prox == NULL ? "NULL" : "NAO E NULL");
	free(n);
}

int	main(void)
{
	teste(42);
	teste(-7);
	teste(0);
	teste(2147483647);
	return (0);
}
