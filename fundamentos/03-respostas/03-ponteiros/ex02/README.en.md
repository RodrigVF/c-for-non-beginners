# Answer — pointers/ex02: ft_ultimate_div_mod

## Solution

```c
void	ft_ultimate_div_mod(int *a, int *b)
{
	int	quociente;
	int	resto;

	quociente = *a / *b;
	resto = *a % *b;
	*a = quociente;
	*b = resto;
}
```

File: [`ft_ultimate_div_mod.c`](ft_ultimate_div_mod.c)

(`quociente` = "quotient"; `resto` = "remainder".)

## Reasoning

Both results go into the **same** variables that hold the inputs. If you write to `*a` first, the original value is gone:

```c
*a = *a / *b;    /* *a is now 4 */
*b = *a % *b;    /* 4 % 10 = 4  ← WRONG, should be 42 % 10 = 2 */
```

Solution: compute everything into local variables first, then write.

## Common mistakes

- The order above (overwriting before using).
- Using only one temporary variable and getting the order wrong. Two variables make everything explicit.

## Edge cases

- `*b == 0`: no need to handle it (division by zero).
- Negatives: same rules as `ft_div_mod`.

## How to test

```bash
./run.sh ft_ultimate_div_mod
```
