# 02 — Exercícios

Exercícios curtos, em ordem de dificuldade, cada um com teste automático e resposta comentada.

| Módulo | Tema | Exercícios |
|---|---|---|
| [01-listas](01-listas/README.pt-BR.md) | listas ligadas | 7 |
| [02-arvores](02-arvores/README.pt-BR.md) | árvores binárias de busca | 7 |

## Como fazer cada exercício

1. Leia o enunciado **inteiro**, duas vezes.
2. Crie o arquivo dentro de `minha-versao/`, com uma pasta por exercício:
   ```
   c-alem-do-basico/minha-versao/01-listas/ex00/ft_lista_novo.c
   ```
3. Comece o arquivo com o include do header do módulo, que já tem a `struct`:
   ```c
   #include "lista.h"
   ```
4. Teste, de dentro de `c-alem-do-basico/`:
   ```bash
   ./run.sh ft_lista_novo
   ```
   O script compila com `cc -Wall -Wextra -Werror -I include` junto com `testes/ft_lista_novo/main.c`, compara a saída e roda o `valgrind`.
5. Só depois de passar (ou de travar por uns 20 minutos), abra a resposta em `03-respostas/`.

## Desenhe antes de programar

Quase todo erro com listas e árvores é uma seta trocada. Antes de escrever o código, desenhe as caixinhas e as setas no papel e simule o laço (ou a recursão) à mão com 3 nós. Depois, desenhe de novo para a lista vazia e para um nó só.

## Legenda

- **Dificuldade**: indicada ao lado do título de cada exercício (fácil, médio ou difícil).
- **Funções permitidas**: só essas funções externas podem ser usadas.
- As dicas ficam escondidas em blocos "Dica". Tente sem elas primeiro.
