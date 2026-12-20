#include "lista.h"

void	ft_lista_add_fim(t_no **lista, t_no *novo)
{
	t_no	*atual;

	if (lista == NULL || novo == NULL)
		return ;
	if (*lista == NULL)
	{
		*lista = novo;
		return ;
	}
	atual = *lista;
	while (atual->prox != NULL)
		atual = atual->prox;
	atual->prox = novo;
}
