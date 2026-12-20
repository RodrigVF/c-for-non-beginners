# C além do básico

Continua de onde a trilha [Fundamentos de C](../fundamentos/) para: como **organizar** um programa em C de verdade e as duas estruturas de dados que aparecem em todo lugar, **listas ligadas** e **árvores binárias**. São 5 aulas e 14 exercícios com teste automático e resposta comentada.

## Antes de começar

1. **Pré-requisitos:** as aulas de [ponteiros](../fundamentos/01-exemplos/08-ponteiros/), [`malloc`](../fundamentos/01-exemplos/09-malloc/) e [recursão](../fundamentos/01-exemplos/10-recursao/) da trilha Fundamentos de C. Sem elas, listas e árvores não fazem sentido.
2. **Siga os assuntos em ordem.** Cada assunto traz a aula e, logo depois, os exercícios.
3. **Escreva as soluções em `minha-versao/` e teste**, de dentro de `c-alem-do-basico/`:
   ```bash
   ./run.sh ft_lista_novo
   ```
   O `valgrind` roda em **todos** os exercícios: um nó esquecido sem `free` conta como erro.
4. **Comece cada arquivo com o header do módulo** (`#include "lista.h"` ou `#include "arvore.h"`). A `struct` já está em [`include/`](include/); não a copie.
5. **Desenhe antes de programar.** Quase todo erro com listas e árvores é uma seta trocada: simule no papel com 3 nós, com a lista vazia e com um nó só.

<!-- so-github -->
## Assuntos

1. **Organizando o código:** aulas [01 headers e vários arquivos](01-exemplos/01-headers-e-arquivos/), [02 `struct` e `typedef`](01-exemplos/02-struct-typedef/), [03 `Makefile`](01-exemplos/03-makefile/)
2. **Listas ligadas:** aula [04](01-exemplos/04-listas-ligadas/) · [7 exercícios](02-exercicios/01-listas/)
3. **Árvores binárias:** aula [05](01-exemplos/05-arvores-binarias/) · [7 exercícios](02-exercicios/02-arvores/)

Veja também [como os testes funcionam](testes/).
<!-- /so-github -->
