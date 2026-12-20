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
	mostra("", lista);
	printf("  tamanho = %d\n", ft_lista_tamanho(lista));
	solta(lista);
}

int	main(void)
{
	int	a[] = {7};
	int	b[] = {1, 2, 3, 4, 5};
	int	c[] = {0, 0, 0};

	teste(a, 0);
	teste(a, 1);
	teste(b, 5);
	teste(c, 3);
	return (0);
}
