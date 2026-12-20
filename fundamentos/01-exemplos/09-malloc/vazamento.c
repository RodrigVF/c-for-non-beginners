#include <stdlib.h>
#include "../util/ft_util.h"

int	main(void)
{
	int	*numeros;
	int	i;

	i = 0;
	while (i < 3)
	{
		numeros = malloc(sizeof(int) * 10);
		if (numeros == NULL)
			return (1);
		numeros[0] = i;
		i++;
	}
	ft_putendl("Pedi 3 blocos de 40 bytes e nao devolvi nenhum.");
	return (0);
}
