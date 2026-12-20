#include <stdio.h>
#include <string.h>

char	*ft_strrev(char *str);

void	teste(char *original)
{
	char	buf[64];
	char	*ret;

	strcpy(buf, original);
	ret = ft_strrev(buf);
	printf("\"%s\" -> \"%s\" retorno_ok=%d\n", original, buf, ret == buf);
}

int	main(void)
{
	teste("abc");
	teste("abcd");
	teste("a");
	teste("");
	teste("Abc 123");
	return (0);
}
