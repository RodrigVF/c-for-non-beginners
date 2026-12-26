# Lesson 06 — Functions, scope and pass by value

⏱️ ~7 minutes · File: [`por_valor.c`](por_valor.c)

## Syntax

```c
return_type	name(param1_type p1, param2_type p2)
{
	...
	return (value);
}
```

```c
int	dobro(int x)
{
	return (x * 2);
}

void	diz_oi(void)        /* void = returns nothing */
{
	write(1, "oi\n", 3);
}
```

(`dobro` = "double"; `diz_oi` = "says hi".)

Everything is typed: the return value and the parameters. `void` functions use `return ;` (with no value) if they need to leave before the end.

Style guide rules for functions: at most **25 lines** in the body, **4 parameters**, **5 functions per file**. In this material, use the `ft_` prefix for exercise functions.

## Scope: each function has its own variables

A variable declared inside a function **only exists inside it**, and only **while it is running**. When the function ends, the memory of those variables is freed automatically.

That memory lives in a region called the **stack**:

```
   main() is called           main calls dobro(5)          dobro finished
┌──────────────────┐        ┌──────────────────┐        ┌──────────────────┐
│ main: n = 5      │        │ main: n = 5      │        │ main: n = 10     │
└──────────────────┘        ├──────────────────┤        └──────────────────┘
                            │ dobro: x = 5     │  ← new box, gone at the end
                            └──────────────────┘
```

> ⚠️ Important consequence: **never return the address of a local variable**. After the `return`, that box no longer exists (this comes back in lesson 09).

## Pass by value: the function gets a COPY

In C, **every** argument is passed by value. The function gets a copy; changing it doesn't change the original variable.

```bash
cc -Wall -Wextra -Werror por_valor.c ../util/ft_util.c && ./a.out
```

```
dentro de tenta_mudar, x = 100
na main, n continua = 5
usando o retorno: n = dobro(n) = 10
```

(The three lines read: "inside tenta_mudar, x = 100", "in main, n is still = 5", "using the return value: n = dobro(n) = 10".)

```
main                          tenta_mudar
┌─────────┐   copies the 5    ┌─────────┐
│ n = 5   │ ──────────────> │ x = 5   │   x = 100  →  │ x = 100 │
└─────────┘                 └─────────┘
     ↑ n was not touched
```

So how does a function change a variable that belongs to its caller? Two ways:

1. **Return** the new value (`n = dobro(n);`).
2. Pass the variable's **address** (a pointer). Then what gets copied is the address, and with it you can reach the original. That's lesson 08 (`ft_swap`).

> 💡 Analogy: passing by value is sending a **photocopy** of a document. The person can scribble on the copy as much as they like; your original stays intact. Passing a pointer is sending your **home address**: now they can go there and move the furniture.

## What about arrays? Are they passed by value too?

Yes, but what gets copied is the **address** of the first element, not the whole array. That's why a function can change the contents of a string it receives (like `ft_strcpy`). You'll see why in lesson 07.

## `static` functions

You may see `static void	ft_aux(...)`. On a function, `static` means "visible only inside this file". It's useful for helpers, and avoids name clashes with other files.

## It's normal to find this odd

In Python, lists and objects seem to be "passed by reference". In C, nothing is automatically by reference. If something changed outside the function, it's because an address was passed. That's good: you can tell by looking at the signature.

## Mini exercise

Write `int	ft_max(int a, int b)`, which returns the larger one. Then `void	ft_print_max(int a, int b)`, which prints the larger one using `ft_max` and `ft_putnbr` (from `../util`). Respect the 25-line limit and declare everything at the top.

## Check yourself

1. What happens to local variables when the function returns?
2. Why doesn't `tenta_mudar(n)` change `n`?
3. What are the two ways for a function to "change" a value that belongs to its caller?
4. Why is returning the address of a local variable a mistake?
5. What does `static` do on a function?

<details>
<summary>Answers</summary>

1. They cease to exist: their space on the stack is freed.
2. Because `tenta_mudar` ("tries to change") gets a copy of the value of `n`, in a variable of its own (`x`).
3. Returning the new value with `return`, or receiving a pointer to the variable and changing it through that pointer.
4. Because the variable ceases to exist when the function ends; the address now points to memory that will be reused.
5. It restricts the function's visibility to the file where it was defined.

Mini exercise:
```c
#include "../util/ft_util.h"

int	ft_max(int a, int b)
{
	if (a > b)
		return (a);
	return (b);
}

void	ft_print_max(int a, int b)
{
	ft_putnbr(ft_max(a, b));
	ft_putchar('\n');
}

int	main(void)
{
	ft_print_max(3, 42);
	ft_print_max(-1, -7);
	return (0);
}
```

```bash
cc -Wall -Wextra -Werror arquivo.c ../util/ft_util.c && ./a.out
```

`ft_max` comes before `ft_print_max` in the file because the latter uses it (lesson 02).

</details>
