# Resposta — árvores/ex06: ft_arvore_libera

## Solução

```c
#include <stdlib.h>
#include "arvore.h"

void	ft_arvore_libera(t_arvore **raiz)
{
	if (raiz == NULL || *raiz == NULL)
		return ;
	ft_arvore_libera(&(*raiz)->esq);
	ft_arvore_libera(&(*raiz)->dir);
	free(*raiz);
	*raiz = NULL;
}
```

Arquivo: [`ft_arvore_libera.c`](ft_arvore_libera.c)

## Raciocínio

1. Caso base: nada a liberar.
2. Libera a esquerda e a direita **antes**: elas só são alcançáveis pelo nó atual.
3. `free(*raiz)` e `*raiz = NULL`: cada pai também tem o campo do filho zerado no caminho, e quem chamou recebe `NULL`.

## Erros comuns

- Dar `free` no pai primeiro e depois ler `esq`: leitura de memória liberada.
- Esquecer `*raiz = NULL`: quem chamou fica com um ponteiro para memória liberada, e liberar de novo dá *double free*.

## Casos extremos

- Árvore vazia → não faz nada.
- `raiz == NULL` → não faz nada.

## Testando

```bash
./run.sh ft_arvore_libera
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
