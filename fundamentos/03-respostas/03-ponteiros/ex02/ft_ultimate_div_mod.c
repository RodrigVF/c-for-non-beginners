void	ft_ultimate_div_mod(int *a, int *b)
{
	int	quociente;
	int	resto;

	quociente = *a / *b;
	resto = *a % *b;
	*a = quociente;
	*b = resto;
}
