# Answer — strings/ex03: ft_str_is_numeric

## Solution

```c
int	ft_str_is_numeric(char *str)
{
	int	i;

	i = 0;
	while (str[i] != '\0')
	{
		if (str[i] < '0' || str[i] > '9')
			return (0);
		i++;
	}
	return (1);
}
```

File: [`ft_str_is_numeric.c`](ft_str_is_numeric.c)

## Reasoning

1. "All are digits" = "none is a non-digit". Finding **one** outside the range is enough to return `0`.
2. If the loop reaches the `'\0'` without finding any, it returns `1`.
3. The empty string has no non-digits, so it returns `1` (that's what the exercise asks, and it's the logic of "for all").

## Common mistakes

- Returning `1` inside the loop at the first valid digit (`"1a"` would give `1`).
- `str[i] < 0 || str[i] > 9` (no quotes): compares with the **numbers** 0 and 9, not the characters.
- Using `&&` in the condition: `str[i] < '0' && str[i] > '9'` is never true.

## Edge cases

- `""` → 1. `"-1"` → 0 (the sign isn't a digit). `" 1"` → 0. `"/:"` → 0 (the neighbors of `'0'` and `'9'` in the ASCII table).

## How to test

```bash
./run.sh ft_str_is_numeric
```
