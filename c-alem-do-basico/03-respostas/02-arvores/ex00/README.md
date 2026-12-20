# Resposta — árvores/ex00: ft_arvore_novo

## Solução

```c
#include <stdlib.h>
#include "arvore.h"

t_arvore	*ft_arvore_novo(int valor)
{
	t_arvore	*no;

	no = malloc(sizeof(t_arvore));
	if (no == NULL)
		return (NULL);
	no->valor = valor;
	no->esq = NULL;
	no->dir = NULL;
	return (no);
}
```

Arquivo: [`ft_arvore_novo.c`](ft_arvore_novo.c)

## Raciocínio

1. `malloc(sizeof(t_arvore))` e confere o retorno.
2. Preenche os três campos: o `malloc` não zera nada.

## Erros comuns

- Esquecer de zerar `esq` ou `dir`: as funções recursivas seguem lixo.

## Casos extremos

- Qualquer `int`.

## Testando

```bash
./run.sh ft_arvore_novo
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
