#include "lista.h"

int	ft_lista_tamanho(t_no *lista)
{
	int	tamanho;

	tamanho = 0;
	while (lista != NULL)
	{
		tamanho++;
		lista = lista->prox;
	}
	return (tamanho);
}
