# Answer — shell/ex04: usuarios

## Solution

```sh
#!/bin/sh
grep ':/bin/bash$' | cut -d ':' -f 1 | sort
```

File: [`usuarios.sh`](usuarios.sh)

## Reasoning

A 3-step pipeline, with each command doing one thing:

```
input ──> grep (filters lines) ──> cut (takes the 1st column) ──> sort (sorts) ──> output
```

1. `grep ':/bin/bash$'`: lines that **end** in `:/bin/bash`. The `:` before it guarantees it's the whole field, and the `$` excludes `/bin/bash/falso`.
2. `cut -d ':' -f 1`: splits the line at `:` (`-d`, delimiter) and takes field 1 (`-f`), the login.
3. `sort`: alphabetical order.

## Common mistakes

- `grep bash`: catches `/bin/bash/falso`, `/usr/bin/rbash` and even a user called `bashir`.
- `grep '/bin/bash'` without `$`: catches `/bin/bash/falso`.
- Sorting before cutting: it happens to work here, but it would sort by the whole line, not by the login.

## Edge cases

- No user with bash: prints nothing.
- A line with spaces in the `info` field: no problem, because the separator is `:`.

## How to test

```bash
./run.sh usuarios
grep ':/bin/bash$' /etc/passwd | cut -d ':' -f 1 | sort     # on your system
```
