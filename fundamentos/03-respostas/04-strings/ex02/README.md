# Answer — strings/ex02: ft_strrev

## Solution

```c
char	*ft_strrev(char *str)
{
	int		i;
	int		j;
	char	tmp;

	j = 0;
	while (str[j] != '\0')
		j++;
	j--;
	i = 0;
	while (i < j)
	{
		tmp = str[i];
		str[i] = str[j];
		str[j] = tmp;
		i++;
		j--;
	}
	return (str);
}
```

File: [`ft_strrev.c`](ft_strrev.c)

## Reasoning

1. It finds the length and puts `j` on the **last character** (`length - 1`), not on the `'\0'`.
2. Two indexes move toward each other, swapping the characters:

```
 i           j
[M][e][m][o][r][i][a]
 a ↔ M  →  i++, j--
    i     j
[a][e][m][o][r][i][M]
...until i >= j
```

3. It stops at `i < j`: with an odd length, the middle one stays in place; with an even length, the indexes cross.

## Common mistakes

- `j` on the `'\0'`: the `'\0'` moves to the start and the string becomes empty.
- Going to the end (`i < length`) instead of to the middle: everything is swapped twice and the string goes back to the original.
- Testing with a literal (`ft_strrev("abc")`): segfault, literals can't be changed. Use `char buf[...]`.
- Declaring `int i, j;` on one line: style guide.

## Edge cases

- `""`: `j` becomes `-1`, `0 < -1` is false, nothing happens. Correct.
- One character: `i = 0`, `j = 0`, nothing to swap.

## How to test

```bash
./run.sh ft_strrev
```
