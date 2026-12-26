# Convenção de estilo

Todo o código do material segue estas regras, e os exercícios pedem que as suas soluções também sigam. O `run.sh` não confere o estilo: isso fica com você.

## Por que um estilo tão rígido

O estilo é rígido de propósito. Ele força você a escrever cada passo por extenso e a quebrar o código em funções pequenas. Fora deste material, muitas dessas regras são opcionais (o `for`, por exemplo, é normal em C); as aulas avisam quando algo é convenção e não regra da linguagem.

## As regras

| Regra | Exemplo |
|---|---|
| Indentação com **tab** (largura 4); tab entre tipo e nome | `int	main(void)` |
| Máximo de 25 linhas por função, 80 colunas por linha | |
| Máximo de 4 parâmetros por função e 5 funções por arquivo | |
| Variáveis no início da função, uma por linha, sem inicializar na declaração, seguidas de uma linha em branco | `int	i;` ↵ ↵ `i = 0;` |
| Laços só com `while` (sem `for`, `do...while`, `switch`, `goto` nem ternário `? :`) | só `while` |
| Sem comentários **dentro** das funções | |
| `return` com parênteses | `return (0);` |
| Prefixo `ft_` e arquivo com o nome da função | `ft_putnbr.c` |
| Compilar sempre com `cc -Wall -Wextra -Werror` | |
| Sem `printf` nas funções de exercício: use `write` | `printf` só nos `main.c` de teste |
