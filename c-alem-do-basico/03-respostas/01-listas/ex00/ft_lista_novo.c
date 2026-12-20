#include <stdlib.h>
#include "lista.h"

t_no	*ft_lista_novo(int valor)
{
	t_no	*no;

	no = malloc(sizeof(t_no));
	if (no == NULL)
		return (NULL);
	no->valor = valor;
	no->prox = NULL;
	return (no);
}
