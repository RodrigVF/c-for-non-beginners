# Answer — programs/ex01: ft_show_args

## Solution

```c
#include <unistd.h>

void	ft_putendl(char *str)
{
	int	i;

	i = 0;
	while (str[i] != '\0')
		i++;
	write(1, str, i);
	write(1, "\n", 1);
}

int	main(int argc, char **argv)
{
	int	i;

	i = 1;
	while (i < argc)
	{
		ft_putendl(argv[i]);
		i++;
	}
	return (0);
}
```

File: [`ft_show_args.c`](ft_show_args.c)

## Reasoning

1. `argv[0]` is the program's name, so the loop starts at `1`.
2. It goes up to `argc - 1` (`i < argc`). You could also stop when `argv[i]` is `NULL`, because `argv[argc]` is always `NULL`.
3. `ft_putendl` writes the string and the line break. Splitting it out keeps `main` short, and you can reuse it in the next exercises.

## Common mistakes

- Starting at `0` and also printing the program's name.
- Using `while (i <= argc)`: reads `argv[argc]`, which is `NULL`, and causes a *segmentation fault*.
- Forgetting the `\n` after each argument.

## Edge cases

- No arguments: the loop doesn't run and nothing is printed.
- Empty argument (`""`): prints an empty line.
- Argument with spaces (`"Abc 123"`): arrives as **one** argument and is printed on one line.

## How to test

```bash
./run.sh ft_show_args
```
