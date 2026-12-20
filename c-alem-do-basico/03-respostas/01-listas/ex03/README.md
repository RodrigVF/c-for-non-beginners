# Resposta — listas/ex03: ft_lista_add_fim

## Solução

```c
#include "lista.h"

void	ft_lista_add_fim(t_no **lista, t_no *novo)
{
	t_no	*atual;

	if (lista == NULL || novo == NULL)
		return ;
	if (*lista == NULL)
	{
		*lista = novo;
		return ;
	}
	atual = *lista;
	while (atual->prox != NULL)
		atual = atual->prox;
	atual->prox = novo;
}
```

Arquivo: [`ft_lista_add_fim.c`](ft_lista_add_fim.c)

## Raciocínio

1. Lista vazia: não existe último nó, então o novo vira o início (`*lista = novo`).
2. Senão, desce até o nó com `prox == NULL`. A condição é `atual->prox != NULL`, para parar **no** último, e não depois dele.
3. Liga: `atual->prox = novo`. O início da lista não muda.

## Erros comuns

- Andar com `*lista` em vez de uma variável `atual`: quem chamou fica apontando para o último nó, e o começo da lista se perde (leak).
- Parar em `atual == NULL`: aí já passou do último, e não há onde ligar o novo.

## Casos extremos

- Lista vazia → o novo vira o primeiro.
- `novo == NULL` ou `lista == NULL` → não faz nada.

## Testando

```bash
./run.sh ft_lista_add_fim
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
