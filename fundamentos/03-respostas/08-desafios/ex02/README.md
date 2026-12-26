# Answer — challenges/ex02: ft_split

## Solution

```c
#include <stdlib.h>

int	ft_eh_sep(char c, char *charset)
{
	while (*charset != '\0')
	{
		if (c == *charset)
			return (1);
		charset++;
	}
	return (0);
}

int	ft_conta_palavras(char *str, char *charset)
{
	int	total;

	total = 0;
	while (*str != '\0')
	{
		while (*str != '\0' && ft_eh_sep(*str, charset))
			str++;
		if (*str != '\0')
			total++;
		while (*str != '\0' && !ft_eh_sep(*str, charset))
			str++;
	}
	return (total);
}

char	*ft_copia_palavra(char *str, char *charset)
{
	char	*palavra;
	int		len;
	int		i;

	len = 0;
	while (str[len] != '\0' && !ft_eh_sep(str[len], charset))
		len++;
	palavra = malloc(sizeof(char) * (len + 1));
	if (palavra == NULL)
		return (NULL);
	i = 0;
	while (i < len)
	{
		palavra[i] = str[i];
		i++;
	}
	palavra[i] = '\0';
	return (palavra);
}

char	**ft_libera(char **tab, int ate)
{
	while (ate > 0)
	{
		ate--;
		free(tab[ate]);
	}
	free(tab);
	return (NULL);
}

char	**ft_split(char *str, char *charset)
{
	char	**tab;
	int		i;

	tab = malloc(sizeof(char *) * (ft_conta_palavras(str, charset) + 1));
	if (tab == NULL)
		return (NULL);
	i = 0;
	while (*str != '\0')
	{
		if (!ft_eh_sep(*str, charset))
		{
			tab[i] = ft_copia_palavra(str, charset);
			if (tab[i] == NULL)
				return (ft_libera(tab, i));
			i++;
			while (*str != '\0' && !ft_eh_sep(*str, charset))
				str++;
		}
		else
			str++;
	}
	tab[i] = NULL;
	return (tab);
}
```

File: [`ft_split.c`](ft_split.c)

## Reasoning

The exercise has five small tasks, one per function (the style guide's maximum):

| Function | Does |
|---|---|
| `ft_eh_sep` | says whether a character is in `charset` |
| `ft_conta_palavras` | counts the words, to know the array's size |
| `ft_copia_palavra` | allocates and copies a word (like `ft_strdup`, but stopping at the separator) |
| `ft_libera` | if a `malloc` fails halfway, frees everything already allocated |
| `ft_split` | puts it all together |

In memory, the result of `ft_split("Ola Memoria", " ")` looks like this:

```
tab ──> [ ptr ][ ptr ][ NULL ]        ← 1 malloc: (2 words + 1) pointers
          │      │
          │      └──> "Memoria\0"     ← 1 malloc per word
          └─────────> "Ola\0"
```

That's why the caller calls `free` on each word **and** on the array: 3 blocks, so 3 `free`s.

The main loop walks through the string. If the character isn't a separator, a word has started: copy it, advance `i` and skip to the end of the word. If it is a separator, just move on. This way, repeated separators, and separators at the start or end, never produce empty words.

## Common mistakes

- Allocating the array without the `+ 1` for the final `NULL`: `valgrind` reports an *invalid write*.
- `sizeof(char)` instead of `sizeof(char *)` for the array: allocates 8 times less memory than needed.
- Producing empty words with consecutive separators (`"a,,b"`).
- Not freeing the words already allocated when a `malloc` fails halfway (a leak on the error path).
- Going over 25 lines in `ft_split`: split out the counting and the copying.

## Edge cases

Empty string or only separators (returns `{NULL}`), empty `charset` (the whole string is one word), separators at the start and at the end.

## Checking for leaks

`run.sh` runs `valgrind` by itself. By hand:

```bash
cc -Wall -Wextra -Werror -g minha-versao/08-desafios/ex02/ft_split.c testes/ft_split/main.c -o t
valgrind --leak-check=full ./t
```

Look for `All heap blocks were freed -- no leaks are possible`.

## How to test

```bash
./run.sh ft_split
```
