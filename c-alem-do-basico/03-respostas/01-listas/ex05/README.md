# Resposta — listas/ex05: ft_lista_inverte

## Solução

```c
#include "lista.h"

void	ft_lista_inverte(t_no **lista)
{
	t_no	*anterior;
	t_no	*atual;
	t_no	*seguinte;

	if (lista == NULL)
		return ;
	anterior = NULL;
	atual = *lista;
	while (atual != NULL)
	{
		seguinte = atual->prox;
		atual->prox = anterior;
		anterior = atual;
		atual = seguinte;
	}
	*lista = anterior;
}
```

Arquivo: [`ft_lista_inverte.c`](ft_lista_inverte.c)

## Raciocínio

1. Começa com `anterior = NULL`: o primeiro nó vai virar o último, e o último aponta para `NULL`.
2. Em cada nó: guarda `seguinte`, vira a seta (`atual->prox = anterior`) e anda os dois ponteiros uma casa.
3. Quando `atual` chega a `NULL`, `anterior` é o antigo último nó: o novo início.
4. Desenhe três caixinhas no papel e faça o laço à mão: fica bem mais claro.

## Erros comuns

- Não guardar `seguinte` antes de virar a seta: o resto da lista se perde.
- Esquecer `*lista = anterior;` no fim: quem chamou continua apontando para o antigo primeiro, que agora é o último (a lista parece ter um nó só).

## Casos extremos

- Lista vazia e lista de um nó: o laço funciona sem caso especial.

## Testando

```bash
./run.sh ft_lista_inverte
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
