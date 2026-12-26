# Answer — basics/ex06: ft_putnbr

## Solution

```c
#include <unistd.h>

void	ft_putchar(char c)
{
	write(1, &c, 1);
}

void	ft_putnbr(int nb)
{
	if (nb == -2147483648)
	{
		write(1, "-2147483648", 11);
		return ;
	}
	if (nb < 0)
	{
		ft_putchar('-');
		nb = -nb;
	}
	if (nb >= 10)
		ft_putnbr(nb / 10);
	ft_putchar(nb % 10 + '0');
}
```

File: [`ft_putnbr.c`](ft_putnbr.c)

## Reasoning

**1. Splitting digits.** `% 10` gives the last digit, `/ 10` removes the last digit (lesson 04).

**2. Order.** Taking `% 10` first, the digits come out backwards (`3`, `2`, `1`). Recursion solves it: it prints the "rest on the left" (`nb / 10`) **before** the last digit.

```
ft_putnbr(123)
 ├─ ft_putnbr(12)
 │   ├─ ft_putnbr(1)
 │   │    └─ writes '1'
 │   └─ writes '2'
 └─ writes '3'
```

**3. Digit to character.** `nb % 10 + '0'`: `3 + 48 = 51 = '3'`.

**4. Negatives.** It writes `-` and works with `-nb`.

**5. INT_MIN.** `-(-2147483648)` = `2147483648`, which **doesn't fit** in an `int` (maximum `2147483647`). It's overflow and undefined behavior. That's why this case is handled first, by writing the ready-made string.

## Alternative without a special case: using `long`

```c
void	ft_putnbr(int nb)
{
	long	n;

	n = nb;
	if (n < 0)
	{
		ft_putchar('-');
		n = -n;
	}
	if (n >= 10)
		ft_putnbr(n / 10);
	ft_putchar(n % 10 + '0');
}
```

Careful: here `ft_putnbr(n / 10)` receives a `long` and converts it to `int`. It works because `n / 10` always fits in an `int`. The version in [`01-exemplos/util/ft_util.c`](../../../01-exemplos/util/ft_util.c) uses this idea.

## Common mistakes

- Not handling `INT_MIN`: prints garbage like `-(` (the test shows exactly that).
- Printing `nb % 10` without adding `'0'`: a control character comes out.
- `if (nb > 10)` instead of `>= 10`: `ft_putnbr(10)` prints only `0`.
- Using `printf` or `itoa`: forbidden.

## Edge cases tested

`0`, `7`, `-7`, `10`, `42`, `-42`, `100000`, `INT_MAX`, `INT_MIN`, `INT_MIN + 1`.

## How to test

```bash
./run.sh ft_putnbr
```
