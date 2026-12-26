# testes/ (tests)

One folder per exercise. These files **are not part of your solutions**: they only exist for testing.

```
testes/ft_strlen/
├── main.c          ← calls your function with several cases (may use printf)
└── esperado.txt    ← the correct output, byte by byte
testes/ola/
└── teste.sh        ← shell exercises have a test script
testes/ft_show_args/
└── teste.sh        ← so do programs: the test compiles your .c
                      alone and runs it with several arguments
```

In the program tests, the output appears between brackets, and `$` marks the end of each line (the `\n`). That way you can see empty lines and stray spaces: `[a$b$]` is "a", line break, "b", line break.

## Running

```bash
./run.sh ft_strlen                  # your version (minha-versao/)
./run.sh ft_strlen --resposta       # version from 03-respostas/
./testes/rodar_todos.sh             # all, your version
./testes/rodar_todos.sh --resposta  # all, answers
./run.sh --lista                    # available names
```

What `run.sh` checks, in order:

1. Finds the file (`ft_strlen.c`) in `minha-versao/`.
2. Compiles with `cc -Wall -Wextra -Werror -g` together with `testes/ft_strlen/main.c`.
3. Runs it (with a 5-second limit, to catch infinite loops) and detects a *segmentation fault*.
4. Compares the output with `esperado.txt` and shows the difference (`-` expected, `+` your output).
5. If your file uses `malloc`: runs `valgrind` and reports leaks and invalid accesses.

The script's messages are in Portuguese: `OK` means it passed, `ERRO` means it failed and `AVISO` is a warning.

## Why `setbuf(stdout, NULL)` in the `main.c` files?

`printf` doesn't write right away: it collects the text in a buffer and writes it later. `write`, on the other hand, writes immediately. Mixing the two, the output may come out in the wrong order (especially when it goes to a file or a pipe, as in `run.sh`). `setbuf(stdout, NULL)` turns off `printf`'s buffer and keeps the right order.

## Writing your own tests

Always do this: outside this material, nobody will hand you ready-made tests. Template:

```c
#include <stdio.h>

int	ft_strlen(char *str);

int	main(void)
{
	printf("%d\n", ft_strlen("abc"));
	printf("%d\n", ft_strlen(""));
	return (0);
}
```

```bash
cc -Wall -Wextra -Werror ft_strlen.c main.c && ./a.out
```

Think of the edge cases: empty string, one character, negatives, zero, `INT_MIN`, `INT_MAX`.
