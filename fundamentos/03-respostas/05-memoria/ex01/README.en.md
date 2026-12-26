# Answer — memory/ex01: ft_range

## Solution

```c
#include <stdlib.h>

int	*ft_range(int min, int max)
{
	int	*tab;
	int	i;

	if (min >= max)
		return (NULL);
	tab = malloc(sizeof(int) * ((long)max - min));
	if (tab == NULL)
		return (NULL);
	i = 0;
	while (min < max)
	{
		tab[i] = min;
		min++;
		i++;
	}
	return (tab);
}
```

File: [`ft_range.c`](ft_range.c)

## Reasoning

1. Invalid case first: `min >= max` → `NULL` (before allocating, so nothing leaks).
2. Number of elements: `max - min`. Bytes: `sizeof(int) * count`.
3. **Why `(long)max - min`?** With `min = -2147483648` and `max = 2147483647`, computing `max - min` in `int` overflows. Converting one side to `long` first makes the whole calculation happen in `long`.
4. It fills the array by advancing `min` itself up to `max`, with `i` as the array index. That way there's no `min + i` calculation that could overflow.

## Common mistakes

- `malloc(max - min)`: allocates **bytes**, not ints. 4 times less than needed: `valgrind` shows `Invalid write of size 4`.
- Including `max` (`while (min <= max)`): writes one element past the block.
- Allocating before testing `min >= max`.

## Edge cases

- `(5, 5)` and `(5, 0)` → `NULL`.
- `(5, 6)` → `{5}`.
- Values near `INT_MIN` → the test covers `(-2147483648, -2147483645)`.

## Checking for leaks

```bash
./run.sh ft_range
```

or, by hand:

```bash
cc -Wall -Wextra -Werror -g minha-versao/05-memoria/ex01/ft_range.c testes/ft_range/main.c -o t
valgrind --leak-check=full ./t
```
