#include <stdlib.h>
#include "arvore.h"

void	ft_arvore_libera(t_arvore **raiz)
{
	if (raiz == NULL || *raiz == NULL)
		return ;
	ft_arvore_libera(&(*raiz)->esq);
	ft_arvore_libera(&(*raiz)->dir);
	free(*raiz);
	*raiz = NULL;
}
