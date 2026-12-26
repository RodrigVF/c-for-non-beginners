# Answer — challenges/ex00: ft_strncmp

## Solution

```c
int	ft_strncmp(char *s1, char *s2, unsigned int n)
{
	unsigned int	i;

	if (n == 0)
		return (0);
	i = 0;
	while (i < n - 1 && s1[i] != '\0' && s1[i] == s2[i])
		i++;
	return ((unsigned char)s1[i] - (unsigned char)s2[i]);
}
```

File: [`ft_strncmp.c`](ft_strncmp.c)

## Reasoning

1. It's `ft_strcmp` with a limit: the loop also stops when it reaches the last allowed character (`i < n - 1`).
2. Why `n - 1` and not `n`? The loop moves forward **while** the characters are equal. By stopping at `n - 1`, the final comparison (`s1[i] - s2[i]`) still looks at the `n`-th character. With `i < n`, the function would compare one character too many.
3. `n == 0` is handled first: without that, `n - 1` with an unsigned `n` would be `4294967295`, and the function would compare the whole string.

```
ft_strncmp("abc", "abd", 2)
i=0: 'a' == 'a', i < 1 → moves on
i=1: stops (i < n - 1 is false)
compares s1[1] - s2[1] = 'b' - 'b' = 0
```

## Common mistakes

- Forgetting the `n == 0` case (the `unsigned int` "wraps around").
- Using `int` for the counter and comparing it with `unsigned int`: `-Wextra` reports `comparison of integer expressions of different signedness`.
- Comparing one character more or less than `n` (test with `n` equal to the point where the strings differ).

## Edge cases

`n` larger than the strings (stops at the `'\0'`), empty strings, characters above 127 (hence the `unsigned char`).

## How to test

```bash
./run.sh ft_strncmp
```
