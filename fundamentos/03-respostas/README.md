# 03 — Answers

> Open them only **after** trying. The learning is in the time you spend stuck. A good rule: 20 minutes of real effort (including testing and reading the error) before looking.

Each folder has the solution (`.c` or `.sh`, following the style guide) and a `README.md` with: step-by-step reasoning, common mistakes, edge cases and how to test. The `malloc` ones show how to check for leaks with `valgrind`.

| Module | Answers |
|---|---|
| 01-shell | [ex00 ola](01-shell/ex00/) · [ex01 permissoes](01-shell/ex01/) · [ex02 conta_erros](01-shell/ex02/) · [ex03 lista_c](01-shell/ex03/) · [ex04 usuarios](01-shell/ex04/) |
| basics | [ex00 ft_putchar](02-basico/ex00/) · [ex01 ft_print_alphabet](02-basico/ex01/) · [ex02 ft_print_numbers](02-basico/ex02/) · [ex03 ft_is_negative](02-basico/ex03/) · [ex04 ft_putstr](02-basico/ex04/) · [ex05 ft_strlen](02-basico/ex05/) · [ex06 ft_putnbr](02-basico/ex06/) |
| pointers | [ex00 ft_swap](03-ponteiros/ex00/) · [ex01 ft_div_mod](03-ponteiros/ex01/) · [ex02 ft_ultimate_div_mod](03-ponteiros/ex02/) |
| strings | [ex00 ft_strcpy](04-strings/ex00/) · [ex01 ft_strcmp](04-strings/ex01/) · [ex02 ft_strrev](04-strings/ex02/) · [ex03 ft_str_is_numeric](04-strings/ex03/) · [ex04 ft_strcat](04-strings/ex04/) |
| memory | [ex00 ft_strdup](05-memoria/ex00/) · [ex01 ft_range](05-memoria/ex01/) · [ex02 ft_strjoin](05-memoria/ex02/) |
| recursion | [ex00 ft_factorial](06-recursao/ex00/) · [ex01 ft_power](06-recursao/ex01/) |
| programs | [ex00 ft_show_name](07-programas/ex00/) · [ex01 ft_show_args](07-programas/ex01/) · [ex02 ft_rev_args](07-programas/ex02/) · [ex03 ft_sort_args](07-programas/ex03/) |
| challenges | [ex00 ft_strncmp](08-desafios/ex00/) · [ex01 ft_putnbr_base](08-desafios/ex01/) · [ex02 ft_split](08-desafios/ex02/) |
| mock exams (new ones) | [ft_print_reverse_alphabet](simulados/ft_print_reverse_alphabet/) · [ft_str_is_alpha](simulados/ft_str_is_alpha/) · [ft_atoi](simulados/ft_atoi/) · [ft_last_arg](simulados/ft_last_arg/) |

The other mock exam exercises use the answers from the modules above.

To check that all the answers pass:

```bash
./testes/rodar_todos.sh --resposta
```
