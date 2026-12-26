# Answer — memory/ex02: ft_strjoin

## Solution

```c
#include <stdlib.h>

int	ft_strlen(char *str)
{
	int	i;

	i = 0;
	while (str[i] != '\0')
		i++;
	return (i);
}

int	ft_total_len(int size, char **strs, char *sep)
{
	int	total;
	int	i;

	if (size <= 0)
		return (0);
	total = 0;
	i = 0;
	while (i < size)
	{
		total += ft_strlen(strs[i]);
		i++;
	}
	total += ft_strlen(sep) * (size - 1);
	return (total);
}

char	*ft_append(char *dest, char *src)
{
	while (*src != '\0')
	{
		*dest = *src;
		dest++;
		src++;
	}
	return (dest);
}

char	*ft_strjoin(int size, char **strs, char *sep)
{
	char	*res;
	char	*fim;
	int		i;

	res = malloc(sizeof(char) * (ft_total_len(size, strs, sep) + 1));
	if (res == NULL)
		return (NULL);
	fim = res;
	i = 0;
	while (i < size)
	{
		fim = ft_append(fim, strs[i]);
		if (i < size - 1)
			fim = ft_append(fim, sep);
		i++;
	}
	*fim = '\0';
	return (res);
}
```

File: [`ft_strjoin.c`](ft_strjoin.c)

## Reasoning

The problem has two phases, and each becomes a function (to fit in 25 lines):

**Phase 1 — how much to allocate** (`ft_total_len`):

```
sum of the lengths of strs[0..size-1]
+ length of sep × (size - 1)         ← separators only BETWEEN the strings
+ 1                                  ← the '\0' (added in the malloc call)
```

For `size <= 0`, it returns `0`; `malloc` allocates 1 byte and the function returns `""`, which can be passed to `free`.

**Phase 2 — copying** (`ft_append`):

`ft_append` copies a string to `dest` and **returns a pointer to where it stopped**. That way, each copy continues where the previous one ended, without recomputing lengths:

```
res
 ↓
[O][l][a][,][ ][M][e][m][o][r][i][a][\0]
          ↑ fim after "Ola"
                ↑ fim after ", "
                                     ↑ fim at the end → *fim = '\0'
```

(`fim` = "end".) The `if (i < size - 1)` avoids the separator after the last string.

## Common mistakes

- Forgetting the `+ 1` for the `'\0'`.
- Counting `size` separators instead of `size - 1`.
- `size == 0` returning `NULL` or a literal `""`: the exercise asks for an **allocated** string (the caller will `free` it; calling `free` on a literal crashes the program).
- Using `ft_strcat` in a loop: it works, but each call walks `res` from the start (it gets slow with many strings). And it requires `res[0] = '\0'` first.
- Going over 5 functions or 25 lines in the file.

## Edge cases

- `size = 1` → only the first string, no separator.
- `sep = ""` → strings glued together.
- Empty strings among them (`{"Ola", "Memoria", ""}` with `"+"`) → `"Ola+Memoria+"`.

## Checking for leaks

```bash
./run.sh ft_strjoin
```

By hand:

```bash
cc -Wall -Wextra -Werror -g minha-versao/05-memoria/ex02/ft_strjoin.c testes/ft_strjoin/main.c -o t
valgrind --leak-check=full ./t
```
