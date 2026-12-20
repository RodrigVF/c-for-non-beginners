#include <unistd.h>

void	ft_diz_oi(void);

int	main(void)
{
	ft_diz_oi();
	return (0);
}

void	ft_diz_oi(void)
{
	write(1, "oi! eu fui definida DEPOIS da main\n", 35);
}
