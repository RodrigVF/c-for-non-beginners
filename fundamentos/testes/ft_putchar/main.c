#include <stdio.h>

void	ft_putchar(char c);

int	main(void)
{
	setbuf(stdout, NULL);
	ft_putchar('4');
	ft_putchar('2');
	ft_putchar('\n');
	ft_putchar('a');
	ft_putchar('Z');
	ft_putchar('!');
	ft_putchar('\n');
	return (0);
}
