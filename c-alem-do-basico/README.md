# C além do básico

Esta trilha continua de onde a trilha [Fundamentos de C](../fundamentos/) para. São três aulas curtas sobre como **organizar** um programa em C de verdade:

| # | Aula | Ideia |
|---|---|---|
| 01 | [Seus próprios headers e vários arquivos](01-headers-e-arquivos/) | separar o código em `.c` e `.h` |
| 02 | [`struct` e `typedef`](02-struct-typedef/) | agrupar dados e criar seus próprios tipos |
| 03 | [`Makefile`](03-makefile/) | compilar tudo com um comando, sem recompilar à toa |

**Pré-requisitos:** as aulas de [compilação](../fundamentos/01-exemplos/02-compilacao/) e de [ponteiros](../fundamentos/01-exemplos/08-ponteiros/) da trilha Fundamentos de C.

Esses assuntos aparecem o tempo todo em projetos de C de verdade.

## Como rodar os exemplos

Cada aula tem uma pasta `exemplo/` com um mini-projeto. Entre nela e siga o comando da aula. Por exemplo:

```bash
cd c-alem-do-basico/02-struct-typedef/exemplo
cc -Wall -Wextra -Werror main.c ponto.c
./a.out
```

Todo o código segue a mesma convenção de estilo da trilha Fundamentos de C.
