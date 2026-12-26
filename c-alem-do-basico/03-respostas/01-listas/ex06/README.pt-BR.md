# Resposta — listas/ex06: ft_lista_remove_valor

## Solução

```c
#include <stdlib.h>
#include "lista.h"

void	ft_lista_remove_valor(t_no **lista, int valor)
{
	t_no	*removido;

	if (lista == NULL)
		return ;
	while (*lista != NULL)
	{
		if ((*lista)->valor == valor)
		{
			removido = *lista;
			*lista = removido->prox;
			free(removido);
		}
		else
			lista = &(*lista)->prox;
	}
}
```

Arquivo: [`ft_lista_remove_valor.c`](ft_lista_remove_valor.c)

## Raciocínio

1. `lista` aponta sempre para o ponteiro que leva ao nó atual: no começo, o início da lista; depois, o campo `prox` do nó anterior.
2. Se o nó atual tem o valor: `*lista = removido->prox` pula o nó (liga o anterior direto no seguinte) e o `free` libera. **Não** avança, porque o nó seguinte agora está no mesmo lugar e também precisa ser conferido.
3. Senão, avança: `lista = &(*lista)->prox` (o endereço do campo `prox` do nó atual).
4. Como mexer no início e no meio é o mesmo código, não existe caso especial para o primeiro nó.

## Erros comuns

- Tirar o nó da lista e esquecer o `free`: o `valgrind` acusa leak.
- Avançar depois de remover: dois nós seguidos com o valor (`[7] ──> [7]`) e o segundo escapa.
- Com um `t_no *anterior`, esquecer de tratar o caso de o primeiro nó ser removido: o início de quem chamou aponta para memória liberada.

## Casos extremos

- Todos os nós com o valor → a lista vira `NULL`.
- Valor que não existe → nada muda.
- Lista vazia → não faz nada.

## Testando

```bash
./run.sh ft_lista_remove_valor
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
