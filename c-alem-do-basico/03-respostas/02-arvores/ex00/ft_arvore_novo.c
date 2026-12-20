#include <stdlib.h>
#include "arvore.h"

t_arvore	*ft_arvore_novo(int valor)
{
	t_arvore	*no;

	no = malloc(sizeof(t_arvore));
	if (no == NULL)
		return (NULL);
	no->valor = valor;
	no->esq = NULL;
	no->dir = NULL;
	return (no);
}
