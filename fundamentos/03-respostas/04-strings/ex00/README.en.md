# Answer — strings/ex00: ft_strcpy

## Solution

```c
char	*ft_strcpy(char *dest, char *src)
{
	int	i;

	i = 0;
	while (src[i] != '\0')
	{
		dest[i] = src[i];
		i++;
	}
	dest[i] = '\0';
	return (dest);
}
```

File: [`ft_strcpy.c`](ft_strcpy.c)

## Reasoning

1. It copies character by character while `src[i]` isn't `'\0'`.
2. The loop stops **without copying** the `'\0'`. That's why there's a `dest[i] = '\0';` line afterwards.
3. It returns `dest` (that's what the standard `strcpy` does; it lets you chain calls: `ft_putstr(ft_strcpy(buf, "oi"))`).

## Common mistakes

- **Forgetting the final `'\0'`.** The most classic mistake. This repository's test fills the buffer with `X` beforehand so the error shows: without the `'\0'`, the output becomes `OlaXXXXXXXX...`.
- Returning `src`, or returning nothing.
- Testing with a literal as the destination (`ft_strcpy("abc", "x")`): segfault, because literals are read-only.

## Edge cases

- Empty `src`: the loop doesn't run and `dest[0] = '\0'`. Correct.
- `dest` smaller than `src`: buffer overflow. The function has no way to know the size of `dest` (that's why `strlcpy` exists, which you may come across later).
- `NULL`: segfault (same as the standard one).

## How to test

```bash
./run.sh ft_strcpy
```
