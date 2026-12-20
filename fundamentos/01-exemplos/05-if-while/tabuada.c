#include "../util/ft_util.h"

void	linha_da_tabuada(int n, int i)
{
	ft_putnbr(n);
	ft_putstr(" x ");
	ft_putnbr(i);
	ft_putstr(" = ");
	ft_putnbr(n * i);
	ft_putchar('\n');
}

int	main(void)
{
	int	i;

	i = 1;
	while (i <= 5)
	{
		linha_da_tabuada(7, i);
		i++;
	}
	return (0);
}
