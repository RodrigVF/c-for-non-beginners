#include <unistd.h>

int	main(void)
{
	write(1, "Vou sair com o codigo 42. Rode: echo $?\n", 40);
	return (42);
}
