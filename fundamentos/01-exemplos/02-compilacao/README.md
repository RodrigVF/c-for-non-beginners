# Lesson 02 — Compilation, and why function order matters

⏱️ ~9 minutes · Files: [`prototipo.c`](prototipo.c), [`com_util.c`](com_util.c), [`../util/ft_util.h`](../util/ft_util.h), [`../util/ft_util.c`](../util/ft_util.c)

## The core idea

The `cc` command looks like it does one thing, but it does **three steps**. Each kind of error you'll see comes from a different step. Knowing which is which saves a lot of time.

```
 file.c
    │
    ▼
┌───────────────────┐  resolves #include and #define
│ 1. PREPROCESSOR   │  (copies and pastes text)
└───────────────────┘
    │  file.i ("pure" C)
    ▼
┌───────────────────┐  checks syntax and types,
│ 2. COMPILER       │  generates machine code
└───────────────────┘
    │  file.o (object: machine code with "holes")
    ▼
┌───────────────────┐  joins all the .o files and libraries,
│ 3. LINKER         │  fills in the "holes"
└───────────────────┘
    │
    ▼
  a.out (executable)
```

## Step 1 — Preprocessor: copy and paste

Everything that starts with `#` is for it. `#include <unistd.h>` literally means: **"paste the contents of the file unistd.h here"**.

See it with your own eyes:

```bash
cc -E prototipo.c | tail -20
```

`-E` stops after the preprocessor. You'll see your code with hundreds of lines pasted before it.

- `<file.h>` (angle brackets): looks in the system folders.
- `"file.h"` (quotes): looks first in your file's folder.

## Step 2 — Compiler: reads top to bottom, once

This is the most important point of this lesson:

> **The compiler reads the file top to bottom, in a single pass. It only knows what it has already read.**

If `main` calls `ft_diz_oi` and `ft_diz_oi` only appears **later**, the compiler reaches the call without knowing what that is. It knows neither the return type nor the parameters, so it can't generate the right code.

Two solutions:

**A)** Define the function before using it (the most common in this material's exercises).

**B)** Write a **prototype**: a "promise" of the function, just the signature with a `;`.

```c
void	ft_diz_oi(void);      /* prototype: "it exists, trust me" */

int	main(void)
{
	ft_diz_oi();              /* now the compiler knows what it is */
	return (0);
}

void	ft_diz_oi(void)       /* the real definition */
{
	write(1, "oi!\n", 4);
}
```

That's exactly what is in [`prototipo.c`](prototipo.c). Compile and run:

```bash
cc -Wall -Wextra -Werror prototipo.c && ./a.out
```

> 💡 Analogy: the prototype is the menu. The waiter (compiler) only needs to know that the dish exists and what comes with it to take the order. Whoever cooks it (the definition) can be somewhere else.

To see only step 2:

```bash
cc -Wall -Wextra -Werror -c prototipo.c
```

`-c` stops before the linker and creates `prototipo.o`.

## `.h` files (headers) = a collection of prototypes

A **header** is just a file with prototypes, made to be pasted via `#include`. That's what `unistd.h` does with `write`.

In [`../util/ft_util.h`](../util/ft_util.h):

```c
#ifndef FT_UTIL_H
# define FT_UTIL_H

void	ft_putchar(char c);
void	ft_putstr(char *str);
...

#endif
```

The `#ifndef / #define / #endif` is the **include guard**: if the header is included twice, the second time is ignored. Without it, the prototypes would be pasted twice.

## Step 3 — Linker: connects the pieces

The prototype is a promise. The one who checks whether the promise was kept is the **linker**: it looks for the real definition in some `.o` or library.

The example [`com_util.c`](com_util.c) uses `ft_putstr`, which is defined in another file:

```bash
cc -Wall -Wextra -Werror com_util.c ../util/ft_util.c
./a.out
```

If you forget to pass `../util/ft_util.c`, compiling `com_util.c` works (the prototype is in the header), but the linker complains:

```
undefined reference to `ft_putstr'
```

Translation: "you promised it existed, but I couldn't find it anywhere". More in lesson 13.

## Why the exercises here work this way

In the function exercises, you write **only the function's file** (`ft_putchar.c`), without a `main`. This repository's [`run.sh`](../../run.sh) compiles your file together with a test `main.c`:

```bash
cc -Wall -Wextra -Werror ft_putchar.c main.c
```

So if you leave a `main` in your file, there will be **two** `main`s and the linker fails. Don't write a `main` when the exercise doesn't ask for one.

## It's normal to find this odd

People coming from Python/JS have never thought about "function order". There, a function only has to exist when it is **called**. In C, it has to be known when the call is **read by the compiler**. The difference is that C decides everything before running.

## Mini exercise

1. In `prototipo.c`, delete the prototype line and compile. Read the error.
2. Compile `com_util.c` without `../util/ft_util.c`. Read the error. Does it come from the compiler or the linker?

## Check yourself

1. What are the three steps of `cc`, in order?
2. What does `#include` do, literally?
3. What is a prototype and when is it needed?
4. What is the include guard (`#ifndef`) for?
5. Why can a function file with a `main` break the automated tests?

<details>
<summary>Answers</summary>

1. Preprocessor, compiler, linker.
2. It copies the contents of the given file and pastes them in place of the line.
3. It's the function's signature followed by `;`. It's needed when the function is used before its definition in the file, or when it is defined in another file.
4. To keep the same header from being pasted twice into the same file (which would cause repeated declarations).
5. Because the test compiles your file together with its own `main`. Two `main`s cause a linker error (`multiple definition of 'main'`).

Mini exercise:

1. Without the prototype, the compiler complains twice:
```
prototipo.c:18:9: error: implicit declaration of function 'ft_diz_oi'
prototipo.c:22:9: error: conflicting types for 'ft_diz_oi'
```
The first error is the call to a function it hasn't seen yet. The second is a consequence of the first: on seeing a call with no declaration, the compiler "made up" an old-style signature (returning `int`), and later found the definition with `void`. Fix the first and the second goes away.

2. The error is `undefined reference to 'ft_putstr'` (and the other functions), followed by `ld returned 1 exit status`. It comes from the **linker** (`ld`): compiling `com_util.c` worked, but the piece with the definitions was missing.

</details>
