# Answer — pointers/ex00: ft_swap

## Solution

```c
void	ft_swap(int *a, int *b)
{
	int	tmp;

	tmp = *a;
	*a = *b;
	*b = tmp;
}
```

File: [`ft_swap.c`](ft_swap.c)

## Reasoning

1. C passes everything by value. To change the caller's variables, we receive their **addresses** (lesson 08).
2. `*a` is "the int at address `a`". Reading and writing `*a` touches the original.
3. The swap needs a third place: if you do `*a = *b` directly, the old value of `*a` is lost.

```
before:   x=1  y=2      tmp=?
tmp = *a  x=1  y=2      tmp=1
*a = *b   x=2  y=2      tmp=1
*b = tmp  x=2  y=1      tmp=1
```

## Common mistakes

- Swapping the pointers instead of the values (`tmp = a; a = b; b = tmp;` with `int *tmp`): it only swaps the local copies of the addresses. Nothing changes outside.
- `int	tmp;` with `tmp = a;` (without `*`): doesn't compile with the flags (assigning a pointer to an int).

## Edge cases

- `ft_swap(&x, &x)`: works (the value stays the same). The "no temporary variable" XOR trick **would zero** `x` in this case; prefer the version with `tmp`.

## How to test

```bash
./run.sh ft_swap
```
