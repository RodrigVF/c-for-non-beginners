# Answer — lists/ex00: ft_lista_novo

## Solution

```c
#include <stdlib.h>
#include "lista.h"

t_no	*ft_lista_novo(int valor)
{
	t_no	*no;

	no = malloc(sizeof(t_no));
	if (no == NULL)
		return (NULL);
	no->valor = valor;
	no->prox = NULL;
	return (no);
}
```

File: [`ft_lista_novo.c`](ft_lista_novo.c)

## Reasoning

1. A node is a whole `t_no`, so the size is `sizeof(t_no)` (not `sizeof(t_no *)`, which is only the size of a pointer).
2. It checks the return value of `malloc` before using it.
3. It fills in `valor` and leaves `prox = NULL`: the new node isn't linked to anything yet.

## Common mistakes

- `malloc(sizeof(t_no *))`: allocates 8 bytes instead of 16. `valgrind` reports `Invalid write`.
- Forgetting `prox = NULL`: the field holds garbage, and whoever walks the list follows an invalid address.

## Edge cases

- Any `int`, including 0 and negatives: the value is just copied.

## How to test

```bash
./run.sh ft_lista_novo
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
