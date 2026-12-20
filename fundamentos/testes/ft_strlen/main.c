#include <stdio.h>

int	ft_strlen(char *str);

void	teste(char *str)
{
	printf("ft_strlen(\"%s\") = %d\n", str, ft_strlen(str));
}

int	main(void)
{
	teste("");
	teste("a");
	teste("42");
	teste("Ola, mundo C!");
	teste("tem\0coisa escondida");
	return (0);
}
