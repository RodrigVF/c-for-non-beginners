#include <stdio.h>

int	ft_factorial(int nb);

void	teste(int nb)
{
	printf("ft_factorial(%d) = %d\n", nb, ft_factorial(nb));
}

int	main(void)
{
	teste(-5);
	teste(0);
	teste(1);
	teste(5);
	teste(10);
	teste(12);
	return (0);
}
