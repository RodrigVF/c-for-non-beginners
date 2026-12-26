# Lesson 09 — `malloc`, `free`, leaks and `valgrind`

⏱️ ~10 minutes · Files: [`dup.c`](dup.c), [`vazamento.c`](vazamento.c)

## The core idea: C has no garbage collector

In Python, Java or JS, you create objects and a **garbage collector** automatically deletes whatever nobody uses anymore.

**C doesn't have that.** If you ask for memory, you give it back. If you don't, it stays taken until the program ends. That's a memory **leak**.

Why is C like this? Because a garbage collector costs time and predictability (it pauses the program whenever it wants). C was made for operating systems and programs where **you** decide everything.

## Stack versus heap

So far, every variable was on the **stack**: created when the function starts, destroyed when it ends. Fast and automatic, but with two limits:

1. The size must be known at compile time (`char buf[64]`).
2. It dies at the end of the function.

What if you need a string whose size you only know at run time? Or something that survives the end of the function? That's where the **heap** comes in.

```
┌──────────────────────────────────────┐ high addresses
│ STACK  (local variables)             │  automatic: gone when the function ends
│   main: c = 0x55...2a0 ──────┐       │
│                              │       │
│          ↓ grows             │       │
│                              │       │
│          ↑ grows             │       │
│ HEAP   (malloc / free)       ▼       │  manual: you ask and give back
│   [V][i][v][o][ ][n][o]...[\0]       │
├──────────────────────────────────────┤
│ literals ("ola"), code               │  read-only
└──────────────────────────────────────┘ low addresses
```

## `malloc`: asking for memory

```c
#include <stdlib.h>

char	*nova;

nova = malloc(sizeof(char) * (len + 1));
if (nova == NULL)
	return (NULL);
```

- `malloc(n)` reserves **n bytes** on the heap and returns the address of the beginning.
- The memory comes with **garbage** in it (it isn't zeroed).
- If there is no memory, it returns `NULL`. **Always check.** Forgetting this is a classic mistake.
- `sizeof(char) * (len + 1)`: the `+ 1` is for the `'\0'`. Forgetting the `+ 1` is the number 1 bug in `ft_strdup`.

For ints: `malloc(sizeof(int) * count)`. Never write `malloc(count)` for ints: that would be 1 byte per element.

## `free`: giving it back

```c
free(nova);
```

- Gives the block back to the system. After that, **don't use** `nova` anymore (the pointer still holds the address, but the memory is no longer yours: *use after free*).
- Only `free` addresses that came from `malloc`. Calling `free` on a literal or a stack array crashes the program.
- Calling `free` twice on the same block (*double free*) crashes it too.
- `free(NULL)` is allowed and does nothing.

Golden rule: **for each `malloc`, exactly one `free`.**

Who calls `free`? Whoever received the pointer. In `ft_strdup`, the function calls `malloc` and **the caller** is responsible for the `free`. That's why this repository's `main.c` files call `free` after each test.

## A correct example: [`dup.c`](dup.c)

```bash
cc -Wall -Wextra -Werror dup.c ../util/ft_util.c && ./a.out
```

```
Vivo no heap
```

(The message means "I live on the heap".) Notice that the `copia` ("copy") function ends, but the memory is still valid in `main`. That's impossible with a local array.

## Finding leaks with `valgrind`

`valgrind` runs your program under an inspector that writes down every `malloc` and `free`. Compile with `-g` so it can show line numbers:

```bash
cc -Wall -Wextra -Werror -g vazamento.c ../util/ft_util.c -o vazamento
valgrind --leak-check=full ./vazamento
```

The end of the output:

```
==6911== 120 bytes in 3 blocks are definitely lost in loss record 1 of 1
==6911==    at 0x4846828: malloc (in /usr/libexec/valgrind/...)
==6911==    by 0x1091A7: main (vazamento.c:24)
==6911==
==6911== LEAK SUMMARY:
==6911==    definitely lost: 120 bytes in 3 blocks
```

How to read it:
- **definitely lost**: memory nobody points to anymore. A sure leak.
- `main (vazamento.c:24)`: the line of the `malloc` that leaked. Go there and find out where a `free` should be.
- 120 bytes = 3 blocks × `sizeof(int) * 10`.

Now the correct program:

```bash
cc -Wall -Wextra -Werror -g dup.c ../util/ft_util.c -o dup
valgrind --leak-check=full ./dup
```

```
==6920== All heap blocks were freed -- no leaks are possible
==6920== ERROR SUMMARY: 0 errors from 0 contexts
```

`valgrind` also reports writes outside the block. If you forget the `+ 1`:

```
Invalid write of size 1
   at ...: ft_strdup (ft_strdup.c:<error line>)
Address 0x4a75043 is 0 bytes after a block of size 3 alloc'd
```

"0 bytes after a block of size 3" = you wrote exactly one byte past the end. The classic `'\0'` with no room.

[`run.sh`](../../run.sh) runs `valgrind` by itself on the exercises that use `malloc`.

## It's normal to find this odd

"Doesn't the system free everything when the program ends?" Yes. But real programs (servers, games, the shell) run for hours, and a leak inside a loop eats all the memory. In this material's `malloc` exercises, every leak counts as an error. Build the habit now.

## Mini exercise

Fix [`vazamento.c`](vazamento.c) so that `valgrind` shows `All heap blocks were freed`. Hint: the `free` must go inside the loop.

## Check yourself

1. Why doesn't C free `malloc` memory by itself?
2. Why does `ft_strdup` need `len + 1` bytes?
3. What should you do right after calling `malloc`?
4. Can a function return a local array (`char buf[10]`)? What about a pointer from `malloc`?
5. What does "definitely lost" mean in `valgrind`?

<details>
<summary>Answers</summary>

1. Because C has no garbage collector: the language gives full control (and responsibility) to the programmer.
2. One extra byte for the `'\0'` that ends the string.
3. Check whether the return value is `NULL` and, if so, handle the failure (usually by returning `NULL`).
4. Local array: no, it is destroyed at the `return`. Pointer from `malloc`: yes, the heap stays valid until someone calls `free`.
5. Allocated blocks that no pointer refers to anymore: impossible to free. It's certainly a leak.

Mini exercise: the `free` goes inside the loop, after the block's last use and before the next `malloc`, which would overwrite the pointer.
```c
#include <stdlib.h>
#include "../util/ft_util.h"

int	main(void)
{
	int	*numeros;
	int	i;

	i = 0;
	while (i < 3)
	{
		numeros = malloc(sizeof(int) * 10);
		if (numeros == NULL)
			return (1);
		numeros[0] = i;
		free(numeros);
		i++;
	}
	ft_putendl("Pedi 3 blocos e devolvi os 3.");
	return (0);
}
```

```bash
cc -Wall -Wextra -Werror -g vazamento.c ../util/ft_util.c -o vazamento
valgrind --leak-check=full ./vazamento
```

Result: `All heap blocks were freed -- no leaks are possible`.

</details>
