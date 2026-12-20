#ifndef LISTA_H
# define LISTA_H

# include <stddef.h>

typedef struct s_no
{
	int			valor;
	struct s_no	*prox;
}	t_no;

t_no	*ft_novo(int valor);
void	ft_add_inicio(t_no **lista, t_no *novo);
void	ft_mostra(t_no *lista);
void	ft_libera(t_no **lista);

#endif
