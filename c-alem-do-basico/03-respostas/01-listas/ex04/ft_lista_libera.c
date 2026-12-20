#include <stdlib.h>
#include "lista.h"

void	ft_lista_libera(t_no **lista)
{
	t_no	*seguinte;

	if (lista == NULL)
		return ;
	while (*lista != NULL)
	{
		seguinte = (*lista)->prox;
		free(*lista);
		*lista = seguinte;
	}
}
