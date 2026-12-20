#include <stdio.h>

void	ft_print_alphabet(void);

int	main(void)
{
	setbuf(stdout, NULL);
	printf("[");
	ft_print_alphabet();
	printf("]\n");
	return (0);
}
