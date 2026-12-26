# Answer — programs/ex00: ft_show_name

## Solution

```c
#include <unistd.h>

int	main(int argc, char **argv)
{
	int	i;

	(void)argc;
	i = 0;
	while (argv[0][i] != '\0')
		i++;
	write(1, argv[0], i);
	write(1, "\n", 1);
	return (0);
}
```

File: [`ft_show_name.c`](ft_show_name.c)

## Reasoning

1. The program's name, just as it was typed, is in `argv[0]`.
2. It measures the string with a loop up to the `'\0'` and writes everything with a single `write`. Then the `\n`.
3. `argc` isn't used. Without `(void)argc;`, `-Wextra` reports `unused parameter 'argc'` and `-Werror` turns that into an error.

## Common mistakes

- Forgetting `(void)argc;`, so the code doesn't compile with the flags.
- Printing `argv[1]` (the first argument) instead of `argv[0]`.
- Expecting only the "clean" name (`ft_show_name`): `argv[0]` is exactly what was typed, so it comes with the `./`.

## Edge cases

- With arguments: they are ignored, and the output is still the name.
- Called through another path (`../ex00/ft_show_name`): the output changes too, because it's whatever is in `argv[0]`.

## How to test

```bash
./run.sh ft_show_name
```
