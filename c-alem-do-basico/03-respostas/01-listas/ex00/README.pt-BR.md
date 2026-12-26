# Resposta — listas/ex00: ft_lista_novo

## Solução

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

Arquivo: [`ft_lista_novo.c`](ft_lista_novo.c)

## Raciocínio

1. Um nó é uma `t_no` inteira, então o tamanho é `sizeof(t_no)` (não `sizeof(t_no *)`, que é só o tamanho de um ponteiro).
2. Confere o retorno do `malloc` antes de usar.
3. Preenche `valor` e deixa `prox = NULL`: o nó novo ainda não está ligado a nada.

## Erros comuns

- `malloc(sizeof(t_no *))`: aloca 8 bytes em vez de 16. O `valgrind` acusa `Invalid write`.
- Esquecer `prox = NULL`: o campo fica com lixo, e quem percorrer a lista segue um endereço inválido.

## Casos extremos

- Qualquer `int`, inclusive 0 e negativos: o valor é só copiado.

## Testando

```bash
./run.sh ft_lista_novo
```

O `run.sh` compila com `-I include`, compara a saída e roda o `valgrind`.
