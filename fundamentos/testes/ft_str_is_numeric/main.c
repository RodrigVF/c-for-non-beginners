#include <stdio.h>

int	ft_str_is_numeric(char *str);

void	teste(char *str)
{
	printf("\"%s\" -> %d\n", str, ft_str_is_numeric(str));
}

int	main(void)
{
	teste("123");
	teste("0");
	teste("");
	teste("12a");
	teste("a12");
	teste(" 1");
	teste("-1");
	teste("/:");
	return (0);
}
