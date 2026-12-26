# Answer — basics/ex01: ft_print_alphabet

## Solution

```c
#include <unistd.h>

void	ft_print_alphabet(void)
{
	char	c;

	c = 'a';
	while (c <= 'z')
	{
		write(1, &c, 1);
		c++;
	}
}
```

File: [`ft_print_alphabet.c`](ft_print_alphabet.c)

## Reasoning

1. Lowercase letters have consecutive codes: `'a'` = 97, ..., `'z'` = 122 (see `man ascii`).
2. So a `char` that starts at `'a'` and is incremented until it passes `'z'` goes through the alphabet.
3. `for` is forbidden by the style guide: initialization before, condition in the `while`, `c++` at the end of the body.

## Common mistakes

- `while (c < 'z')`: misses the `z`.
- Printing `'\n'` at the end: the exercise doesn't ask for it. The checker compares the exact output.
- Initializing in the declaration (`char c = 'a';`): a style error.

## Variation

It could be done with `write(1, "abcdefghijklmnopqrstuvwxyz", 26);`. It works, but it misses the point of the exercise (practicing loops and `char` as a number).

## How to test

```bash
./run.sh ft_print_alphabet
```
