#include <stdio.h>

void	ft_putstr(char *str);

void	teste(char *str)
{
	printf("[");
	ft_putstr(str);
	printf("]\n");
}

int	main(void)
{
	setbuf(stdout, NULL);
	teste("Ola, mundo C!");
	teste("");
	teste("a");
	teste("com\ttab e espaco");
	teste("quebra\nde linha");
	return (0);
}
