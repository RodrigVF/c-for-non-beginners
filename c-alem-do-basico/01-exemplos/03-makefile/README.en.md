# 03 — `Makefile`

⏱️ ~8 minutes · Files: [`Makefile`](exemplo/Makefile), [`ft.h`](exemplo/ft.h), [`ft_soma.c`](exemplo/ft_soma.c), [`main.c`](exemplo/main.c)

## The core idea

With 3 files, typing the `cc` command by hand is fine. With 30, it isn't. And recompiling all 30 because you changed 1 wastes time.

`make` solves both problems. It reads a file called `Makefile` with **recipes**: what to build, from what, and with which command. And it only rebuilds what is out of date.

> 💡 Analogy: a cake recipe that knows which ingredients you changed. Only changed the filling? It redoes the filling and reassembles the cake, without baking the base again.

## Compiling in two steps: `.c` → `.o` → program

Remember the stages from [lesson 02 of C Fundamentals](../../../fundamentos/01-exemplos/02-compilacao/README.en.md)? `make` uses them:

```
main.c ──cc -c──> main.o ──┐
                           ├──cc──> calculadora
ft_soma.c ─cc -c─> ft_soma.o ┘
```

Each `.c` becomes a `.o` (machine code with "holes"). At the end, the linker joins the `.o` files. If only `ft_soma.c` changed, only `ft_soma.o` needs to be rebuilt.

## The example's Makefile

```make
NAME	= calculadora
CC		= cc
CFLAGS	= -Wall -Wextra -Werror
SRCS	= main.c ft_soma.c
OBJS	= $(SRCS:.c=.o)

all: $(NAME)

$(NAME): $(OBJS)
	$(CC) $(CFLAGS) $(OBJS) -o $(NAME)

%.o: %.c ft.h
	$(CC) $(CFLAGS) -c $< -o $@

clean:
	rm -f $(OBJS)

fclean: clean
	rm -f $(NAME)

re: fclean all

.PHONY: all clean fclean re
```

Reading it piece by piece:

- **Variables** (`NAME = ...`), used as `$(NAME)`. `$(SRCS:.c=.o)` replaces `.c` with `.o` in each name: `main.o ft_soma.o`.
- **Rule** = `target: dependencies`, with the command below it. E.g. `calculadora` depends on the `.o` files and is made by joining them.
- `%.o: %.c ft.h` is a generic rule: "any `.o` comes from the `.c` with the same name". Having `ft.h` in the list makes everything recompile if the header changes.
- `$<` is the first dependency (the `.c`) and `$@` is the target (the `.o`).
- `.PHONY` says that `clean`, `re` etc. are names of actions, not of files.

> ⚠️ The command line starts with a **tab**, never with spaces. With spaces, the error is `missing separator`. It's the most common `Makefile` mistake.

## The usual rules

| Rule | Does |
|---|---|
| `all` (or just `make`) | compiles the program |
| `clean` | deletes the `.o` files |
| `fclean` | `clean` + deletes the program |
| `re` | `fclean` + `all`: recompiles from scratch |

Projects often require these rules, and also that `make` doesn't recompile anything unnecessarily (rebuilding for no reason is called a *relink*).

## Seeing it work

```bash
cd exemplo
make
```

```
cc -Wall -Wextra -Werror -c main.c -o main.o
cc -Wall -Wextra -Werror -c ft_soma.c -o ft_soma.o
cc -Wall -Wextra -Werror main.o ft_soma.o -o calculadora
```

Run it again, without changing anything:

```
make: Nothing to be done for 'all'.
```

Now "touch" just one file (`touch` updates its date) and run it again:

```bash
touch ft_soma.c
make
./calculadora
```

```
cc -Wall -Wextra -Werror -c ft_soma.c -o ft_soma.o
cc -Wall -Wextra -Werror main.o ft_soma.o -o calculadora
42
```

`main.c` was **not** recompiled. `make` compares the dates: if the target is newer than all its dependencies, it's up to date.

To clean up:

```bash
make clean    # removes main.o and ft_soma.o
make fclean   # also removes calculadora
```

## It's normal to find this odd

`Makefile` syntax is old and full of symbols (`$@`, `$<`, `%`). Don't memorize it: copy the structure of this example and change only `NAME` and `SRCS`. Over time, the parts make sense.

## Mini exercise

Add to the example a file `ft_sub.c` with `int	ft_sub(int a, int b)` (subtraction). What needs to change in the `Makefile`? And in `ft.h`? Make `main.c` print `ft_sub(ft_soma(2, 40), 2)`.

## Check yourself

1. Why compile each `.c` into a separate `.o`?
2. What does `make` do if no file has changed?
3. What's the difference between `clean` and `fclean`?
4. What's the most common mistake when writing a `Makefile` by hand?
5. Why does `ft.h` appear in the dependencies of the `%.o` rule?

<details>
<summary>Answers</summary>

1. To recompile only what changed: the other `.o` files are reused.
2. Nothing: it shows `Nothing to be done for 'all'`.
3. `clean` deletes the `.o` files; `fclean` deletes the `.o` files and the final program.
4. Using spaces instead of a tab before the command (`missing separator`).
5. So that a change in the header (which is pasted into every `.c`) makes everything recompile.

Mini exercise: in the `Makefile`, only the list of sources changes:

```make
SRCS	= main.c ft_soma.c ft_sub.c
```

In `ft.h`, a new prototype:

```c
int		ft_sub(int a, int b);
```

The new file:

```c
#include "ft.h"

int	ft_sub(int a, int b)
{
	return (a - b);
}
```

And in `main.c`: `ft_putnbr(ft_sub(ft_soma(2, 40), 2));`. Run `make` and then `./calculadora`: the output is `40`. `OBJS` doesn't change, because it's computed from `SRCS`.

</details>
