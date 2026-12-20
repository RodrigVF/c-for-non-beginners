#include <stdlib.h>
#include "lista.h"

void	ft_lista_remove_valor(t_no **lista, int valor)
{
	t_no	*removido;

	if (lista == NULL)
		return ;
	while (*lista != NULL)
	{
		if ((*lista)->valor == valor)
		{
			removido = *lista;
			*lista = removido->prox;
			free(removido);
		}
		else
			lista = &(*lista)->prox;
	}
}
