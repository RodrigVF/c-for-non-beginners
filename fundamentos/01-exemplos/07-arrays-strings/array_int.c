#include "../util/ft_util.h"

int	soma(int *tab, int tamanho)
{
	int	i;
	int	total;

	i = 0;
	total = 0;
	while (i < tamanho)
	{
		total = total + tab[i];
		i++;
	}
	return (total);
}

int	main(void)
{
	int	notas[3];

	notas[0] = 10;
	notas[1] = 7;
	notas[2] = 25;
	ft_putstr("soma das notas = ");
	ft_putnbr(soma(notas, 3));
	ft_putchar('\n');
	return (0);
}
