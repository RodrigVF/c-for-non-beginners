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

int	main(void)
{
	t_no	*lista;
	t_no	*primeiro;

	lista = NULL;
	ft_lista_add_inicio(&lista, no(3));
	mostra("depois de 3: ", lista);
	primeiro = lista;
	ft_lista_add_inicio(&lista, no(2));
	ft_lista_add_inicio(&lista, no(1));
	mostra("depois de 2 e 1: ", lista);
	printf("o 3 continua sendo o mesmo no: %s\n",
		lista->prox->prox == primeiro ? "sim" : "nao");
	ft_lista_add_inicio(&lista, NULL);
	mostra("depois de NULL (nada muda): ", lista);
	ft_lista_add_inicio(NULL, NULL);
	printf("lista NULL: nao quebrou\n");
	solta(lista);
	return (0);
}
