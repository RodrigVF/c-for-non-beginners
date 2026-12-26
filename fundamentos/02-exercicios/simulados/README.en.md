# Timed mock exams

Timed practice sessions, to train writing code under pressure and without notes, as in an exam or a technical interview.

> Before you start, look at the [useful `man` commands for C](../comandos-man.en.md).

## How to do a mock exam

1. Pick a mock exam and set the suggested time on a timer.
2. **No internet, no notes, no opening `01-exemplos/` or `03-respostas/`.** Only the terminal, the editor and `man`.
3. Do the exercises **in order**. The difficulty goes up with each level; don't skip.
4. Write in `minha-versao/simulados/` (any subfolder works) and only run `./run.sh <name>` when you think you've finished the exercise. Treat each run as an attempt: if it fails, note it and fix it, but count how many attempts you used.
5. At the end, compare with `03-respostas/` and write down what you got wrong.

> Tip: testing without `run.sh` is part of the training. Quickly write your own `main.c` for each function; outside this material, nobody will hand you ready-made tests.

| Mock exam | Time | Exercises |
|---|---|---|
| [Mock exam 01](simulado-01.en.md) | 30 min | `ft_print_reverse_alphabet`, `ft_strlen`, `ft_swap`, `ft_strrev` |
| [Mock exam 02](simulado-02.en.md) | 40 min | `ft_str_is_alpha`, `ft_strcmp`, `ft_putnbr`, `ft_range` |
| [Mock exam 03](simulado-03.en.md) | 45 min | `ft_power`, `ft_strdup`, `ft_atoi`, `ft_strjoin` |
| [Mock exam 04](simulado-04.en.md) | 40 min | programs only: `ft_last_arg`, `ft_show_args`, `ft_rev_args`, `ft_sort_args` |

The new exercises (not in the modules) are `ft_print_reverse_alphabet`, `ft_str_is_alpha`, `ft_atoi` and `ft_last_arg`. Their answers are in [`03-respostas/simulados/`](../../03-respostas/simulados/).
