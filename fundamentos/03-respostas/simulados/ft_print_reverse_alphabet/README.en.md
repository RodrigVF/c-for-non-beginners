# Answer — mock exam 01, level 0: ft_print_reverse_alphabet

## Solution

```c
#include <unistd.h>

void	ft_print_reverse_alphabet(void)
{
	char	c;

	c = 'z';
	while (c >= 'a')
	{
		write(1, &c, 1);
		c--;
	}
}
```

File: [`ft_print_reverse_alphabet.c`](ft_print_reverse_alphabet.c)

## Reasoning

The mirror image of `ft_print_alphabet`: it starts at `'z'`, decrements (`c--`) and stops after `'a'`.

## Common mistakes

- `while (c > 'a')`: misses the `a`.
- Starting at `'a'` and adding: prints in the wrong order.

## How to test

```bash
./run.sh ft_print_reverse_alphabet
```
