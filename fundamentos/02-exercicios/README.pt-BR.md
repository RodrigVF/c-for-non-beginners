# 02 — Exercícios

Exercícios curtos, em ordem de dificuldade, cada um com teste automático e resposta comentada. Os nomes de algumas funções (como `ft_putchar` e `ft_strlen`) são clássicos de C; os textos e exemplos foram escritos para este repositório.

## Módulos (em ordem)

| Módulo | Tema | Exercícios |
|---|---|---|
| [01-shell](01-shell/README.pt-BR.md) | permissões, scripts, `grep`, pipes | 5 |
| [02-basico](02-basico/README.pt-BR.md) | `write`, laços, `char`, `ft_putnbr` | 7 |
| [03-ponteiros](03-ponteiros/README.pt-BR.md) | `ft_swap`, `ft_div_mod` | 3 |
| [04-strings](04-strings/README.pt-BR.md) | cópia, comparação, inversão | 5 |
| [05-memoria](05-memoria/README.pt-BR.md) | `malloc` | 3 |
| [06-recursao](06-recursao/README.pt-BR.md) | fatorial, potência | 2 |
| [07-programas](07-programas/README.pt-BR.md) | programas com `argc`/`argv` | 4 |
| [08-desafios](08-desafios/README.pt-BR.md) | `ft_strncmp`, `ft_putnbr_base`, `ft_split` (extra, mais difícil) | 3 |
| [simulados](simulados/README.pt-BR.md) | 4 simulados cronometrados | — |

E uma página de apoio: [comandos `man` úteis para C](comandos-man.pt-BR.md).

## Como fazer cada exercício

1. Leia o enunciado **inteiro**, duas vezes. Muita gente erra por não ler um detalhe.
2. Crie o arquivo dentro de `minha-versao/`, com uma pasta por exercício:
   ```
   fundamentos/minha-versao/02-basico/ex00/ft_putchar.c
   ```
3. Teste:
   ```bash
   ./run.sh ft_putchar
   ```
   O script compila com `cc -Wall -Wextra -Werror` junto com `testes/ft_putchar/main.c`, compara a saída e roda o `valgrind` (se houver `malloc`).
4. Só depois de passar (ou de travar por uns 20 minutos), abra a resposta em `03-respostas/`.

## Legenda

- **Dificuldade**: indicada ao lado do título de cada exercício (fácil, médio ou difícil).
- **Funções permitidas**: só essas funções externas podem ser usadas. Usar outra (como `printf` ou `strlen`) tira o sentido do exercício, que é escrever a função você mesmo.
- As dicas ficam escondidas em blocos "Dica". Tente sem elas primeiro.
