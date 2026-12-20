# testes/

Uma pasta por exercício. Estes arquivos **não fazem parte das suas soluções**: eles só existem para testar.

```
testes/ft_lista_novo/
├── main.c          ← chama a sua função com vários casos (pode usar printf)
└── esperado.txt    ← a saída correta, byte a byte
```

Cada `main.c` monta as listas e as árvores com funções próprias (`no`, `monta`, `mostra`, `solta`). Assim, cada exercício pode ser testado sozinho: o teste de `ft_lista_inverte` funciona mesmo que o seu `ft_lista_add_fim` ainda não esteja pronto.

## Como as estruturas aparecem na saída

- Lista: `1 -> 2 -> 3 -> NULL`. A lista vazia é só `NULL`.
- Árvore: `50(30(20 40) 70)`. Cada nó é escrito como `valor(esquerda direita)`; uma folha é só o valor, e um filho que não existe aparece como `.`. Exemplo: `10(. 20)` é o 10 com só um filho, o 20, à direita.

## Rodando

```bash
./run.sh ft_lista_novo                  # sua versão (minha-versao/)
./run.sh ft_lista_novo --resposta       # versão de 03-respostas/
./testes/rodar_todos.sh                 # todos, sua versão
./testes/rodar_todos.sh --resposta      # todos, respostas
./run.sh --lista                        # nomes disponíveis
```

O que o `run.sh` confere, em ordem:

1. Acha o arquivo (`ft_lista_novo.c`) em `minha-versao/`.
2. Compila com `cc -Wall -Wextra -Werror -g -I include` junto com `testes/ft_lista_novo/main.c`. O `-I include` é o que faz o `#include "lista.h"` funcionar.
3. Roda (com limite de 5 segundos, para pegar loop infinito) e detecta *segmentation fault*.
4. Compara a saída com `esperado.txt` e mostra a diferença (`-` esperado, `+` sua saída).
5. Roda o `valgrind` em **todos** os exercícios, e não só nos que chamam `malloc`: um `ft_lista_libera` que esquece nós ou um `ft_lista_remove_valor` sem `free` só aparecem aqui.

## Lendo o erro do `valgrind`

| Mensagem | Causa provável |
|---|---|
| `definitely lost` | um nó saiu da lista (ou da árvore) sem `free` |
| `Invalid read` | leu um campo (`->prox`, `->esq`) de um nó já liberado |
| `Invalid free` ou `double free` | liberou o mesmo nó duas vezes (ponteiro não zerado depois do `free`) |
| `Conditional jump ... uninitialised value` | um campo do nó novo ficou sem valor (faltou `= NULL`) |
