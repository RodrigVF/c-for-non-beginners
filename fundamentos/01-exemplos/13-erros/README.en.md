# Lesson 13 — Reading compiler errors and crashes

⏱️ ~9 minutes · Files: [`quebrados/`](quebrados/) folder (they **don't compile or they crash on purpose**)

## The core idea

Error messages in C are scary, but they have a fixed structure. The first question is always: **which step complained?** (lesson 02)

| Who complains | What the message looks like | Means |
|---|---|---|
| Compiler | `file.c:17:28: error: ...` | a syntax or type problem **in your file** |
| Linker | `undefined reference to ...`, `ld returned 1 exit status` | a piece is **missing** when joining everything |
| Execution | `Segmentation fault`, `echo $?` = `139` | it compiled, but the program accessed forbidden memory |

## Anatomy of a compiler message

```bash
cd quebrados
cc -Wall -Wextra -Werror falta_ponto_virgula.c
```

```
falta_ponto_virgula.c: In function 'main':
falta_ponto_virgula.c:17:28: error: expected ';' before 'return'
   17 |         write(1, "oi\n", 3)
      |                            ^
      |                            ;
   18 |         return (0);
```

(`falta_ponto_virgula` = "missing semicolon".)

- `falta_ponto_virgula.c:17:28` = **file:line:column**. In VS Code, `Ctrl+G` goes straight to the line.
- `error:` + the description.
- The `^` points to the exact spot, and sometimes it even suggests the fix (`;`).

> 💡 Golden rules:
> 1. **Read the first error and ignore the rest.** One error often causes a cascade of others. Fix the first one and compile again.
> 2. The error sometimes shows up **on the line after** the real problem (as above: the `;` was missing on line 17, and the compiler noticed when it saw the `return`).

## `implicit declaration of function`

```bash
cc -Wall -Wextra -Werror implicit_declaration.c
```

```
implicit_declaration.c:15:9: error: implicit declaration of function 'ft_putchar' [-Werror=implicit-function-declaration]
   15 |         ft_putchar('a');
cc1: all warnings being treated as errors
```

**Translation:** "you called `ft_putchar`, but I've never seen its declaration **up to this line**."

Causes:
- The function is defined **after** its caller and has no prototype (lesson 02).
- A missing `#include` (for example, using `write` without `#include <unistd.h>`, or `malloc` without `<stdlib.h>`).
- A typo in the name (`ft_putchr`).

`cc1: all warnings being treated as errors`: it was a warning, but `-Werror` turned it into an error.

## `undefined reference to`

```bash
cc -Wall -Wextra -Werror undefined_reference.c
```

```
/usr/bin/ld: /tmp/ccWV17VT.o: in function `main':
undefined_reference.c:(.text+0xe): undefined reference to `ft_putchar'
collect2: error: ld returned 1 exit status
```

`ld` is the linker. **Translation:** "the declaration exists (the prototype), but the real function isn't in any file you gave me."

Causes:
- You forgot to pass the function's `.c` file to the `cc` command.
- The name differs between the prototype and the definition.
- `undefined reference to 'main'`: you compiled a function file **alone**, without a `main.c`. That's normal in the exercises: compile it together with your test.

The opposite also happens: `multiple definition of 'main'` (or of another function) = the same function exists in two files.

## Warnings that become errors with `-Werror`

```bash
cc -Wall -Wextra -Werror variavel_nao_usada.c
```

```
variavel_nao_usada.c:15:17: error: unused variable 'nao_uso' [-Werror=unused-variable]
```

The most common ones:

| Message | Cause |
|---|---|
| `unused variable 'x'` | declared but not used: delete it |
| `unused parameter 'x'` | unused parameter (`-Wextra`) |
| `'x' is used uninitialized` | read before being given a value |
| `control reaches end of non-void function` | an `int` function with no `return` on some path |
| `suggest parentheses around assignment` | `=` instead of `==` |
| `comparison between pointer and integer` | e.g. `str[i] == "a"` (double quotes). Use `'a'` |

## `Segmentation fault`: it compiled, but crashed

*Segmentation fault* (*segfault*) = the program tried to access memory that isn't its own, and the system killed it.

```bash
cc -Wall -Wextra -Werror segfault.c && ./a.out ; echo "codigo: $?"
```

```
vou tentar mudar um literal...
Segmentation fault (core dumped)
codigo: 139
```

(`vou tentar mudar um literal` = "I'll try to change a literal".)

```bash
cc -Wall -Wextra -Werror null.c && ./a.out ; echo "codigo: $?"
```

```
ft_strlen(NULL)...
Segmentation fault (core dumped)
codigo: 139
```

Classic causes:
1. Writing to a literal (`str = "abc"; str[0] = 'x';`).
2. Accessing `NULL` (`*p` with `p == NULL`; `ft_strlen(NULL)`).
3. An index outside the array, or a string without `'\0'` (the loop runs past the end).
4. Using memory after `free`.
5. Recursion without a base case (stack overflow).

### How to find the line of the segfault

With `-g` and `valgrind`:

```bash
cc -Wall -Wextra -Werror -g null.c && valgrind ./a.out
```

`valgrind` shows something like `Invalid read of size 1 ... at ft_strlen (null.c:<line>)` and `Address 0x0 is not stack'd, malloc'd or (recently) free'd`. **Address 0x0** = you accessed `NULL`.

Another quick option: compile with `-fsanitize=address -g`. The program stops at the error and shows the line.

## What about this material's tests?

If your code doesn't compile with the flags, or segfaults, `run.sh` marks the exercise as wrong. So: **always compile with `-Wall -Wextra -Werror`**, from the very first exercise.

## It's normal to find this odd

The messages look like they were written for machines. In a few days you'll recognize them at a glance: "ah, implicit declaration, missing include". A shortcut: copy the general part of the error (without file names) and look it up in `man` or in your notes.

## Mini exercise

Fix the 6 files in [`quebrados/`](quebrados/) **in a copy** (don't change the originals), without erasing what each one is trying to do, until they all compile with the flags and run without a segfault.

## Check yourself

1. Does `undefined reference` come from the compiler or the linker?
2. What's the most likely cause of `implicit declaration of function 'write'`?
3. What does exit code `139` mean?
4. In an error `x.c:42:5`, what are 42 and 5?
5. Why fix only the first error and recompile?

<details>
<summary>Answers</summary>

1. From the linker (`ld`).
2. A missing `#include <unistd.h>`.
3. The program was killed by a *segmentation fault* (128 + signal 11).
4. Line 42, column 5.
5. Because one error often triggers several others in a cascade; once the first is fixed, many of the following ones disappear.

Mini exercise:

| File | Fix |
|---|---|
| `falta_ponto_virgula.c` | `;` at the end of `write(...)` |
| `implicit_declaration.c` | `#include <unistd.h>` and define `ft_putchar` **before** `main` |
| `undefined_reference.c` | write the definition of `ft_putchar` (the prototype alone isn't enough) |
| `variavel_nao_usada.c` | delete the variable (and the blank line after it, if no declaration is left) |
| `segfault.c` | use an array instead of a literal: `char str[9];`, copy the letters and the `'\0'`, and only then change `str[0]` |
| `null.c` | don't pass `NULL`; or protect the function with `if (str == NULL) return (0);` at the start |

</details>

Next step: [lesson 15](../15-gdb/README.en.md) shows how to use `gdb` to find the exact line of a segfault and follow the program line by line.
