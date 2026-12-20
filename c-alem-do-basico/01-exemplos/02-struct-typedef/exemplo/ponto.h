#ifndef PONTO_H
# define PONTO_H

typedef struct s_ponto
{
	int	x;
	int	y;
}	t_ponto;

void	ft_mostra_ponto(char *nome, t_ponto p);
void	ft_move(t_ponto *p, int dx, int dy);

#endif
