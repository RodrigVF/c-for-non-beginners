# Lesson 14 — Programs with arguments: `argc` and `argv`

⏱️ ~8 minutes · Files: [`mostra_args.c`](mostra_args.c), [`eco.c`](eco.c)

## The core idea

So far, almost every exercise was a **function**: you wrote `ft_strlen.c`, and the test used its own `main`.

There are also **program** exercises: the file has **its own `main`**, and it is run in the terminal with arguments, like this:

```bash
./ft_show_args Ola "Abc 123"
```

To receive those arguments, `main` gets two parameters:

```c
int	main(int argc, char **argv)
```

> 💡 You've already used this in other languages: it's Python's `sys.argv` or Node's `process.argv`. The difference is that in C everything arrives "raw": a number and a list of pointers.

## What `argc` and `argv` are

- `argc` (*argument count*): **how many** arguments there are, **counting the program's name**.
- `argv` (*argument vector*): an array of strings. `argv[0]` is the program's name, `argv[1]` is the first real argument, and so on.
- `argv[argc]` is always `NULL`: the list ends with a null pointer.

For `./mostra_args ola "dois tres"`:

```
argc = 3

argv ──> [ ptr ][ ptr ][ ptr ][ NULL ]
           │      │      │
           │      │      └──> "dois tres\0"
           │      └─────────> "ola\0"
           └────────────────> "./mostra_args\0"
```

Why `char **`? Each argument is a string (`char *`), and `argv` points to the first element of an array of those strings: a pointer to a pointer to `char` (lesson 08).

Run the example:

```bash
cc -Wall -Wextra -Werror mostra_args.c ../util/ft_util.c -o mostra_args
./mostra_args ola "dois tres"
```

```
argc = 3
argv[0] = "./mostra_args"
argv[1] = "ola"
argv[2] = "dois tres"
argv[argc] = NULL (fim da lista)
```

(`mostra_args` = "show args"; `fim da lista` = "end of the list".)

## The shell is the one that splits the arguments

Your program doesn't receive the line you typed: it receives what the **shell** has already split.

| You type | The program receives |
|---|---|
| `./prog a b c` | `argc = 4`: `"a"`, `"b"`, `"c"` |
| `./prog "a b" c` | `argc = 3`: `"a b"`, `"c"` (the quotes join them) |
| `./prog ""` | `argc = 2`: an empty string |
| `./prog *.c` | the **names of the** `.c` **files** in the folder (the shell expands the `*`) |

> ⚠️ The last case catches many people: the `*` never reaches your program. If you want to pass the `*` character, use quotes: `./prog "*"`.

## Walking through the arguments

The pattern is always the same: start at `1` (to skip the program's name) and go up to `argc - 1`.

```c
i = 1;
while (i < argc)
{
	ft_putendl(argv[i]);
	i++;
}
```

The example [`eco.c`](eco.c) imitates the `echo` command. It also shows the **exit code** convention: when an argument is missing, the program explains its usage and returns `1` (error), as in lesson 01.

```bash
cc -Wall -Wextra -Werror eco.c ../util/ft_util.c -o eco
./eco Ola, Abc 123
./eco ; echo "codigo: $?"
```

```
Ola, Abc 123
uso: ./eco palavra [outras palavras...]
codigo: 1
```

(`uso` = "usage"; `palavra [outras palavras...]` = "word [other words...]".)

## Pitfall: unused parameter

If your program only uses `argv`, `-Wextra` complains about the idle `argc`, and with `-Werror` that becomes an error:

```
error: unused parameter 'argc' [-Werror=unused-parameter]
```

Two ways out:
- Really use the parameter (for example, in `while (i < argc)`).
- Tell the compiler it's on purpose, with `(void)argc;` at the start of the function.

And if the program uses neither, declare `int	main(void)`, as in the previous lessons.

## Can you modify `argv`?

Yes. The strings and the array of pointers in `argv` belong to your program. Swapping the **order of the pointers** is a simple way to sort the arguments without copying any string: that's what the `ft_sort_args` answer does.

```
before: argv ──> [./prog][ "b" ][ "a" ]
after:  argv ──> [./prog][ "a" ][ "b" ]   ← only the pointers swapped places
```

## Function or program? Read the exercise

| | **Function** exercise | **Program** exercise |
|---|---|---|
| What you write | only the function (`ft_strlen.c`) | a `.c` **with a `main`** |
| Who calls it | the test's `main` | the terminal, with arguments |
| How to test | write a separate `main.c` | compile it alone and run it with arguments |

Putting a `main` in a function exercise breaks the test (lesson 02). **Not** putting a `main` in a program exercise breaks it too. The exercise always says which one it is.

## It's normal to find this odd

`char **argv` is scary at first. Read it as "list of strings", which is exactly what it is. With the arrow drawing above, `argv[2][0]` stops being a mystery: it's the first letter of the second argument.

## Mini exercise

Write a program `conta.c` that prints how many arguments it received, **not counting the program's name**, followed by `\n`. Use `ft_putnbr` from [`../util/`](../util/ft_util.c).

```bash
./conta            → 0
./conta a "b c" d  → 3
```

## Check yourself

1. In `./prog um dois`, what is `argc`? And `argv[0]`?
2. What is `argv[argc]`?
3. How many arguments does the program receive in `./prog "a b" c`?
4. Why can `./prog *` receive dozens of arguments?
5. How do you avoid the error `unused parameter 'argc'` when only `argv` is used?

<details>
<summary>Answers</summary>

1. `argc` is `3`. `argv[0]` is `"./prog"`, the name used to call the program.
2. `NULL`. The argument list always ends with a null pointer.
3. Two (`argc` is 3): `"a b"` and `"c"`. The quotes join the words into a single argument.
4. Because the shell replaces the `*` with the names of all the files in the folder before calling the program.
5. By using `argc` (for example, in the loop) or writing `(void)argc;` at the start of `main`.

Mini exercise:

```c
#include "../util/ft_util.h"

int	main(int argc, char **argv)
{
	(void)argv;
	ft_putnbr(argc - 1);
	ft_putchar('\n');
	return (0);
}
```

```bash
cc -Wall -Wextra -Werror conta.c ../util/ft_util.c -o conta
```

</details>
