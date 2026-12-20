#include <unistd.h>

int	ft_strlen(char *str)
{
	int	i;

	i = 0;
	while (str[i] != '\0')
		i++;
	return (i);
}

int	main(void)
{
	write(1, "ft_strlen(NULL)...\n", 19);
	return (ft_strlen(0));
}
