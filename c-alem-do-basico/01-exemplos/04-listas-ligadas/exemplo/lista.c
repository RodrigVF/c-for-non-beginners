#include <stdio.h>
#include <stdlib.h>
#include "lista.h"

t_no	*ft_novo(int valor)
{
	t_no	*no;

	no = malloc(sizeof(t_no));
	if (no == NULL)
		return (NULL);
	no->valor = valor;
	no->prox = NULL;
	return (no);
}

void	ft_add_inicio(t_no **lista, t_no *novo)
{
	if (novo == NULL)
		return ;
	novo->prox = *lista;
	*lista = novo;
}

void	ft_mostra(t_no *lista)
{
	while (lista != NULL)
	{
		printf("%d -> ", lista->valor);
		lista = lista->prox;
	}
	printf("NULL\n");
}

void	ft_libera(t_no **lista)
{
	t_no	*seguinte;

	while (*lista != NULL)
	{
		seguinte = (*lista)->prox;
		free(*lista);
		*lista = seguinte;
	}
}
