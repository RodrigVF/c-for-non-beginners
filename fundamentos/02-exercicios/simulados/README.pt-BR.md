# Simulados cronometrados

Treinos com tempo marcado, para praticar escrever código sob pressão e sem consulta, como numa prova ou entrevista técnica.

> Antes de simular, veja os [comandos `man` úteis para C](../comandos-man.pt-BR.md).

## Como simular

1. Escolha um simulado e marque o tempo sugerido num cronômetro.
2. **Sem internet, sem anotações, sem abrir `01-exemplos/` nem `03-respostas/`.** Só o terminal, o editor e o `man`.
3. Faça os exercícios **na ordem**. A dificuldade sobe a cada nível; não pule.
4. Escreva em `minha-versao/simulados/` (qualquer subpasta serve) e só rode `./run.sh <nome>` quando achar que terminou o exercício. Trate cada execução como uma tentativa: se falhar, anote e corrija, mas conte quantas tentativas usou.
5. No fim, compare com `03-respostas/` e anote o que errou.

> Dica: testar sem `run.sh` faz parte do treino. Escreva seu próprio `main.c` rapidinho para cada função; fora deste material, ninguém vai te dar os testes prontos.

| Simulado | Tempo | Exercícios |
|---|---|---|
| [Simulado 01](simulado-01.pt-BR.md) | 30 min | `ft_print_reverse_alphabet`, `ft_strlen`, `ft_swap`, `ft_strrev` |
| [Simulado 02](simulado-02.pt-BR.md) | 40 min | `ft_str_is_alpha`, `ft_strcmp`, `ft_putnbr`, `ft_range` |
| [Simulado 03](simulado-03.pt-BR.md) | 45 min | `ft_power`, `ft_strdup`, `ft_atoi`, `ft_strjoin` |
| [Simulado 04](simulado-04.pt-BR.md) | 40 min | só programas: `ft_last_arg`, `ft_show_args`, `ft_rev_args`, `ft_sort_args` |

Os exercícios novos (que não estão nos módulos) são `ft_print_reverse_alphabet`, `ft_str_is_alpha`, `ft_atoi` e `ft_last_arg`. As respostas deles estão em [`03-respostas/simulados/`](../../03-respostas/simulados/).
