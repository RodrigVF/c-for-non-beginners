# Answer — basics/ex04: ft_putstr

## Solution

```c
#include <unistd.h>

void	ft_putstr(char *str)
{
	int	i;

	i = 0;
	while (str[i] != '\0')
	{
		write(1, &str[i], 1);
		i++;
	}
}
```

File: [`ft_putstr.c`](ft_putstr.c)

## Reasoning

1. The string ends at `'\0'`; that's the only way to know where it ends.
2. `&str[i]` is the address of the i-th character (the same as `str + i`).
3. It writes 1 byte at a time until it finds the `'\0'` (which is **not** written).

## Variation with a single `write`

More efficient (one syscall instead of N):

```c
void	ft_putstr(char *str)
{
	int	len;

	len = 0;
	while (str[len] != '\0')
		len++;
	write(1, str, len);
}
```

## Common mistakes

- Forgetting the `i++`: an infinite loop printing the first letter.
- The condition `str[i] != '0'` (the character zero) instead of `'\0'`: it stops at the first digit `0` and runs past the end in strings without one.

## Edge cases

- Empty string (`""`): the loop doesn't run, nothing is printed. Correct.
- `NULL`: segfault. The exercise doesn't ask you to handle it; the standard `puts` would crash too. If you want protection, put `if (str == NULL) return ;` at the start.

## How to test

```bash
./run.sh ft_putstr
```
