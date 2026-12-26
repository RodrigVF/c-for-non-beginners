# Answer — shell/ex01: permissoes

## Solution

```sh
#!/bin/sh
touch publico.txt privado.txt script_vazio.sh
mkdir -p pasta
chmod 644 publico.txt
chmod 600 privado.txt
chmod 755 script_vazio.sh
chmod 750 pasta
```

File: [`permissoes.sh`](permissoes.sh)

## Reasoning

1. `touch` creates all three files at once; `mkdir -p` creates the folder (`-p` doesn't complain if it already exists).
2. Convert each permission:

| Target | Symbolic | Digits | Number |
|---|---|---|---|
| `publico.txt` | `rw-r--r--` | 6 4 4 | `644` |
| `privado.txt` | `rw-------` | 6 0 0 | `600` |
| `script_vazio.sh` | `rwxr-xr-x` | 7 5 5 | `755` |
| `pasta` | `rwxr-x---` | 7 5 0 | `750` |

3. Use `chmod` on all of them. A new file's initial permissions depend on the `umask` (usually `022`, which gives `644` for files and `755` for folders), and it varies from machine to machine. Never rely on it.

## Common mistakes

- Trusting the default and not running `chmod` on `publico.txt`: it works on your machine and breaks on another.
- Mixing up the order: the first digit is the **owner**, then group, then others.
- Forgetting that, on a folder, `x` means "being able to enter" (`cd`).

## Edge cases

- Running it twice in the same folder: `touch` and `mkdir -p` don't fail, and `chmod` applies again. The result is the same.

## How to test

```bash
./run.sh permissoes
```

The test runs your script in an empty temporary folder and checks each permission with `stat -c %a`.
