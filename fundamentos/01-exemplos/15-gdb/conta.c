#include "../util/ft_util.h"

int	ft_conta_letra(char *str, char letra)
{
	int	i;
	int	total;

	i = 0;
	total = 0;
	while (str[i] != '\0')
	{
		if (str[i] == letra)
			total++;
		i++;
	}
	return (total);
}

int	main(int argc, char **argv)
{
	(void)argc;
	ft_putstr("letras 'a': ");
	ft_putnbr(ft_conta_letra(argv[1], 'a'));
	ft_putchar('\n');
	return (0);
}
