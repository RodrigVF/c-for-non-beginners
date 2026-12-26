# Lesson 05 — `if` and `while` (and how to live without `for`)

⏱️ ~6 minutes · Files: [`tabuada.c`](tabuada.c), [`grade.c`](grade.c)

## The core idea

C has `if`, `else`, `while`, `for`, `do...while` and `switch`. **This material's style guide forbids** `for`, `do...while`, `switch`, `goto` and the ternary (`? :`). That leaves `if`, `else` and `while`.

Why forbid them? For uniformity, and to make you write the loop "in full". With `while`, the initialization, condition and increment sit on separate lines, which makes the loop easier to read and mistakes easier to find.

## `if` syntax

```c
if (n < 0)
	write(1, "N", 1);
else if (n == 0)
	write(1, "Z", 1);
else
	write(1, "P", 1);
```

- The parentheses around the condition are **mandatory** (language rule).
- Without braces, `if` controls **only the next statement**. For more than one, use `{ }`.

> ⚠️ Classic trap:
> ```c
> if (x > 0)
> 	a = 1;
> 	b = 2;      /* NOT inside the if! The indentation is misleading. */
> ```

## `while` syntax

```c
while (condition)
{
	...
}
```

## Converting any `for` into a `while`

A `for` has 3 parts. You just move them around:

```c
/* with for (not allowed by this style guide) */
for (i = 0; i < 10; i++)
{
	body;
}

/* with while (style guide) */
i = 0;                  /* 1. initialization: before */
while (i < 10)          /* 2. condition: in the while */
{
	body;
	i++;                /* 3. increment: last line of the body */
}
```

> ⚠️ The most common mistake: forgetting the `i++`. Result: an **infinite loop**. If your program "froze", press `Ctrl+C` and look for the missing increment.

See [`tabuada.c`](tabuada.c) (a multiplication table):

```bash
cc -Wall -Wextra -Werror tabuada.c ../util/ft_util.c && ./a.out
```

## Nested loops

With `while`, remember to **reset** the inner loop's variable on every pass of the outer loop. See [`grade.c`](grade.c):

```c
l = 0;
while (l < linhas)
{
	c = 0;              /* ← reset here, inside the outer loop */
	while (c < colunas)
	{
		...
		c++;
	}
	l++;
}
```

(`l` is the row, `linhas` = rows, `colunas` = columns.)

If `c = 0;` were before the first `while`, only the first row would be drawn. With `for` this was automatic; with `while` it's your responsibility.

```bash
cc -Wall -Wextra -Werror grade.c ../util/ft_util.c && ./a.out
```

```
#.#.#.#.
.#.#.#.#
#.#.#.#.
.#.#.#.#
```

## What about `switch` and the ternary?

Use `if / else if / else` instead. It always works.

```c
/* ternary (forbidden) */
sign = (n < 0) ? -1 : 1;

/* style guide */
if (n < 0)
	sign = -1;
else
	sign = 1;
```

## The 25-line limit

With `while` "spending" more lines, functions grow. When one goes past 25 lines, **split it into helper functions**. That's what we did in `tabuada.c` with `linha_da_tabuada`.

## It's normal to find this odd

Giving up `for` feels like a step backwards. Within a week you'll write `while` on autopilot. And the skill of breaking functions into smaller pieces, forced by the 25-line limit, is useful forever.

## Mini exercise

Using `while`, write a program that prints the even numbers from 0 to 20, separated by spaces. Then one that draws a triangle of `*` with 5 rows (1 star in the first, 5 in the last).

## Check yourself

1. Which control structures does the style guide allow?
2. Convert to `while`: `for (i = 10; i > 0; i -= 2) f(i);`
3. What's the most common mistake when converting `for` to `while`?
4. In a nested loop with `while`, where does the inner counter get reset?
5. Without braces, how many statements does `if` control?

<details>
<summary>Answers</summary>

1. `if`, `else` (and `else if`) and `while`.
2.
```c
i = 10;
while (i > 0)
{
	f(i);
	i -= 2;
}
```
3. Forgetting the increment, which causes an infinite loop.
4. Inside the outer loop, right before the inner loop.
5. Only one (the next statement).

Mini exercise (both parts in one file):
```c
#include "../util/ft_util.h"

void	pares(void)
{
	int	i;

	i = 0;
	while (i <= 20)
	{
		ft_putnbr(i);
		ft_putchar(' ');
		i += 2;
	}
	ft_putchar('\n');
}

void	triangulo(int linhas)
{
	int	l;
	int	c;

	l = 1;
	while (l <= linhas)
	{
		c = 0;
		while (c < l)
		{
			ft_putchar('*');
			c++;
		}
		ft_putchar('\n');
		l++;
	}
}

int	main(void)
{
	pares();
	triangulo(5);
	return (0);
}
```

```bash
cc -Wall -Wextra -Werror arquivo.c ../util/ft_util.c && ./a.out
```

In the triangle, the inner loop goes up to `l` (the row number): row 1 has 1 star, row 5 has 5.

</details>
