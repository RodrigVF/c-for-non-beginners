# Answer — mock exam 02, level 0: ft_str_is_alpha

## Solution

```c
int	ft_str_is_alpha(char *str)
{
	int	i;

	i = 0;
	while (str[i] != '\0')
	{
		if (!((str[i] >= 'a' && str[i] <= 'z')
				|| (str[i] >= 'A' && str[i] <= 'Z')))
			return (0);
		i++;
	}
	return (1);
}
```

File: [`ft_str_is_alpha.c`](ft_str_is_alpha.c)

## Reasoning

1. Same skeleton as `ft_str_is_numeric`: it looks for **one** invalid character.
2. "Is a letter" = lowercase **or** uppercase. The whole condition is negated with `!( ... )`.
3. The long condition was broken into two lines to respect the 80 columns (the style guide asks for extra indentation on the continuation).

## Common mistakes

- `str[i] < 'A' || str[i] > 'z'`: accepts the 6 symbols that sit **between** `'Z'` (90) and `'a'` (97) in the ASCII table: `[`, `]`, `^`, `_`, the backslash and the backtick. The test's last case (with `@`, `[`, backtick and `{`, the neighbors of the letters) exists to catch this.
- Forgetting the uppercase letters.

## Edge cases

- `""` → 1. `"a b"` → 0 (a space isn't a letter). `"Ola!"` → 0.

## How to test

```bash
./run.sh ft_str_is_alpha
```
