# 7-day plan

The site organizes the material by **topic**. This plan says **how much** to do per day, for those who want a pace.

The pace assumes **3 to 5 hours a day**. If you fall behind one day, don't skip: the lessons build on each other. Days 6 and 7 have slack for catching up.

## Day 1 — The program, compilation and the terminal
- Lessons: [01 Anatomy](01-exemplos/01-anatomia/README.en.md), [02 Compilation](01-exemplos/02-compilacao/README.en.md), [03 Types](01-exemplos/03-tipos/README.en.md), [11 Shell](01-exemplos/11-shell/README.en.md)
- Exercises: shell ex00, ex01, ex02 · basics ex00 (`ft_putchar`), ex01, ex02
- Goal: compile without thinking about the flags and get around the terminal without a mouse.

## Day 2 — Control flow, functions and git
- Lessons: [04 Operators](01-exemplos/04-operadores/README.en.md), [05 if/while](01-exemplos/05-if-while/README.en.md), [06 Functions](01-exemplos/06-funcoes/README.en.md), [12 Git](01-exemplos/12-git/README.en.md)
- Exercises: basics ex03 (`ft_is_negative`), ex04 (`ft_putstr`), ex05 (`ft_strlen`) · shell ex03, ex04
- Extra: set up the practice repository from lesson 12 and store the basics exercises in it, in `ex00/`, `ex01/`...

## Day 3 — Strings and errors
- Lessons: [07 Arrays and strings](01-exemplos/07-arrays-strings/README.en.md), [13 Errors](01-exemplos/13-erros/README.en.md), [10 Recursion](01-exemplos/10-recursao/README.en.md) (short; `ft_putnbr` needs it), [15 gdb](01-exemplos/15-gdb/README.en.md) (you can already do example 1; example 2 uses `argv`, from lesson 14)
- Exercises: basics ex06 (`ft_putnbr`, with INT_MIN) · strings ex00 (`ft_strcpy`), ex03 (`ft_str_is_numeric`)
- Goal: understand why every string function is "walk until the `'\0'`".

## Day 4 — Pointers (the most important day)
- Lesson: [08 Pointers](01-exemplos/08-ponteiros/README.en.md) (read it twice, draw on paper)
- Exercises: all of pointers (`ft_swap`, `ft_div_mod`, `ft_ultimate_div_mod`) · strings ex01 (`ft_strcmp`), ex02 (`ft_strrev`), ex04 (`ft_strcat`)

## Day 5 — Dynamic memory + first mock exam
- Lesson: [09 malloc/free/valgrind](01-exemplos/09-malloc/README.en.md)
- Exercises: all of memory (`ft_strdup`, `ft_range`, `ft_strjoin`)
- Mock exam: [Mock exam 01](02-exercicios/simulados/simulado-01.en.md) (30 min, no notes)

## Day 6 — Recursion, programs + second mock exam
- Reread lesson [10 Recursion](01-exemplos/10-recursao/README.en.md) (read on day 3)
- Lesson: [14 argc and argv](01-exemplos/14-argc-argv/README.en.md) (programs that take arguments)
- Exercises: all of recursion (`ft_factorial`, `ft_power`) · all of programs (`ft_show_name`, `ft_show_args`, `ft_rev_args`, `ft_sort_args`)
- Mock exam: [Mock exam 02](02-exercicios/simulados/simulado-02.en.md) (40 min)
- Redo, from scratch and without looking, the exercises you got wrong so far.

## Day 7 — Last mock exams and review
- Mock exams: [Mock exam 03](02-exercicios/simulados/simulado-03.en.md) (45 min) and [Mock exam 04](02-exercicios/simulados/simulado-04.en.md) (40 min, programs only)
- Rewrite from memory, in new files: `ft_putnbr`, `ft_strcmp`, `ft_strdup`, `ft_strjoin`, `ft_atoi`.
- Answer the **Check yourself** questions from all the lessons again, without opening the answers. On the site, **Quick review** gathers them all into flashcards (you can shuffle them).
- Run `./testes/rodar_todos.sh` and get everything green.

## If you have time left
- [Challenges](02-exercicios/08-desafios/README.en.md) (`ft_strncmp`, `ft_putnbr_base`, `ft_split`). They are harder and combine everything you've seen.
- Start the [C Beyond the Basics](../c-alem-do-basico/README.en.md) track: your own headers, `struct` and `Makefile`.

## Study tips

- **Read the whole exercise.** A wrong file name or prototype makes the test fail even if the logic is right.
- **Test with your own `main.c`**, with edge cases, before looking at the answer.
- **Explain it to someone.** Explaining pointers to another person is the best way to learn pointers.
- `man` is your friend: `man 2 write`, `man 3 malloc`, `man ascii`. See the [useful `man` commands for C](02-exercicios/comandos-man.en.md).
