# Answer — pointers/ex01: ft_div_mod

## Solution

```c
void	ft_div_mod(int a, int b, int *div, int *mod)
{
	*div = a / b;
	*mod = a % b;
}
```

File: [`ft_div_mod.c`](ft_div_mod.c)

## Reasoning

C only returns **one** value with `return`. To "return" two, the function receives addresses and writes to them. The caller does:

```c
int	d;
int	m;

ft_div_mod(42, 10, &d, &m);
```

```
main: d=? m=?   ──&d, &m──>   ft_div_mod: div=&d mod=&m
                              *div = 4  → d = 4
                              *mod = 2  → m = 2
```

## Common mistakes

- `div = a / b;` (without `*`): tries to store a number in the variable that holds the address. It doesn't compile with the flags.
- Expecting `-7 / 2 = -4` (as in Python): in C, division truncates toward zero, giving `-3`, and the remainder has the sign of `a`: `-1`.

## Edge cases

- `b == 0`: division by zero crashes the program (`Floating point exception`). The exercise says you don't need to handle it.
- Negative `a` / negative `b`: see the tests (`-7, 2` → `-3, -1`; `7, -2` → `-3, 1`).

## How to test

```bash
./run.sh ft_div_mod
```
