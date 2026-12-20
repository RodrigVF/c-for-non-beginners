#ifndef ARVORE_H
# define ARVORE_H

# include <stddef.h>

typedef struct s_arvore
{
	int				valor;
	struct s_arvore	*esq;
	struct s_arvore	*dir;
}	t_arvore;

void	ft_insere(t_arvore **raiz, int valor);
void	ft_mostra_em_ordem(t_arvore *raiz);
int		ft_contem(t_arvore *raiz, int valor);
void	ft_libera(t_arvore **raiz);

#endif
