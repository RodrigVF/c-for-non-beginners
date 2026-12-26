# Answer — programs/ex02: ft_rev_args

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

	i = argc - 1;
	while (i > 0)
	{
		ft_putendl(argv[i]);
		i--;
	}
	return (0);
}
```

File: [`ft_rev_args.c`](ft_rev_args.c)

## Reasoning

The same as `ft_show_args`, with the loop reversed:

```
argv:  [0: ./ft_rev_args] [1: "1"] [2: "2"] [3: "3"]
                                              ↑ starts here (argc - 1)
                           ↑ last one printed (i > 0)
```

The condition `i > 0` stops before index `0`, which is the program's name.

## Common mistakes

- `while (i >= 0)`: prints the program's name at the end (the test shows exactly that).
- Starting at `argc`: reads `argv[argc]`, which is `NULL`, and crashes.

## Edge cases

- No arguments: `i` starts at `0`, the condition is false and nothing is printed.

## How to test

```bash
./run.sh ft_rev_args
```
