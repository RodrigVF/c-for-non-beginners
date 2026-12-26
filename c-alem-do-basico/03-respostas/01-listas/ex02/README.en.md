# Answer — lists/ex02: ft_lista_tamanho

## Solution

```c
#include "lista.h"

int	ft_lista_tamanho(t_no *lista)
{
	int	tamanho;

	tamanho = 0;
	while (lista != NULL)
	{
		tamanho++;
		lista = lista->prox;
	}
	return (tamanho);
}
```

File: [`ft_lista_tamanho.c`](ft_lista_tamanho.c)

(`tamanho` = "size".)

## Reasoning

1. It counts one for each node visited and moves on with `lista = lista->prox`.
2. Moving `lista` along is safe: it's a copy of the caller's pointer.

## Common mistakes

- `while (lista->prox != NULL)`: doesn't count the last node and crashes on the empty list.

## Edge cases

- Empty list → 0, without entering the loop.

## How to test

```bash
./run.sh ft_lista_tamanho
```

`run.sh` compiles with `-I include`, compares the output and runs `valgrind`.
