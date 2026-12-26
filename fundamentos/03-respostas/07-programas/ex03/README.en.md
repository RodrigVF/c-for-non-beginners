# Answer — programs/ex03: ft_sort_args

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

int	ft_strcmp(char *s1, char *s2)
{
	int	i;

	i = 0;
	while (s1[i] != '\0' && s1[i] == s2[i])
		i++;
	return ((unsigned char)s1[i] - (unsigned char)s2[i]);
}

void	ft_sort(char **tab, int size)
{
	int		i;
	int		trocou;
	char	*tmp;

	trocou = 1;
	while (trocou)
	{
		trocou = 0;
		i = 0;
		while (i < size - 1)
		{
			if (ft_strcmp(tab[i], tab[i + 1]) > 0)
			{
				tmp = tab[i];
				tab[i] = tab[i + 1];
				tab[i + 1] = tmp;
				trocou = 1;
			}
			i++;
		}
	}
}

int	main(int argc, char **argv)
{
	int	i;

	ft_sort(argv + 1, argc - 1);
	i = 1;
	while (i < argc)
	{
		ft_putendl(argv[i]);
		i++;
	}
	return (0);
}
```

File: [`ft_sort_args.c`](ft_sort_args.c)

## Reasoning

There are three steps, and each became a function (so each one stays within 25 lines):

1. **Comparing** (`ft_strcmp`): same as in the strings exercise, comparing as `unsigned char`.
2. **Sorting** (`ft_sort`): *bubble sort*. It goes through the list swapping neighbors that are out of order, and repeats as long as the last pass made a swap.
3. **Printing** (`ft_putendl`): one argument per line.

The trick is in `ft_sort(argv + 1, argc - 1)`: `argv + 1` is the address of the second element, so the function receives a list that already starts at the first real argument and doesn't touch the program's name.

The swaps only change the **pointers**, never the strings:

```
before: [ "b" ][ "a" ][ "C" ]
swap:   [ "a" ][ "b" ][ "C" ]   ← "b" > "a"
swap:   [ "a" ][ "C" ][ "b" ]   ← "b" > "C"
swap:   [ "C" ][ "a" ][ "b" ]   ← "a" > "C" (next pass)
```

## Common mistakes

- Sorting the whole `argv` (from `0`): the program's name joins the sort and may show up in the middle of the output.
- Swapping the **characters** of the strings instead of the pointers: much more work, and strings of different lengths get corrupted.
- Thinking that `"C"` comes after `"a"`: in the ASCII table, all uppercase letters come before the lowercase ones.
- Going over 5 functions per file or 25 lines per function.

## Edge cases

- No arguments: `ft_sort` receives size `0`, the inner loop doesn't run and nothing is printed.
- Repeated arguments appear repeated.
- An empty argument (`""`) is the "smallest" of all and comes out first.

## Going further

*Bubble sort* is slow for large lists, but for command-line arguments it's more than enough, and it's easy to write without mistakes, even in a hurry.

## How to test

```bash
./run.sh ft_sort_args
```
