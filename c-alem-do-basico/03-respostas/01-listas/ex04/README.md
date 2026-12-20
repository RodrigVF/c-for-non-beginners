# Resposta — listas/ex04: ft_lista_libera

## Solução

```c
#include <stdlib.h>
#include "lista.h"

void	ft_lista_libera(t_no **lista)
{
	t_no	*seguinte;

	if (lista == NULL)
		return ;
	while (*lista != NULL)
	{
		seguinte = (*lista)->prox;
		free(*lista);
		*lista = seguinte;
	}
}
```

Arquivo: [`ft_lista_libera.c`](ft_lista_libera.c)

## Raciocínio

1. Guarda `seguinte = (*lista)->prox` **antes** do `free`.
2. Libera o nó atual e avança: `*lista = seguinte`.
3. Quando o laço acaba, `*lista` já vale `NULL`: quem chamou não fica com um ponteiro para memória liberada.

## Erros comuns

- `free(*lista); *lista = (*lista)->prox;`: lê um nó já liberado (`Invalid read` no `valgrind`).
- Liberar só o primeiro nó: os outros vazam.

## Casos extremos

- Lista vazia → não entra no laço.
- `lista == NULL` → não faz nada.

## Testando

```bash
./run.sh ft_lista_libera
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
