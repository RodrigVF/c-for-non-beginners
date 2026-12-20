#include <stdio.h>
#include "lista.h"

int	main(void)
{
	t_no	*lista;

	lista = NULL;
	ft_mostra(lista);
	ft_add_inicio(&lista, ft_novo(30));
	ft_add_inicio(&lista, ft_novo(20));
	ft_add_inicio(&lista, ft_novo(10));
	ft_mostra(lista);
	printf("primeiro: %d, segundo: %d\n", lista->valor, lista->prox->valor);
	ft_libera(&lista);
	ft_mostra(lista);
	return (0);
}
