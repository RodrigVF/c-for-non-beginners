#include <stdio.h>
#include <string.h>

char	*ft_strcat(char *dest, char *src);

void	teste(char *inicio, char *src)
{
	char	buf[64];
	char	*ret;

	strcpy(buf, inicio);
	ret = ft_strcat(buf, src);
	printf("\"%s\" + \"%s\" = \"%s\" retorno_ok=%d\n",
		inicio, src, buf, ret == buf);
}

int	main(void)
{
	teste("Ola, ", "Memoria");
	teste("", "abc");
	teste("abc", "");
	teste("", "");
	return (0);
}
