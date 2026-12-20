#include <stdio.h>
#include <stdlib.h>

char	*ft_strdup(char *src);

void	teste(char *src)
{
	char	*dup;

	dup = ft_strdup(src);
	if (dup == NULL)
	{
		printf("retornou NULL\n");
		return ;
	}
	printf("\"%s\" copia_nova=%d\n", dup, dup != src);
	free(dup);
}

int	main(void)
{
	teste("Ola");
	teste("");
	teste("Programando em C");
	return (0);
}
