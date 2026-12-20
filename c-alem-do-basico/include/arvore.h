#ifndef ARVORE_H
# define ARVORE_H

# include <stddef.h>

typedef struct s_arvore
{
	int				valor;
	struct s_arvore	*esq;
	struct s_arvore	*dir;
}	t_arvore;

t_arvore	*ft_arvore_novo(int valor);
void		ft_arvore_insere(t_arvore **raiz, int valor);
int			ft_arvore_contem(t_arvore *raiz, int valor);
int			ft_arvore_conta(t_arvore *raiz);
int			ft_arvore_altura(t_arvore *raiz);
void		ft_arvore_em_ordem(t_arvore *raiz, int *saida, int *pos);
void		ft_arvore_libera(t_arvore **raiz);

#endif
