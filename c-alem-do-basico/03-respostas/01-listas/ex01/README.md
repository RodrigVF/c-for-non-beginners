# Resposta — listas/ex01: ft_lista_add_inicio

## Solução

```c
#include "lista.h"

void	ft_lista_add_inicio(t_no **lista, t_no *novo)
{
	if (lista == NULL || novo == NULL)
		return ;
	novo->prox = *lista;
	*lista = novo;
}
```

Arquivo: [`ft_lista_add_inicio.c`](ft_lista_add_inicio.c)

## Raciocínio

1. Protege os dois ponteiros: com `lista == NULL`, `*lista` seria um segfault.
2. `novo->prox = *lista;` liga o novo ao antigo primeiro (ou a `NULL`, se a lista estava vazia).
3. `*lista = novo;` muda o ponteiro de quem chamou. É por isso que a função recebe `t_no **`.

## Erros comuns

- Inverter os passos: `*lista = novo; novo->prox = *lista;` faz o nó apontar para ele mesmo, e o resto da lista se perde.
- Receber `t_no *lista` e fazer `lista = novo;`: muda só a cópia local, e quem chamou não vê o nó novo.

## Casos extremos

- Lista vazia: `novo->prox` vira `NULL` e `*lista` vira `novo`. Funciona sem caso especial.
- `novo == NULL` ou `lista == NULL`: não faz nada.

## Testando

```bash
./run.sh ft_lista_add_inicio
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
