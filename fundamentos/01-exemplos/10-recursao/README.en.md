# Lesson 10 — Recursion

⏱️ ~6 minutes · File: [`contagem.c`](contagem.c)

You already know what recursion is. Here is what is specific to C: **how it uses memory**.

## Each call gets a new box on the stack

Every function call creates a block on the stack (a *stack frame*) with its parameters and local variables. In recursion, each call has **its own** `n`, independent of the others.

```c
void	contagem(int n)
{
	if (n == 0)
		return ;          /* base case */
	/* going down */
	contagem(n - 1);
	/* coming back */
}
```

(`contagem` = "count".)

```
contagem(3)
   │
   ▼
┌─────────────┐
│ contagem    │ n = 0   ← base case: returns, and the stack "unwinds"
├─────────────┤
│ contagem    │ n = 1
├─────────────┤
│ contagem    │ n = 2
├─────────────┤
│ contagem    │ n = 3
├─────────────┤
│ main        │
└─────────────┘
```

```bash
cc -Wall -Wextra -Werror contagem.c ../util/ft_util.c && ./a.out
```

```
ida   n = 3
ida   n = 2
ida   n = 1
caso base: n == 0, comecando a voltar
volta n = 1
volta n = 2
volta n = 3
soma_ate(4) = 10
```

(`ida` = "going down", `volta` = "coming back", `soma_ate(4)` = "sum up to 4".)

What comes **before** the recursive call runs on the way down. What comes **after** runs on the way back, in reverse order. That's how `ft_putnbr` prints the digits in the right order: it calls itself with `nb / 10` first and prints its own digit on the way back.

```
ft_putnbr(123)
  └─ ft_putnbr(12)
       └─ ft_putnbr(1)
            prints  '1'          (coming back)
       prints  '2'
  prints  '3'
```

## No base case = *segmentation fault*

The stack has a limited size (on Linux, usually 8 MB; check with `ulimit -s`). Endless recursion fills the stack and the system kills the program:

```
Segmentation fault (core dumped)
```

That's a *stack overflow* (yes, that's where the website's name comes from).

## Recursion and the style guide

- It works well for exercises like `ft_factorial` and `ft_power`, and greatly simplifies `ft_putnbr`.
- Watch out for edge cases: negative numbers and `0`. Think about them **before** writing.
- Optimization isn't guaranteed: a recursion 1 million levels deep can overflow the stack. For big loops, prefer `while`.

## It's normal to find this odd

In C, recursion isn't "magic": it's the same old call stack. Drawing the stack (as above) with 3 or 4 levels clears up any doubt.

## Mini exercise

Write a recursive `int	ft_sum_digits(int n)` that returns the sum of the digits of a positive number (`1234` → `10`). Hint: `n % 10` and `n / 10`.

## Check yourself

1. Where are each recursive call's parameters stored?
2. In `contagem`, why does "volta" appear in ascending order?
3. What happens without a base case?
4. Why does a recursive `ft_putnbr` print the digits in the right order?

<details>
<summary>Answers</summary>

1. On the stack, each call in its own *stack frame*.
2. Because the deepest call (`n = 1`) is the first to finish; the others finish later, as the stack unwinds.
3. The recursion goes on until it overflows the stack, and the program ends with a *segmentation fault*.
4. Because it handles `nb / 10` (the digits on the left) first and only prints the last digit on the way back.

Mini exercise:
```c
int	ft_sum_digits(int n)
{
	if (n < 10)
		return (n);
	return (n % 10 + ft_sum_digits(n / 10));
}
```

</details>
