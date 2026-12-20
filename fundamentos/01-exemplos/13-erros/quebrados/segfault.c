#include <unistd.h>

int	main(void)
{
	char	*str;

	str = "imutavel";
	write(1, "vou tentar mudar um literal...\n", 31);
	str[0] = 'I';
	write(1, "nunca chego aqui\n", 17);
	return (0);
}
