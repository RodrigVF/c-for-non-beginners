# Answer — basics/ex03: ft_is_negative

## Solution

```c
#include <unistd.h>

void	ft_is_negative(int n)
{
	if (n < 0)
		write(1, "N", 1);
	else
		write(1, "P", 1);
}
```

File: [`ft_is_negative.c`](ft_is_negative.c)

## Reasoning

1. A string literal (`"N"`) is already an address (lesson 07), so it can go straight into `write`.
2. Zero is not negative: the condition is `n < 0`, and everything else falls into the `else`.

## Common mistakes

- `if (n <= 0)`: prints `N` for zero.
- `write(1, 'N', 1)`: single quotes make a `char` (a number), not an address. It doesn't compile with the flags.
- Using the ternary (`n < 0 ? ... : ...`): forbidden by the style guide.

## Edge cases

- `0` → `P`. `INT_MIN` → `N`. `INT_MAX` → `P`.

## How to test

```bash
./run.sh ft_is_negative
```
