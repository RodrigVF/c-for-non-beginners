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
	ft_lista_add_fim(&lista, no(1));
	mostra("lista vazia, depois de 1: ", lista);
	primeiro = lista;
	ft_lista_add_fim(&lista, no(2));
	ft_lista_add_fim(&lista, no(3));
	ft_lista_add_fim(&lista, no(4));
	mostra("depois de 2, 3 e 4: ", lista);
	printf("o inicio nao mudou: %s\n", lista == primeiro ? "sim" : "nao");
	ft_lista_add_fim(&lista, NULL);
	mostra("depois de NULL (nada muda): ", lista);
	ft_lista_add_fim(NULL, NULL);
	printf("lista NULL: nao quebrou\n");
	solta(lista);
	return (0);
}
