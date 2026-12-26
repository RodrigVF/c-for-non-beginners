# Resposta — listas/ex02: ft_lista_tamanho

## Solução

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

Arquivo: [`ft_lista_tamanho.c`](ft_lista_tamanho.c)

## Raciocínio

1. Conta um a cada nó visitado e anda com `lista = lista->prox`.
2. Andar com `lista` é seguro: ela é uma cópia do ponteiro de quem chamou.

## Erros comuns

- `while (lista->prox != NULL)`: não conta o último nó e quebra com a lista vazia.

## Casos extremos

- Lista vazia → 0, sem entrar no laço.

## Testando

```bash
./run.sh ft_lista_tamanho
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
