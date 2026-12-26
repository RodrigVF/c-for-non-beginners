# Answer — challenges/ex01: ft_putnbr_base

## Solution

```c
#include <unistd.h>

int	ft_base_valida(char *base)
{
	int	i;
	int	j;

	i = 0;
	while (base[i] != '\0')
	{
		if (base[i] == '+' || base[i] == '-')
			return (0);
		j = i + 1;
		while (base[j] != '\0')
		{
			if (base[i] == base[j])
				return (0);
			j++;
		}
		i++;
	}
	if (i < 2)
		return (0);
	return (i);
}

void	ft_escreve_base(long n, char *base, int tamanho)
{
	if (n >= tamanho)
		ft_escreve_base(n / tamanho, base, tamanho);
	write(1, &base[n % tamanho], 1);
}

void	ft_putnbr_base(int nbr, char *base)
{
	int		tamanho;
	long	n;

	tamanho = ft_base_valida(base);
	if (tamanho == 0)
		return ;
	n = nbr;
	if (n < 0)
	{
		write(1, "-", 1);
		n = -n;
	}
	ft_escreve_base(n, base, tamanho);
}
```

File: [`ft_putnbr_base.c`](ft_putnbr_base.c)

## Reasoning

**1. Validating the base** (`ft_base_valida`): it goes through the string. For each character, it rejects `+` and `-` and looks for repeats in the rest of the string. At the end, the index `i` is the length. Less than 2 is invalid. The function returns the length, or `0` if the base is no good: a single value answers both questions.

**2. Writing** (`ft_escreve_base`): the same reasoning as `ft_putnbr`, with `10` replaced by the length of the base:

```
255 in base "0123456789ABCDEF" (length 16)
ft_escreve_base(255)
 ├─ ft_escreve_base(255 / 16 = 15)
 │    └─ writes base[15 % 16] = 'F'
 └─ writes base[255 % 16 = 15] = 'F'
→ "FF"
```

The digit doesn't become a character with `+ '0'`: it is an **index** into the base string (`base[n % length]`). That's why any set of symbols works.

**3. Negatives and `INT_MIN`**: the number is copied to a `long` before its sign is flipped. That way `-(-2147483648)` fits.

## Common mistakes

- Printing something (or the `-` sign) before validating the base.
- A base with only one character: dividing by 1 never reaches zero and the recursion doesn't end.
- Forgetting to reject `+` and `-` (they would make the sign ambiguous).
- Flipping the sign in the `int` itself: overflows with `INT_MIN`.

## Edge cases

`0` (prints the base's first symbol), `INT_MIN` and `INT_MAX` in several bases, invalid bases (`""`, `"0"`, `"0+1"`, `"01-"`, `"0120"`).

## How to test

```bash
./run.sh ft_putnbr_base
```
