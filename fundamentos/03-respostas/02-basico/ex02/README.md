# Answer — basics/ex02: ft_print_numbers

## Solution

```c
#include <unistd.h>

void	ft_print_numbers(void)
{
	char	c;

	c = '0';
	while (c <= '9')
	{
		write(1, &c, 1);
		c++;
	}
}
```

File: [`ft_print_numbers.c`](ft_print_numbers.c)

## Reasoning

Identical to the alphabet, but from `'0'` (48) to `'9'` (57). The point of the exercise is to notice the difference between the **character** `'0'` and the **number** `0`:

```
'0' → 48 → "0" shows on the screen
 0  →  0 → null character, invisible
```

## Common mistakes

- `c = 0; while (c <= 9)`: prints 10 invisible control characters.
- Using `int` for `c` with `write(1, &c, 1)`: it works on *little-endian* machines (like yours) by luck, because the least significant byte comes first. Use `char`, which is the right type.

## How to test

```bash
./run.sh ft_print_numbers
```
