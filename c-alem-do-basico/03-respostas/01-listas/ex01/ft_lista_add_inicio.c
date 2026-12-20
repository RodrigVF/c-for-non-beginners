#include "lista.h"

void	ft_lista_add_inicio(t_no **lista, t_no *novo)
{
	if (lista == NULL || novo == NULL)
		return ;
	novo->prox = *lista;
	*lista = novo;
}
