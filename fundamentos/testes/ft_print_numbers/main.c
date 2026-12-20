#include <stdio.h>

void	ft_print_numbers(void);

int	main(void)
{
	setbuf(stdout, NULL);
	printf("[");
	ft_print_numbers();
	printf("]\n");
	return (0);
}
