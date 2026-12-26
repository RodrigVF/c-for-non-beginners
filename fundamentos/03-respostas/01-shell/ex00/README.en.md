# Answer — shell/ex00: ola

## Solution

```sh
#!/bin/sh
echo "Ola, mundo C!"
```

File: [`ola.sh`](ola.sh)

And the permissions:

```bash
chmod 755 ola.sh
```

## Reasoning

1. `#!/bin/sh` (the *shebang*) tells the system which program should run the file when you type `./ola.sh`.
2. `echo` prints the text and already adds the line break.
3. `rwxr-xr-x` → `rwx` = 4+2+1 = **7**, `r-x` = 4+0+1 = **5**, `r-x` = **5** → `755`.

## Common mistakes

- Forgetting `chmod`: `./ola.sh` answers `Permission denied`.
- Different text (`Olá`, no comma, no `!`, a stray space). Automated checking compares **byte by byte**.
- Using `echo -n` and losing the line break.
- Writing the file on Windows (outside WSL): line breaks become `\r\n` and the shell complains about `/bin/sh^M`. Create the files inside Linux.

## How to test

```bash
./run.sh ola
ls -l minha-versao/01-shell/ex00/ola.sh
```
