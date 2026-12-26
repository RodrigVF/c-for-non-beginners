# Answer — recursion/ex00: ft_factorial

## Solution

```c
int	ft_factorial(int nb)
{
	if (nb < 0)
		return (0);
	if (nb <= 1)
		return (1);
	return (nb * ft_factorial(nb - 1));
}
```

File: [`ft_factorial.c`](ft_factorial.c)

## Reasoning

1. Base cases first: negative → `0`; `0` and `1` → `1`.
2. General case: `n! = n × (n-1)!`.

```
ft_factorial(4)
= 4 * ft_factorial(3)
= 4 * 3 * ft_factorial(2)
= 4 * 3 * 2 * ft_factorial(1)
= 4 * 3 * 2 * 1 = 24
```

## Common mistakes

- Without the negative test: `ft_factorial(-5)` calls `-6`, `-7`... until the stack overflows (segfault).
- Base case only at `nb == 1`: `ft_factorial(0)` goes down into the negatives.
- Using `while` when the exercise asks for recursion.

## Edge cases

- `13!` doesn't fit in an `int` (it goes past `INT_MAX`). The exercise says you don't need to handle it; the test goes up to `12!` = `479001600`.

## How to test

```bash
./run.sh ft_factorial
```
