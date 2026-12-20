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
	int		v[] = {1, 2, 3, 4, 5};

	lista = monta(v, 5);
	mostra("antes: ", lista);
	ft_lista_libera(&lista);
	printf("depois: lista = %s\n", lista == NULL ? "NULL" : "NAO E NULL");
	lista = monta(v, 1);
	ft_lista_libera(&lista);
	printf("um no: lista = %s\n", lista == NULL ? "NULL" : "NAO E NULL");
	ft_lista_libera(&lista);
	printf("lista vazia: nao quebrou\n");
	ft_lista_libera(NULL);
	printf("ponteiro NULL: nao quebrou\n");
	return (0);
}
