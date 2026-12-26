# Answer — mock exam 03, level 2: ft_atoi

## Solution

```c
int	ft_atoi(char *str)
{
	int		i;
	int		sinal;
	long	resultado;

	i = 0;
	while (str[i] == ' ' || (str[i] >= '\t' && str[i] <= '\r'))
		i++;
	sinal = 1;
	while (str[i] == '+' || str[i] == '-')
	{
		if (str[i] == '-')
			sinal = -sinal;
		i++;
	}
	resultado = 0;
	while (str[i] >= '0' && str[i] <= '9')
	{
		resultado = resultado * 10 + (str[i] - '0');
		i++;
	}
	return ((int)(resultado * sinal));
}
```

File: [`ft_atoi.c`](ft_atoi.c)

## Reasoning

There are three loops, one for each rule in the exercise, **in order**:

1. **Spaces:** `' '` and the characters from `'\t'` (9) to `'\r'` (13), which are consecutive in the ASCII table: `\t \n \v \f \r`.
2. **Signs:** each `-` flips the sign (`sinal = -sinal`). An odd number of `-` → negative.
3. **Digits:** the classic construction `result = result * 10 + digit`:

```
"427"
result = 0
'4': 0 * 10 + 4 = 4
'2': 4 * 10 + 2 = 42
'7': 42 * 10 + 7 = 427
```

**Why `long`?** For `"-2147483648"`, the value without its sign (`2147483648`) doesn't fit in an `int`. It fits in a `long` (8 bytes); multiplied by the sign, it becomes `-2147483648`, which fits in the returned `int`.

## Common mistakes

- Accepting spaces **after** the signs (`"- 3"` must give `0`).
- Accepting signs after the spaces... and then spaces again. The order is fixed: spaces → signs → digits.
- Forgetting `'\v'` and `'\f'` in the list of spaces.
- `str[i] - 48` works, but `str[i] - '0'` is clearer.
- Accumulating in an `int`: `INT_MIN` overflows on the last digit.

## Edge cases

`""` → 0, `"abc"` → 0, `"0042"` → 42, `" 1 2"` → 1, `"--+-5"` → -5, `"2147483647"`, `"-2147483648"`.

## How to test

```bash
./run.sh ft_atoi
```
