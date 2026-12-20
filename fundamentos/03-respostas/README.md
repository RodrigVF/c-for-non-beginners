# 03 — Respostas

> Abra só **depois** de tentar. O aprendizado está no tempo que você passa travado. Uma boa regra: 20 minutos de tentativa real (incluindo testar e ler o erro) antes de olhar.

Cada pasta tem a solução (`.c` ou `.sh`, seguindo a convenção de estilo) e um `README.md` com: raciocínio passo a passo, erros comuns, casos extremos e como testar. Os de `malloc` mostram como conferir leaks com o `valgrind`.

| Módulo | Respostas |
|---|---|
| 01-shell | [ex00 ola](01-shell/ex00/) · [ex01 permissoes](01-shell/ex01/) · [ex02 conta_erros](01-shell/ex02/) · [ex03 lista_c](01-shell/ex03/) · [ex04 usuarios](01-shell/ex04/) |
| básico | [ex00 ft_putchar](02-basico/ex00/) · [ex01 ft_print_alphabet](02-basico/ex01/) · [ex02 ft_print_numbers](02-basico/ex02/) · [ex03 ft_is_negative](02-basico/ex03/) · [ex04 ft_putstr](02-basico/ex04/) · [ex05 ft_strlen](02-basico/ex05/) · [ex06 ft_putnbr](02-basico/ex06/) |
| ponteiros | [ex00 ft_swap](03-ponteiros/ex00/) · [ex01 ft_div_mod](03-ponteiros/ex01/) · [ex02 ft_ultimate_div_mod](03-ponteiros/ex02/) |
| strings | [ex00 ft_strcpy](04-strings/ex00/) · [ex01 ft_strcmp](04-strings/ex01/) · [ex02 ft_strrev](04-strings/ex02/) · [ex03 ft_str_is_numeric](04-strings/ex03/) · [ex04 ft_strcat](04-strings/ex04/) |
| memória | [ex00 ft_strdup](05-memoria/ex00/) · [ex01 ft_range](05-memoria/ex01/) · [ex02 ft_strjoin](05-memoria/ex02/) |
| recursão | [ex00 ft_factorial](06-recursao/ex00/) · [ex01 ft_power](06-recursao/ex01/) |
| programas | [ex00 ft_show_name](07-programas/ex00/) · [ex01 ft_show_args](07-programas/ex01/) · [ex02 ft_rev_args](07-programas/ex02/) · [ex03 ft_sort_args](07-programas/ex03/) |
| desafios | [ex00 ft_strncmp](08-desafios/ex00/) · [ex01 ft_putnbr_base](08-desafios/ex01/) · [ex02 ft_split](08-desafios/ex02/) |
| simulados (novos) | [ft_print_reverse_alphabet](simulados/ft_print_reverse_alphabet/) · [ft_str_is_alpha](simulados/ft_str_is_alpha/) · [ft_atoi](simulados/ft_atoi/) · [ft_last_arg](simulados/ft_last_arg/) |

Os outros exercícios dos simulados usam as respostas dos módulos acima.

Para conferir que todas as respostas passam:

```bash
./testes/rodar_todos.sh --resposta
```
