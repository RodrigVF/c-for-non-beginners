#include "lista.h"

void	ft_lista_inverte(t_no **lista)
{
	t_no	*anterior;
	t_no	*atual;
	t_no	*seguinte;

	if (lista == NULL)
		return ;
	anterior = NULL;
	atual = *lista;
	while (atual != NULL)
	{
		seguinte = atual->prox;
		atual->prox = anterior;
		anterior = atual;
		atual = seguinte;
	}
	*lista = anterior;
}
