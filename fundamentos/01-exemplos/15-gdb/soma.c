#include "../util/ft_util.h"

int	ft_soma_ate(int n)
{
	int	i;
	int	soma;

	i = 1;
	soma = 0;
	while (i < n)
	{
		soma = soma + i;
		i++;
	}
	return (soma);
}

int	main(void)
{
	int	resultado;

	resultado = ft_soma_ate(5);
	ft_putstr("1 + 2 + 3 + 4 + 5 = ");
	ft_putnbr(resultado);
	ft_putchar('\n');
	return (0);
}
