#include "../util/ft_util.h"

int	main(int argc, char **argv)
{
	int	i;

	if (argc < 2)
	{
		ft_putendl("uso: ./eco palavra [outras palavras...]");
		return (1);
	}
	i = 1;
	while (i < argc)
	{
		ft_putstr(argv[i]);
		if (i < argc - 1)
			ft_putchar(' ');
		i++;
	}
	ft_putchar('\n');
	return (0);
}
