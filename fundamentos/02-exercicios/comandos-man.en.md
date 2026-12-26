# Useful `man` commands for C

> All the pages below were checked on Ubuntu (WSL) with the `manpages-dev` package installed (lesson [11](../01-exemplos/11-shell/README.en.md)).

## The most useful

| Command | What for |
|---|---|
| `man 7 ascii` | **The most useful one.** Full ASCII table: `'0'` = 48, `'A'` = 65, `'a'` = 97. Handy for `ft_atoi`, `ft_str_is_alpha`, upper/lowercase, `ft_putnbr_base` |
| `man 2 write` | The order of the parameters (`fd`, `buf`, `count`) and the `#include <unistd.h>` |
| `man 3 malloc` | Prototype, `#include <stdlib.h>`, `NULL` return on failure. Also covers `free` |

## For "reproduce the behavior of..."

When the exercise asks for a function identical to the original, `man` shows exactly what it returns and how it handles edge cases:

| Command | What to confirm |
|---|---|
| `man 3 strlen` | the return value doesn't count the `'\0'` |
| `man 3 strcpy` | returns `dest`. The same page covers `strncpy` |
| `man 3 strcmp` | returns negative, zero or positive. The same page covers `strncmp` |
| `man 3 strcat` | returns `dest`. The same page covers `strncat` |
| `man 3 strdup` | allocates with `malloc`, returns `NULL` on failure |
| `man 3 strstr` | looks for a string inside another |
| `man 3 atoi` | converts text to a number |
| `man 3 isalpha` | the page also covers `isdigit`, `isalnum`, `isspace`, `isprint` etc.: great for remembering which characters count as "space" (`\t \n \v \f \r` and the space) |
| `man 3 toupper` | upper and lowercase (the same page covers `tolower`) |

## Compilation and errors

| Command | What for |
|---|---|
| `man gcc` | everything about the flags. It's huge: use the search (`/Wextra`) |
| `man valgrind` | options such as `--leak-check=full` |

## Getting around in `man`

| Key or command | Does |
|---|---|
| `/word` | searches the page |
| `n` / `N` | next / previous match |
| `q` | quits |
| `man -k word` | looks for pages by subject (e.g. `man -k compare`) |
| `man 3 printf` × `man printf` | the section number matters: without the `3`, it opens the shell's `printf` **command**, not the C function |

## `INT_MAX` and `INT_MIN`

There's no `man` page for `limits.h` on a standard Ubuntu. To see the values:

```bash
grep -E "define INT_(MAX|MIN)" /usr/include/limits.h
```

It's even easier to memorize both: `INT_MAX = 2147483647` and `INT_MIN = -2147483648`.

## Tip

`man` shows the prototype and the behavior, but it doesn't replace knowing how to write the function. Use it to clear up specific doubts ("does `strcmp` return the difference or just −1/1?"), not to learn on the spot.

Practice using `man` during the [mock exams](simulados/README.en.md): that way, when you need it, you already know where everything is.
