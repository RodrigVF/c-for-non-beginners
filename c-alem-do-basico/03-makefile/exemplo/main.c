#include <unistd.h>
#include "ft.h"

int	main(void)
{
	ft_putnbr(ft_soma(2, 40));
	write(1, "\n", 1);
	return (0);
}
