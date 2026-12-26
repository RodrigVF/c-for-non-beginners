# Answer — strings/ex04: ft_strcat

## Solution

```c
char	*ft_strcat(char *dest, char *src)
{
	int	i;
	int	j;

	i = 0;
	while (dest[i] != '\0')
		i++;
	j = 0;
	while (src[j] != '\0')
	{
		dest[i + j] = src[j];
		j++;
	}
	dest[i + j] = '\0';
	return (dest);
}
```

File: [`ft_strcat.c`](ft_strcat.c)

## Reasoning

1. `i` walks to the `'\0'` of `dest`: that's where `src` must begin.
2. It copies `src` starting at `dest[i]`, using `j` for `src` and `i + j` for `dest`.
3. It finishes with `'\0'` and returns `dest`.

```
dest: [O][l][a][,][ ][\0][ ][ ]...
                     ↑ i = 5
dest: [O][l][a][,][ ][M][e][m][o][r][i][a][\0]
```

## Common mistakes

- Forgetting the final `'\0'`.
- Starting to copy at `i + 1` (it skips the `'\0'` and leaves it in the middle, so the string "ends" early).
- Using only `i` and writing `dest[i] = src[i]`: copies to the wrong position.

## Edge cases

- Empty `src`: `dest` doesn't change. Empty `dest`: becomes a copy of `src`.
- `dest` without enough room: buffer overflow. The function has no way to know (`strlcat` exists for that).

## How to test

```bash
./run.sh ft_strcat
```
