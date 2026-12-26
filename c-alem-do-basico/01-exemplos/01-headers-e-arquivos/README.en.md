# 01 — Your own headers and multiple files

⏱️ ~7 minutes · Files: [`ft.h`](exemplo/ft.h), [`ft_put.c`](exemplo/ft_put.c), [`main.c`](exemplo/main.c)

## The core idea

A real program doesn't fit in a single file. In C, the split is always the same:

- **`.c`**: the actual code (the function **definitions**).
- **`.h`** (*header*): the **promises** (the prototypes), so the other files know what exists.

```
 main.c                    ft.h                     ft_put.c
┌────────────────┐       ┌──────────────────┐     ┌──────────────────┐
│ #include "ft.h"│ ────> │ void ft_putstr();│ <── │ #include "ft.h"  │
│ ft_putstr(..); │       │ void ft_putnbr();│     │ void ft_putstr() │
└────────────────┘       └──────────────────┘     │ { ...code... }   │
 "it exists, trust me"      the promise           └──────────────────┘
                                                     the delivery
```

> 💡 You've already done this without noticing: `#include <unistd.h>` is the system header that promises the `write` function. Now you'll write your own.

## The header

```c
#ifndef FT_H
# define FT_H

void	ft_putchar(char c);
void	ft_putstr(char *str);
void	ft_putnbr(int nb);

#endif
```

- **Declarations only**: prototypes, `typedef`, `#define`. No function bodies.
- **Include guard** (`#ifndef / # define / #endif`): if the header is included twice in the same file, the second time is ignored. The name (`FT_H`) is the file's name in uppercase.
- In the style guide, the `#` of lines inside the `#ifndef` is followed by a space: `# define`.

## `"quotes"` or `<angle brackets>`?

```c
#include <unistd.h>   /* looks in the system folders */
#include "ft.h"       /* looks first in this file's folder */
```

Your headers use quotes. If the `.h` is in another folder, tell the compiler where to look with `-I`:

```bash
cc -Wall -Wextra -Werror -I includes main.c ft_put.c
```

## Compiling several files

Pass **all** the `.c` files to `cc`. The `.h` files don't go in the command: they are already pasted in by the `#include`s.

```bash
cd exemplo
cc -Wall -Wextra -Werror main.c ft_put.c
./a.out
```

```
Funcoes de outro arquivo, prometidas pelo ft.h: 42
```

(The output says "Functions from another file, promised by ft.h: 42".) If you forget `ft_put.c`, the compiler accepts it (the promise is in the header), but the **linker** can't find the functions:

```
undefined reference to `ft_putstr'
undefined reference to `ft_putnbr'
undefined reference to `ft_putchar'
```

It's the same error as in [lesson 13 of C Fundamentals](../../../fundamentos/01-exemplos/13-erros/README.en.md): promised and not delivered.

## Functions only the file can see: `static`

A helper function that doesn't need to be used outside the file can be `static`:

```c
static void	ft_putstr(char *str)
```

It doesn't go in the header, and no other file can call it. The advantage: two files can each have a `static` with the same name without a conflict. The example in [lesson 02](../02-struct-typedef/exemplo/ponto.c) uses this.

## Pitfalls

| Mistake | Symptom |
|---|---|
| Defining a function (with a body) in the `.h` | `multiple definition of ...` when two `.c` files include the header |
| Forgetting the include guard | `redefinition of ...` when the header is included twice |
| Forgetting a `.c` in the command | `undefined reference to ...` |
| Prototype different from the definition | `conflicting types for ...` |

## It's normal to find this odd

In Python or JavaScript, an `import` brings the code along. In C, `#include` brings **only the promise**, and the code arrives separately, through the linker. There are two pieces you need to hand to `cc`: the header and the `.c`.

## Mini exercise

Split `ft_strlen` into two files (`ft_str.h` with the prototype and `ft_str.c` with the function) and use it in a `main.c` that prints the length of `"Memoria"`.

## Check yourself

1. What goes in a `.h`? And what never does?
2. What is the include guard for?
3. Why doesn't the `.h` appear in the `cc` command?
4. What does `undefined reference` mean in a project with several files?
5. What does `static` change in a function?

<details>
<summary>Answers</summary>

1. Declarations go in it: prototypes, `typedef`, `#define` and `#include`. Function bodies (definitions) don't.
2. It keeps the header's contents from being pasted twice into the same file.
3. Because the `#include` already pastes the header's contents into each `.c` that uses it.
4. That some function was promised (in the header), but the `.c` with its definition wasn't passed to `cc`, or the name is different.
5. It becomes visible only inside its own file, and can't be called from other `.c` files.

Mini exercise:

```c
/* ft_str.h */
#ifndef FT_STR_H
# define FT_STR_H

int	ft_strlen(char *str);

#endif
```

```c
/* ft_str.c */
#include "ft_str.h"

int	ft_strlen(char *str)
{
	int	i;

	i = 0;
	while (str[i] != '\0')
		i++;
	return (i);
}
```

```c
/* main.c */
#include <unistd.h>
#include "ft_str.h"

int	main(void)
{
	char	c;

	c = ft_strlen("Memoria") + '0';
	write(1, &c, 1);
	write(1, "\n", 1);
	return (0);
}
```

```bash
cc -Wall -Wextra -Werror main.c ft_str.c && ./a.out
```

Output: `7`. (The `+ '0'` trick only works because the result has a single digit.)

</details>
