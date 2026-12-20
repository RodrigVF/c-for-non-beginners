# C além do básico

Esta trilha continua de onde a trilha [Fundamentos de C](../fundamentos/) para. Primeiro, como **organizar** um programa em C de verdade; depois, as duas estruturas de dados que aparecem em todo lugar: **listas ligadas** e **árvores binárias**.

| # | Aula | Ideia |
|---|---|---|
| 01 | [Seus próprios headers e vários arquivos](01-exemplos/01-headers-e-arquivos/) | separar o código em `.c` e `.h` |
| 02 | [`struct` e `typedef`](01-exemplos/02-struct-typedef/) | agrupar dados e criar seus próprios tipos |
| 03 | [`Makefile`](01-exemplos/03-makefile/) | compilar tudo com um comando, sem recompilar à toa |
| 04 | [Listas ligadas](01-exemplos/04-listas-ligadas/) | nós ligados por ponteiros, `t_no **` |
| 05 | [Árvores binárias de busca](01-exemplos/05-arvores-binarias/) | inserir, buscar, percorrer e liberar com recursão |

E exercícios com teste automático e resposta comentada:

| Módulo | Exercícios |
|---|---|
| [Listas ligadas](02-exercicios/01-listas/) | 7: criar, inserir no início e no fim, contar, liberar, inverter, remover |
| [Árvores binárias de busca](02-exercicios/02-arvores/) | 7: criar, inserir, buscar, contar, altura, percurso em ordem, liberar |

**Pré-requisitos:** as aulas de [compilação](../fundamentos/01-exemplos/02-compilacao/), [ponteiros](../fundamentos/01-exemplos/08-ponteiros/), [`malloc`](../fundamentos/01-exemplos/09-malloc/) e [recursão](../fundamentos/01-exemplos/10-recursao/) da trilha Fundamentos de C.

## Ordem sugerida

1. Aulas 01 a 03: organizar o código.
2. Aula 04 e os exercícios de [listas](02-exercicios/01-listas/).
3. Aula 05 e os exercícios de [árvores](02-exercicios/02-arvores/).

## Como rodar os exemplos

Cada aula tem uma pasta `exemplo/` com um mini-projeto. Entre nela e siga o comando da aula. Por exemplo:

```bash
cd c-alem-do-basico/01-exemplos/02-struct-typedef/exemplo
cc -Wall -Wextra -Werror main.c ponto.c
./a.out
```

## Como testar os exercícios

Escreva as suas soluções em [`minha-versao/`](minha-versao/) e rode, de dentro de `c-alem-do-basico/`:

```bash
./run.sh ft_lista_novo              # a sua versão
./run.sh ft_lista_novo --resposta   # a resposta do repositório
./testes/rodar_todos.sh             # todos os exercícios
```

Veja [como os testes funcionam](testes/).

Todo o código segue a mesma convenção de estilo da trilha Fundamentos de C.
