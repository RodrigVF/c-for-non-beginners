# Answer — recursion/ex01: ft_power

## Solution

```c
int	ft_power(int nb, int power)
{
	if (power < 0)
		return (0);
	if (power == 0)
		return (1);
	return (nb * ft_power(nb, power - 1));
}
```

File: [`ft_power.c`](ft_power.c)

## Reasoning

1. `power < 0` → `0` (the exercise defines it that way, since the result wouldn't be an integer).
2. `power == 0` → `1`. This base case also covers `0^0 = 1`, with no extra `if`.
3. General case: `nb^p = nb × nb^(p-1)`.

## Common mistakes

- Testing `nb == 0` first and returning `0`: gets `0^0` wrong.
- Forgetting `power < 0`: infinite recursion (`-1`, `-2`, ...) and a segfault.

## Edge cases

- `(-2, 3)` → `-8` (the sign comes out naturally from the multiplication).
- `(0, 3)` → `0`. `(0, 0)` → `1`.

## Going further

You can do it in fewer calls with "fast exponentiation": `nb^p = (nb^(p/2))^2`. It isn't required here.

## How to test

```bash
./run.sh ft_power
```
