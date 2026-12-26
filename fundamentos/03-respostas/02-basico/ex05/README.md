# Answer — basics/ex05: ft_strlen

## Solution

```c
int	ft_strlen(char *str)
{
	int	i;

	i = 0;
	while (str[i] != '\0')
		i++;
	return (i);
}
```

File: [`ft_strlen.c`](ft_strlen.c)

## Reasoning

```
str:   [ O ][ l ][ a ][\0]
index:   0    1    2    3
                        ↑ the loop stops here: i = 3 = length
```

The index where the `'\0'` sits is exactly the number of characters before it.

## Common mistakes

- Returning `i + 1` ("counting the `\0`"): wrong; `strlen` doesn't count it.
- Starting `i` at 1.
- Forgetting `return (i);` or writing `return i;` (valid C, but the style guide requires parentheses).

## Edge cases

- `""` → `0`.
- `"tem\0coisa"` → `3`: the string "ends" at the first `'\0'`.
- `NULL` → segfault (same as the standard `strlen`).

## How to test

```bash
./run.sh ft_strlen
```
