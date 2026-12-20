#include <stdio.h>
#include <limits.h>

void	ft_putnbr(int nb);

void	teste(int n)
{
	printf("[");
	ft_putnbr(n);
	printf("] esperado [%d]\n", n);
}

int	main(void)
{
	setbuf(stdout, NULL);
	teste(0);
	teste(7);
	teste(-7);
	teste(10);
	teste(42);
	teste(-42);
	teste(100000);
	teste(INT_MAX);
	teste(INT_MIN);
	teste(INT_MIN + 1);
	return (0);
}
