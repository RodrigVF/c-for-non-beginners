# Árvores binárias de busca

> Antes: aula [05](../../01-exemplos/05-arvores-binarias/README.pt-BR.md).

Regras deste módulo:
- O tipo e os protótipos estão em [`include/arvore.h`](../../include/arvore.h). Inclua com `#include "arvore.h"` e **não** copie a `struct` para o seu arquivo.
- Não escreva `main`: o teste em `testes/` tem a sua.
- O `run.sh` roda o `valgrind` em todos os exercícios: leak, acesso a memória liberada ou leitura de lixo contam como erro.
- Cada exercício é independente: o teste monta as árvores sozinho, sem usar as suas outras funções.

Para compilar à mão, diga onde está o header com `-I`:

```bash
cc -Wall -Wextra -Werror -I include minha-versao/02-arvores/ex00/ft_arvore_novo.c testes/ft_arvore_novo/main.c
```

---

## Exercício 00: ft_arvore_novo 🟢

```
Exercício 00: ft_arvore_novo
Pasta              : ex00/
Arquivo            : ft_arvore_novo.c
Funções permitidas : malloc
```

Aloque um nó de árvore com `valor`, `esq` e `dir` iguais a `NULL`, e devolva o endereço dele. Se o `malloc` falhar, devolva `NULL`.

```c
#include "arvore.h"

t_arvore	*ft_arvore_novo(int valor);
```

```
ft_arvore_novo(50)   →   [50]  (esq = NULL, dir = NULL)
```

<details>
<summary>Dica</summary>

Igual ao `ft_lista_novo`, com dois ponteiros para zerar.

</details>

---

## Exercício 01: ft_arvore_insere 🟡

```
Exercício 01: ft_arvore_insere
Pasta              : ex01/
Arquivo            : ft_arvore_insere.c
Funções permitidas : malloc
```

Insira `valor` na árvore binária de busca: menores à esquerda, maiores à direita. Se o valor já existir, não insira de novo. Se a árvore estiver vazia, o nó novo vira a raiz. Se `raiz` for `NULL`, não faça nada.

```c
#include "arvore.h"

void	ft_arvore_insere(t_arvore **raiz, int valor);
```

```
inserindo 50, 30, 70, 20, 40:

        50
       /  \
     30    70
    /  \
  20    40
```

<details>
<summary>Dica</summary>

Recursão: se `*raiz` é `NULL`, é aqui que o nó novo fica. Senão, chame a função para `&(*raiz)->esq` ou `&(*raiz)->dir`.

</details>

---

## Exercício 02: ft_arvore_contem 🟢

```
Exercício 02: ft_arvore_contem
Pasta              : ex02/
Arquivo            : ft_arvore_contem.c
Funções permitidas : nenhuma
```

Devolva 1 se `valor` estiver na árvore binária de busca e 0 se não estiver. Use a regra da árvore: não percorra os dois lados.

```c
#include "arvore.h"

int	ft_arvore_contem(t_arvore *raiz, int valor);
```

```
árvore com 50, 30, 70, 20, 40
ft_arvore_contem(raiz, 40)   →   1
ft_arvore_contem(raiz, 45)   →   0
```

<details>
<summary>Dica</summary>

Dá para fazer com um `while`: em cada nó, ou achou, ou desce para um lado só.

</details>

---

## Exercício 03: ft_arvore_conta 🟢

```
Exercício 03: ft_arvore_conta
Pasta              : ex03/
Arquivo            : ft_arvore_conta.c
Funções permitidas : nenhuma
```

Devolva quantos nós a árvore tem. A árvore vazia tem 0.

```c
#include "arvore.h"

int	ft_arvore_conta(t_arvore *raiz);
```

```
árvore com 50, 30, 70, 20, 40   →   5
NULL                          →   0
```

<details>
<summary>Dica</summary>

Os nós de uma árvore são: o nó da raiz, os da subárvore esquerda e os da subárvore direita.

</details>

---

## Exercício 04: ft_arvore_altura 🟡

```
Exercício 04: ft_arvore_altura
Pasta              : ex04/
Arquivo            : ft_arvore_altura.c
Funções permitidas : nenhuma
```

Devolva a altura da árvore: a quantidade de nós no caminho mais longo da raiz até uma folha. A árvore vazia tem altura 0, e um nó sozinho tem altura 1.

```c
#include "arvore.h"

int	ft_arvore_altura(t_arvore *raiz);
```

```
        50
       /  \
     30    70        →   3
    /  \
  20    40

1 ─ 2 ─ 3 ─ 4 ─ 5  (tudo à direita)   →   5
```

<details>
<summary>Dica</summary>

A altura é 1 + a maior das alturas das duas subárvores.

</details>

---

## Exercício 05: ft_arvore_em_ordem 🟡

```
Exercício 05: ft_arvore_em_ordem
Pasta              : ex05/
Arquivo            : ft_arvore_em_ordem.c
Funções permitidas : nenhuma
```

Percorra a árvore **em ordem** (esquerda, nó, direita) e escreva os valores no array `saida`, a partir da posição `*pos`. Cada valor escrito avança `*pos` em 1. O array tem espaço suficiente. Numa árvore de busca, os valores saem ordenados.

```c
#include "arvore.h"

void	ft_arvore_em_ordem(t_arvore *raiz, int *saida, int *pos);
```

```
int saida[10]; int pos = 0;
árvore com 50, 30, 70, 20, 40
ft_arvore_em_ordem(raiz, saida, &pos);
saida = {20, 30, 40, 50, 70},  pos = 5
```

<details>
<summary>Dica</summary>

Por que `pos` é um ponteiro? Todas as chamadas da recursão precisam escrever na **mesma** posição seguinte.

</details>

---

## Exercício 06: ft_arvore_libera 🟡

```
Exercício 06: ft_arvore_libera
Pasta              : ex06/
Arquivo            : ft_arvore_libera.c
Funções permitidas : free
```

Libere todos os nós da árvore e deixe `*raiz` valendo `NULL`. Se `raiz` for `NULL`, não faça nada.

```c
#include "arvore.h"

void	ft_arvore_libera(t_arvore **raiz);
```

```
ft_arvore_libera(&raiz);
raiz: NULL   (e o valgrind não acusa nenhum leak)
```

<details>
<summary>Dica</summary>

Os filhos antes do pai (pós-ordem): depois do `free` do pai, não dá mais para ler `esq` e `dir`.

</details>
