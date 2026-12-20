#include <stdio.h>
#include "arvore.h"

int	main(void)
{
	t_arvore	*raiz;

	raiz = NULL;
	ft_insere(&raiz, 50);
	ft_insere(&raiz, 30);
	ft_insere(&raiz, 70);
	ft_insere(&raiz, 20);
	ft_insere(&raiz, 40);
	ft_insere(&raiz, 60);
	ft_insere(&raiz, 80);
	printf("em ordem: ");
	ft_mostra_em_ordem(raiz);
	printf("\nraiz: %d, esquerda: %d, direita: %d\n", raiz->valor,
		raiz->esq->valor, raiz->dir->valor);
	printf("tem 40? %d  tem 45? %d\n", ft_contem(raiz, 40),
		ft_contem(raiz, 45));
	ft_libera(&raiz);
	if (raiz == NULL)
		printf("depois de liberar: raiz == NULL\n");
	return (0);
}
