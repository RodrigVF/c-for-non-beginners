# Answer — mock exam 04, level 0: ft_last_arg

## Solution

```c
#include <unistd.h>

int	main(int argc, char **argv)
{
	int	i;

	if (argc > 1)
	{
		i = 0;
		while (argv[argc - 1][i] != '\0')
			i++;
		write(1, argv[argc - 1], i);
	}
	write(1, "\n", 1);
	return (0);
}
```

File: [`ft_last_arg.c`](ft_last_arg.c)

## Reasoning

1. The last argument is in `argv[argc - 1]`.
2. There is only an argument if `argc > 1`. With no arguments, `argv[argc - 1]` would be `argv[0]`, the program's name, which must **not** be printed.
3. The `\n` is printed in every case, so it stays outside the `if`.

## Common mistakes

- Forgetting the `if (argc > 1)` and printing the program's name when there are no arguments.
- Putting the `\n` inside the `if`: with no arguments, the output is empty instead of an empty line.

## Edge cases

- Empty last argument (`./ft_last_arg x ""`): prints only the `\n`.
- A single argument: it is itself the last one.

## How to test

```bash
./run.sh ft_last_arg
```
