#include <stdio.h>

void	ft_print_reverse_alphabet(void);

int	main(void)
{
	setbuf(stdout, NULL);
	printf("[");
	ft_print_reverse_alphabet();
	printf("]\n");
	return (0);
}
