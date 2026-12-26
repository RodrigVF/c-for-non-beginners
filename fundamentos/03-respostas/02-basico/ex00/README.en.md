# Answer — basics/ex00: ft_putchar

## Solution

```c
#include <unistd.h>

void	ft_putchar(char c)
{
	write(1, &c, 1);
}
```

File: [`ft_putchar.c`](ft_putchar.c)

## Reasoning

1. `write` asks for: where to write (`1` = stdout), **the address** of the bytes and how many bytes.
2. We have the character `c`, not an address. `&c` is the address of the variable `c` (which is a local copy of the argument, on the stack).
3. A `char` takes 1 byte, so the size is `1`.

```
ft_putchar's stack:    c = 'a'   ← &c points here
write(1, &c, 1)  →  "take 1 byte starting at &c and send it to the screen"
```

## Common mistakes

- `write(1, c, 1)`: passes the **value** (`97`) as if it were an address. With `-Wall -Werror` it doesn't compile (`makes pointer from integer without a cast`); without the flags, it segfaults.
- `write(1, "c", 1)`: always prints the letter `c`.
- Leaving a `main` in the file.
- Forgetting `#include <unistd.h>`: `implicit declaration of function 'write'`.

## Edge cases

- Non-printable characters (`'\n'`, `'\0'`) are written too: `write` doesn't interpret anything.

## How to test

```bash
./run.sh ft_putchar
```
