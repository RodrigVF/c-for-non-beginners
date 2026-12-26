# Shell — permissions, scripts and pipes

> Before this: read [lesson 11](../../01-exemplos/11-shell/README.en.md).

General rules for this module:
- Every script starts with `#!/bin/sh`.
- The script reads from standard input when the exercise says so. Don't ask for file names as arguments unless the exercise does.
- Test with `./run.sh <name>` (for example, `./run.sh ola`).

---

## Exercise 00: ola 🟢

```
Exercise 00: ola
Folder             : ex00/
File               : ola.sh
Allowed functions  : echo
```

Create a script `ola.sh` that prints exactly:

```
Ola, mundo C!
```

followed by a line break. The file must have the permissions `rwxr-xr-x`.

```
$> ./ola.sh
Ola, mundo C!
$> ls -l ola.sh
-rwxr-xr-x 1 you you 32 Nov 10 10:00 ola.sh
```

<details>
<summary>Hint</summary>

What's the number for `rwxr-xr-x`? Add 4 (r), 2 (w) and 1 (x) in each group of three.

</details>

---

## Exercise 01: permissoes 🟢

```
Exercise 01: permissoes
Folder             : ex01/
File               : permissoes.sh
Allowed functions  : touch, mkdir, chmod
```

Create a script that, when run with `sh permissoes.sh` in an empty folder, creates in it:

| Name | Type | Permissions |
|---|---|---|
| `publico.txt` | file | `rw-r--r--` |
| `privado.txt` | file | `rw-------` |
| `script_vazio.sh` | file | `rwxr-xr-x` |
| `pasta` | directory | `rwxr-x---` |

```
$> sh permissoes.sh
$> ls -l
drwxr-x--- 2 you you 4096 Nov 10 10:00 pasta
-rw------- 1 you you    0 Nov 10 10:00 privado.txt
-rw-r--r-- 1 you you    0 Nov 10 10:00 publico.txt
-rwxr-xr-x 1 you you    0 Nov 10 10:00 script_vazio.sh
```

<details>
<summary>Hint</summary>

`touch` accepts several names at once. Remember that the initial permissions depend on the system's `umask`; so use `chmod` on **all of them**, even the ones that already look right.

</details>

---

## Exercise 02: conta_erros 🟡

```
Exercise 02: conta_erros
Folder             : ex02/
File               : conta_erros.sh
Allowed functions  : grep
```

Create a script that reads text from **standard input** and prints how many lines contain the word `ERRO` (exactly in uppercase, anywhere in the line). If no line contains it, print `0`.

```
$> cat log.txt
INFO inicio
ERRO disco cheio
erro minusculo nao conta
INFO ERRO no meio conta
$> cat log.txt | sh conta_erros.sh
2
$> echo "tudo certo" | sh conta_erros.sh
0
```

<details>
<summary>Hint</summary>

`grep` reads from standard input when you don't pass it a file. Look at the counting options in `man grep`.

</details>

---

## Exercise 03: lista_c 🟡

```
Exercise 03: lista_c
Folder             : ex03/
File               : lista_c.sh
Allowed functions  : ls, grep, sed, cut, sort, find
```

Create a script that lists, one per line and in alphabetical order, the names of the files **in the current folder** (without entering subfolders) that end in `.c`, **without** the `.c` extension.

```
$> ls
ft.h  ft_putchar.c  ft_strlen.c  main.c  notas.txt  sub  velho.c.bak
$> sh lista_c.sh
ft_putchar
ft_strlen
main
```

`velho.c.bak` does **not** end in `.c`. The contents of `sub/` must not appear.

<details>
<summary>Hint</summary>

In `grep`, `.` means "any character" and `$` means "end of line". For a literal dot, use `\.`. To remove something from the end, look up `sed`'s `s/.../.../` command.

</details>

---

## Exercise 04: usuarios 🔴

```
Exercise 04: usuarios
Folder             : ex04/
File               : usuarios.sh
Allowed functions  : grep, cut, sort
```

The script receives on standard input lines in the format of the `/etc/passwd` file:

```
login:x:uid:gid:info:home:shell
```

Print, one per line and in alphabetical order, the **login** of each user whose shell is **exactly** `/bin/bash`.

```
$> cat contas.txt
root:x:0:0:root:/root:/bin/bash
zelia:x:1002:1002::/home/zelia:/bin/bash
ana:x:1001:1001::/home/ana:/bin/bash
bruno:x:1003:1003::/home/bruno:/bin/zsh
carla:x:1004:1004::/home/carla:/bin/bash/falso
$> cat contas.txt | sh usuarios.sh
ana
root
zelia
```

`carla` doesn't appear: their shell is not exactly `/bin/bash`.

<details>
<summary>Hint</summary>

Three commands connected by pipes: one filters the lines (watch the end of the line), another cuts out the first column (the separator is `:`), the last one sorts.

</details>
