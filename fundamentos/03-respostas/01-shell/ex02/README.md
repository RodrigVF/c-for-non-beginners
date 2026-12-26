# Answer — shell/ex02: conta_erros

## Solution

```sh
#!/bin/sh
grep -c "ERRO"
```

File: [`conta_erros.sh`](conta_erros.sh)

## Reasoning

1. With no file name, `grep` reads from **standard input**. So `cat log.txt | sh conta_erros.sh` hands the text to `grep`.
2. `-c` (count) prints **how many lines** matched, instead of the lines.
3. `grep` is case-sensitive by default: `erro` doesn't count.

## Common mistakes

- `grep ERRO | wc -l`: it also works, but it's one more command (and `wc` wasn't on the allowed list).
- `grep -i`: it would count lowercase `erro`, which the exercise forbids.
- Thinking that `-c` counts **occurrences**: it counts **lines**. A line with `ERRO ERRO` counts as 1.

## Edge cases

- Empty input, or no `ERRO`: `grep -c` prints `0` (and exits with code `1`, which doesn't matter here).

## How to test

```bash
./run.sh conta_erros
printf "ERRO a\nINFO b\nERRO c\n" | sh minha-versao/01-shell/ex02/conta_erros.sh
```
