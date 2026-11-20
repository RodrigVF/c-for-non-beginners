# Comandos `man` úteis na prova

> ⚠️ Se o `man` estará disponível na prova, e em qual sistema, depende das regras do exame. Confirme com a 42SP.
> Todas as páginas abaixo foram conferidas num Ubuntu (WSL) com o pacote `manpages-dev` instalado (aula [11](../../01-exemplos/11-shell/)).

## O mais útil na prova

| Comando | Para quê |
|---|---|
| `man 7 ascii` | **A mais útil.** Tabela ASCII completa: `'0'` = 48, `'A'` = 65, `'a'` = 97. Serve para `ft_atoi`, `ft_str_is_alpha`, maiúscula/minúscula, `ft_putnbr_base` |
| `man 2 write` | Ordem dos parâmetros (`fd`, `buf`, `count`) e o `#include <unistd.h>` |
| `man 3 malloc` | Protótipo, `#include <stdlib.h>`, retorno `NULL` em caso de falha. Mostra também o `free` |

## Para "reproduzir o comportamento de..."

Quando o enunciado pede uma função igual à original, o `man` mostra exatamente o que ela devolve e como trata os casos extremos:

| Comando | O que confirmar |
|---|---|
| `man 3 strlen` | retorno sem contar o `'\0'` |
| `man 3 strcpy` | devolve `dest`. A mesma página traz o `strncpy` |
| `man 3 strcmp` | devolve negativo, zero ou positivo. A mesma página traz o `strncmp` |
| `man 3 strcat` | devolve `dest`. A mesma página traz o `strncat` |
| `man 3 strdup` | aloca com `malloc`, devolve `NULL` se falhar |
| `man 3 strstr` | procura uma string dentro de outra |
| `man 3 atoi` | conversão de texto para número |
| `man 3 isalpha` | a página traz também `isdigit`, `isalnum`, `isspace`, `isprint` etc.: ótimo para lembrar quais caracteres contam como "espaço" (`\t \n \v \f \r` e o espaço) |
| `man 3 toupper` | maiúscula e minúscula (a mesma página traz o `tolower`) |

## Compilação e erros

| Comando | Para quê |
|---|---|
| `man gcc` | tudo sobre as flags. É enorme: use a busca (`/Wextra`) |
| `man valgrind` | opções como `--leak-check=full` |

## Como navegar no `man`

| Tecla ou comando | Faz |
|---|---|
| `/palavra` | busca na página |
| `n` / `N` | próxima / anterior ocorrência |
| `q` | sai |
| `man -k palavra` | procura páginas pelo assunto (ex.: `man -k compare`) |
| `man 3 printf` × `man printf` | o número da seção importa: sem o `3`, abre o **comando** `printf` do shell, não a função C |

## `INT_MAX` e `INT_MIN`

Não há página de `man` para o `limits.h` num Ubuntu padrão. Para ver os valores:

```bash
grep -E "define INT_(MAX|MIN)" /usr/include/limits.h
```

Mais fácil ainda é decorar os dois: `INT_MAX = 2147483647` e `INT_MIN = -2147483648`.

## Dica de prova

O `man` mostra o protótipo e o comportamento, mas não substitui saber escrever a função. Use-o para tirar dúvidas pontuais ("o `strcmp` devolve a diferença ou só −1/1?"), não para aprender na hora.

Treine usando o `man` durante os [simulados](README.md): assim, na prova, você já sabe onde está cada informação.
