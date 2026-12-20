#ifndef LISTA_H
# define LISTA_H

# include <stddef.h>

typedef struct s_no
{
	int			valor;
	struct s_no	*prox;
}	t_no;

t_no	*ft_lista_novo(int valor);
void	ft_lista_add_inicio(t_no **lista, t_no *novo);
int		ft_lista_tamanho(t_no *lista);
void	ft_lista_add_fim(t_no **lista, t_no *novo);
void	ft_lista_libera(t_no **lista);
void	ft_lista_inverte(t_no **lista);
void	ft_lista_remove_valor(t_no **lista, int valor);

#endif
