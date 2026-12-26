# Lesson 08 — Pointers

⏱️ ~10 minutes · Files: [`enderecos.c`](enderecos.c), [`swap.c`](swap.c), [`aritmetica.c`](aritmetica.c)

> This is the most important lesson. Read it twice if you need to. **Everyone** finds pointers confusing at first.

## The core idea

Memory is a huge street of numbered houses. Each house holds **1 byte**. The house number is the **address**.

A **pointer** is a variable that holds an address. That's all.

```
address:   ...  0x...55c  0x...55d  0x...55e  0x...55f  ...   0x...560
               ┌─────────────────────────────────────────┐
               │              n = 42                     │   (int: 4 houses)
               └─────────────────────────────────────────┘
                   ↑
                   p holds 0x...55c  ("n lives here")
```

## The two operators

| Operator | Reads as | Does |
|---|---|---|
| `&x` | "address of x" | gives the address where `x` lives |
| `*p` | "what is at p" | goes to the address stored in `p` and accesses the value |

And in a **declaration**, `*` means "this is a pointer":

```c
int	n;
int	*p;     /* p is a pointer to int */

n = 42;
p = &n;     /* p gets the address of n */
*p = 7;     /* go to the address in p and write 7. Now n is 7 */
```

> ⚠️ The same symbol `*` plays two roles: in the declaration (`int *p;`) it states the type; in an expression (`*p = 7;`) it accesses the contents. This confuses everyone at first.

```bash
cc -Wall -Wextra -Werror enderecos.c ../util/ft_util.c && ./a.out
```

```
n            = 42
&n           = 0x7ffd87c1f55c
p            = 0x7ffd87c1f55c
*p           = 42
apos *p = 7, n = 7
```

(`apos` = "after". The addresses change on every run. That's normal: it's a system protection.)

## Why does a pointer have a type (`int *`, `char *`)?

Every pointer holds just an address (8 bytes). The type says **what is there**: how many bytes to read with `*p` and how to interpret them. `*p` with `int *` reads 4 bytes; with `char *`, 1 byte.

## Passing "by reference" (it's an address passed by value)

Remember that in lesson 06 the function got a copy? The trick is to **copy the address**. The copy of the address still points to the original house.

```c
void	troca(int *a, int *b)
{
	int	tmp;

	tmp = *a;
	*a = *b;
	*b = tmp;
}

troca(&x, &y);
```

(`troca` = "swap".)

```
 main                         troca
┌──────────┐               ┌──────────────┐
│ x = 1    │ <──────────── │ a = &x       │   *a = *b  → changes the real x
│ y = 2    │ <──────────── │ b = &y       │
└──────────┘               └──────────────┘
```

```bash
cc -Wall -Wextra -Werror swap.c ../util/ft_util.c && ./a.out
```

```
depois de troca_errada(x, y): x=1 y=2
depois de troca(&x, &y):      x=2 y=1
```

(`depois de` = "after"; `troca_errada` = "wrong swap".)

That's exactly the `ft_swap` exercise. And it's how a function "returns" several values: `ft_div_mod(a, b, &div, &mod)`.

## `NULL`: the pointer that points to nothing

`NULL` is the address `0`, reserved to say "points nowhere". Accessing `*p` with `p == NULL` causes a *segmentation fault*. Functions that can fail (like `malloc`) return `NULL`.

## Pointer arithmetic

Adding `1` to a pointer moves it forward by **one element**, not one byte. The compiler multiplies by the size of the type.

```bash
cc -Wall -Wextra -Werror aritmetica.c ../util/ft_util.c && ./a.out
```

```
p     = 0x7fffa0f616bc -> 10
p + 1 = 0x7fffa0f616c0 -> 20      ← +4 bytes (int)
p + 2 = 0x7fffa0f616c4 -> 30
s     = 0x561a0f975009 -> 97      ← 'a'
s + 1 = 0x561a0f97500a -> 98      ← +1 byte (char)
a b c
```

And here is the secret of arrays:

> **`tab[i]` is exactly `*(tab + i)`.**

The brackets are just a nicer way to write pointer arithmetic. That's why arrays and pointers look like the same thing.

Walking through a string by moving the pointer (a very common style):

```c
while (*str != '\0')
{
	ft_putchar(*str);
	str++;           /* moves to the next char */
}
```

## Pointer to pointer (`int **`)

It's just a pointer that holds the address of another pointer. It shows up in `char **strs` (array of strings) and in exercises that chain several `*` (`int ***p`...). Read it from the inside out: `**p` is "what is at the address that is at p".

## Visual summary

```
int	n;     n  = 42           (an int)
int	*p;    p  = &n           (address of n)
           *p = 42           (the value there: n itself)
           &p = address of p (p also lives somewhere!)
```

## It's normal to find this odd

If you come from Java/Python/JS, you have **already used** pointers without knowing it: every object variable is one. The difference is that C shows you the address and lets you do math with it. Drawing boxes and arrows on paper solves 90% of the doubts. Do it in every pointer exercise.

## Mini exercise

Write `void	ft_set_zero(int *n)`, which zeroes the caller's variable. Then `void	ft_inc_all(int *tab, int size)`, which adds 1 to each element of the array using only pointer arithmetic (no `[ ]`).

## Check yourself

1. What does a variable of type `int *` hold?
2. After `p = &n; *p = 3;`, what is `n`?
3. If `p` is an `int *` with the value `0x1000`, what is `p + 2`?
4. Write `tab[3]` using only `*` and `+`.
5. Why does `ft_swap` need to receive pointers?

<details>
<summary>Answers</summary>

1. A memory address where there is an `int`.
2. `3`.
3. `0x1008` (2 × 4 bytes).
4. `*(tab + 3)`.
5. Because C passes arguments by value: with `int`, the function would only swap copies. With the addresses, it changes the original variables.

Mini exercise:
```c
#include "../util/ft_util.h"

void	ft_set_zero(int *n)
{
	*n = 0;
}

void	ft_inc_all(int *tab, int size)
{
	int	*fim;

	fim = tab + size;
	while (tab < fim)
	{
		*tab = *tab + 1;
		tab++;
	}
}

int	main(void)
{
	int	x;
	int	tab[3];

	x = 42;
	ft_set_zero(&x);
	tab[0] = 1;
	tab[1] = 2;
	tab[2] = 3;
	ft_inc_all(tab, 3);
	ft_putnbr(x);
	ft_putchar(' ');
	ft_putnbr(tab[0] + tab[1] + tab[2]);
	ft_putchar('\n');
	return (0);
}
```

```bash
cc -Wall -Wextra -Werror arquivo.c ../util/ft_util.c && ./a.out
```

Output: `0 9` (`x` was zeroed, and the array became `{2, 3, 4}`). In `ft_inc_all`, `fim` ("end") points right past the last element, and `tab` advances until it gets there.

</details>
