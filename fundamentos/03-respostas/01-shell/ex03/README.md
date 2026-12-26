# Answer — shell/ex03: lista_c

## Solution

```sh
#!/bin/sh
ls -1 | grep '\.c$' | sed 's/\.c$//'
```

File: [`lista_c.sh`](lista_c.sh)

## Reasoning

1. `ls -1` lists the current folder, **one name per line** and already in alphabetical order. Without `-R`, it doesn't enter subfolders.
2. `grep '\.c$'`: only lines that end (`$`) in `.c`. `\.` is a literal dot; without the backslash, `.` matches any character.
3. `sed 's/\.c$//'`: replaces the `.c` at the end with nothing.

The single quotes keep the shell from touching the `\` and the `$` before `grep` and `sed` see the text.

## Common mistakes

- `grep .c`: matches `velho.c.bak`, `notas.txt`... anything with "one character followed by c".
- `grep '\.c'` without `$`: matches `velho.c.bak`.
- `ls *.c`: if there is no `.c` file, the shell passes the text `*.c` literally and `ls` gives an error. And a **folder** called `something.c` would have its contents listed.
- `find . -name '*.c'`: enters subfolders (it would need `-maxdepth 1`) and returns `./main.c`, in no guaranteed order.

## Edge cases

- Folder without `.c` files: prints nothing.
- The order of `ls` depends on the system's language (`LC_ALL`). The test sets `LC_ALL=C` to be predictable.

## How to test

```bash
./run.sh lista_c
```
