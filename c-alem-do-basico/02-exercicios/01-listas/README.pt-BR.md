# Listas ligadas

> Antes: aula [04](../../01-exemplos/04-listas-ligadas/README.pt-BR.md).

Regras deste módulo:
- O tipo e os protótipos estão em [`include/lista.h`](../../include/lista.h). Inclua com `#include "lista.h"` e **não** copie a `struct` para o seu arquivo.
- Não escreva `main`: o teste em `testes/` tem a sua.
- O `run.sh` roda o `valgrind` em todos os exercícios: leak, acesso a memória liberada ou leitura de lixo contam como erro.
- Cada exercício é independente: o teste monta as listas sozinho, sem usar as suas outras funções.

Para compilar à mão, diga onde está o header com `-I`:

```bash
cc -Wall -Wextra -Werror -I include minha-versao/01-listas/ex00/ft_lista_novo.c testes/ft_lista_novo/main.c
```

---

## Exercício 00: ft_lista_novo 🟢

```
Exercício 00: ft_lista_novo
Pasta              : ex00/
Arquivo            : ft_lista_novo.c
Funções permitidas : malloc
```

Aloque um nó novo com `valor` e `prox` igual a `NULL`, e devolva o endereço dele. Se o `malloc` falhar, devolva `NULL`.

```c
#include "lista.h"

t_no	*ft_lista_novo(int valor);
```

```
ft_lista_novo(42)   →   [42] ──> NULL
```

<details>
<summary>Dica</summary>

`malloc(sizeof(t_no))`. Os dois campos precisam ser preenchidos: o `malloc` não zera nada.

</details>

---

## Exercício 01: ft_lista_add_inicio 🟢

```
Exercício 01: ft_lista_add_inicio
Pasta              : ex01/
Arquivo            : ft_lista_add_inicio.c
Funções permitidas : nenhuma
```

Coloque o nó `novo` no **início** da lista. Depois da chamada, `*lista` aponta para `novo`. Se `lista` ou `novo` for `NULL`, não faça nada.

```c
#include "lista.h"

void	ft_lista_add_inicio(t_no **lista, t_no *novo);
```

```
lista: [2] ──> [3] ──> NULL
ft_lista_add_inicio(&lista, ft_lista_novo(1));
lista: [1] ──> [2] ──> [3] ──> NULL
```

<details>
<summary>Dica</summary>

Dois passos, e a ordem importa: primeiro ligue o novo ao antigo primeiro, depois mude o início.

</details>

---

## Exercício 02: ft_lista_tamanho 🟢

```
Exercício 02: ft_lista_tamanho
Pasta              : ex02/
Arquivo            : ft_lista_tamanho.c
Funções permitidas : nenhuma
```

Devolva quantos nós a lista tem. A lista vazia (`NULL`) tem 0.

```c
#include "lista.h"

int	ft_lista_tamanho(t_no *lista);
```

```
[1] ──> [2] ──> [3] ──> NULL   →   3
NULL                          →   0
```

<details>
<summary>Dica</summary>

O laço clássico de percorrer, com um contador.

</details>

---

## Exercício 03: ft_lista_add_fim 🟡

```
Exercício 03: ft_lista_add_fim
Pasta              : ex03/
Arquivo            : ft_lista_add_fim.c
Funções permitidas : nenhuma
```

Coloque o nó `novo` no **fim** da lista. Se a lista estiver vazia, `novo` vira o primeiro. Se `lista` ou `novo` for `NULL`, não faça nada.

```c
#include "lista.h"

void	ft_lista_add_fim(t_no **lista, t_no *novo);
```

```
lista: [1] ──> [2] ──> NULL
ft_lista_add_fim(&lista, ft_lista_novo(3));
lista: [1] ──> [2] ──> [3] ──> NULL
```

<details>
<summary>Dica</summary>

Ande até o nó cujo `prox` é `NULL` (o último) e ligue o novo nele. A lista vazia é um caso à parte: aí quem muda é o `*lista`.

</details>

---

## Exercício 04: ft_lista_libera 🟡

```
Exercício 04: ft_lista_libera
Pasta              : ex04/
Arquivo            : ft_lista_libera.c
Funções permitidas : free
```

Libere todos os nós da lista e deixe `*lista` valendo `NULL`. Se `lista` for `NULL`, não faça nada.

```c
#include "lista.h"

void	ft_lista_libera(t_no **lista);
```

```
lista: [1] ──> [2] ──> [3] ──> NULL
ft_lista_libera(&lista);
lista: NULL   (e o valgrind não acusa nenhum leak)
```

<details>
<summary>Dica</summary>

Antes do `free`, guarde o endereço do próximo. Depois do `free`, o nó não pode mais ser lido.

</details>

---

## Exercício 05: ft_lista_inverte 🔴

```
Exercício 05: ft_lista_inverte
Pasta              : ex05/
Arquivo            : ft_lista_inverte.c
Funções permitidas : nenhuma
```

Inverta a ordem da lista **mudando os ponteiros** (sem criar nem liberar nós e sem trocar os valores). No fim, `*lista` aponta para o antigo último nó. Se `lista` for `NULL`, não faça nada.

```c
#include "lista.h"

void	ft_lista_inverte(t_no **lista);
```

```
[1] ──> [2] ──> [3] ──> NULL   →   [3] ──> [2] ──> [1] ──> NULL
```

<details>
<summary>Dica</summary>

Três ponteiros: `anterior`, `atual` e `seguinte`. Em cada passo, faça o `atual` apontar para o `anterior`.

</details>

---

## Exercício 06: ft_lista_remove_valor 🔴

```
Exercício 06: ft_lista_remove_valor
Pasta              : ex06/
Arquivo            : ft_lista_remove_valor.c
Funções permitidas : free
```

Remova da lista **todos** os nós com `valor`, liberando cada um, e mantenha o resto ligado. Se `lista` for `NULL`, não faça nada.

```c
#include "lista.h"

void	ft_lista_remove_valor(t_no **lista, int valor);
```

```
[1] ──> [2] ──> [1] ──> [3] ──> NULL,  valor 1   →   [2] ──> [3] ──> NULL
[7] ──> [7] ──> NULL,              valor 7   →   NULL
```

<details>
<summary>Dica</summary>

O jeito curto: ande com um `t_no **` que aponta para "o ponteiro que chega no nó atual" (primeiro o `*lista`, depois o `prox` de cada nó). Assim remover o primeiro nó e remover do meio viram o mesmo código.

</details>
