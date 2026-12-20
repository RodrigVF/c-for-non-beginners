#include <stdio.h>

void	ft_ultimate_div_mod(int *a, int *b);

void	teste(int x, int y)
{
	int	a;
	int	b;

	a = x;
	b = y;
	ft_ultimate_div_mod(&a, &b);
	printf("a=%d b=%d -> a=%d b=%d\n", x, y, a, b);
}

int	main(void)
{
	teste(42, 10);
	teste(10, 42);
	teste(-7, 2);
	teste(7, -2);
	teste(0, 5);
	return (0);
}
