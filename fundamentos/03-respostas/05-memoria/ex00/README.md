# Answer — memory/ex00: ft_strdup

## Solution

```c
#include <stdlib.h>

char	*ft_strdup(char *src)
{
	char	*dup;
	int		len;
	int		i;

	len = 0;
	while (src[len] != '\0')
		len++;
	dup = malloc(sizeof(char) * (len + 1));
	if (dup == NULL)
		return (NULL);
	i = 0;
	while (i <= len)
	{
		dup[i] = src[i];
		i++;
	}
	return (dup);
}
```

File: [`ft_strdup.c`](ft_strdup.c)

## Reasoning

1. It measures `src`. You can't call the library's `strlen` (it isn't in the *allowed functions*), but you can write a helper `ft_strlen` in the same file. Here the loop is short, so it stayed in the function.
2. It allocates `len + 1` bytes: the `+ 1` is the `'\0'`.
3. It checks for `NULL` (out of memory).
4. It copies **including** the `'\0'`: hence `i <= len`.
5. It returns the heap pointer. It survives the end of the function. The caller is the one who calls `free`.

```
 STACK (ft_strdup)        HEAP
 dup ───────────────────> [O][l][a][\0]   ← survives the return
 src ──> "Ola" (literal, read-only)
```

## Common mistakes

- `malloc(len)`: 1 byte short. The output passes by luck, but `valgrind` reports `Invalid write of size 1 ... 0 bytes after a block of size 3`.
- Not checking the return value of `malloc`.
- Returning a local array (`char dup[100]; ... return (dup);`): the compiler warns you (`function returns address of local variable`) and the memory is invalid after the `return`.
- Forgetting `#include <stdlib.h>`: `implicit declaration of function 'malloc'`.

## Edge cases

- `""`: allocates 1 byte and copies only the `'\0'`. It returns a valid empty string (that can be freed).

## Checking for leaks

`run.sh` already runs `valgrind`. By hand:

```bash
cc -Wall -Wextra -Werror -g minha-versao/05-memoria/ex00/ft_strdup.c testes/ft_strdup/main.c -o t
valgrind --leak-check=full ./t
```

Look for: `All heap blocks were freed -- no leaks are possible` and `ERROR SUMMARY: 0 errors`. Remember: the `free` is in the test `main.c`; if a leak shows up, it belongs to the test, unless your function allocates twice.

## How to test

```bash
./run.sh ft_strdup
```
