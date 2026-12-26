# Lesson 11 — Terminal and shell

⏱️ ~10 minutes · File: [`treino.sh`](treino.sh) (creates a folder to practice in)

## Why this matters

When you program in C, you work **in the terminal all the time**: navigating, creating `ex00/` folders, compiling, using git. The faster you are in the terminal, the more time is left for C.

Set things up:

```bash
sh treino.sh
cd sandbox
```

## Navigating

| Command | Does | Example |
|---|---|---|
| `pwd` | shows where you are | `pwd` |
| `ls` | lists files | `ls -la` (`-l` details, `-a` includes hidden ones) |
| `cd` | changes folder | `cd projeto/src`, `cd ..` (up), `cd ~` (home), `cd -` (back to the previous one) |

Paths: `.` is the current folder, `..` is the one above, `~` is your home, `/` is the root. Use **Tab** to complete names: type `cd pro` and press Tab.

## Creating, copying, moving, deleting

| Command | Does |
|---|---|
| `mkdir ex00` | creates a folder (`mkdir -p a/b/c` creates the whole path) |
| `touch file.c` | creates an empty file (or updates the date, if it exists) |
| `cp source target` | copies (`cp -r` for folders) |
| `mv source target` | moves **or renames** |
| `rm file` | deletes (`rm -r folder` for folders) |
| `cat file` | shows the contents |

> ⚠️ `rm` **has no trash bin**. Once deleted, it's gone. Be extra careful with `rm -rf` and with `*`.

## Permissions and `chmod`

```bash
ls -l script.sh
```
```
-rw-r--r-- 1 you you 35 Nov 10 10:00 script.sh
```

Read the first 10 characters like this:

```
 -    rw-     r--     r--
 │    │       │       └── others
 │    │       └────────── group
 │    └────────────────── owner (user)
 └─────────────────────── type: - file, d folder, l link
```

`r` = read, `w` = write, `x` = execute (for folders, `x` = being able to enter).

### Numeric notation

Each permission has a weight. Add up the weights in each group:

```
r = 4    w = 2    x = 1

rwx = 4+2+1 = 7
rw- = 4+2+0 = 6
r-x = 4+0+1 = 5
r-- = 4+0+0 = 4
--- = 0
```

So `chmod 754 file` is:

```
  7     5     4
 rwx   r-x   r--
 owner group others
```

The most common ones:

| Number | Meaning | Typical use |
|---|---|---|
| `755` | `rwxr-xr-x` | scripts and folders |
| `644` | `rw-r--r--` | ordinary files |
| `600` | `rw-------` | private files |
| `700` | `rwx------` | private folder |

Practice:

```bash
./script.sh           # Permission denied: no x permission
chmod 755 script.sh
./script.sh           # now it runs
```

There's also the symbolic form: `chmod +x script.sh`, `chmod g-w file`, `chmod u=rw,go=r file`.

> 💡 On WSL, files inside `/mnt/c/...` (the Windows disk) don't store permissions properly. **Work inside the Linux home** (`~`), not in `/mnt/c`.

## `grep`: searching for text

```bash
grep ERRO log.txt           # lines containing ERRO
grep -c ERRO log.txt        # how many lines (count)
grep -v ERRO log.txt        # lines NOT containing it (invert)
grep -i erro log.txt        # ignores upper/lower case
grep -n ERRO log.txt        # shows the line number
grep -r ft_ projeto/        # searches folders recursively
grep '^INFO' log.txt        # ^ = start of line
grep 'timeout$' log.txt     # $ = end of line
```

(`ERRO` = "ERROR", the word used in the sample log.)

## Redirections

Remember the channels from lesson 01? `0` = input, `1` = output, `2` = errors.

| Symbol | Does |
|---|---|
| `>` | sends the output to a file (**erases** the old contents) |
| `>>` | **appends** to the end of the file |
| `<` | reads the input from a file |
| `2>` | sends the errors to a file |
| `2>&1` | sends the errors wherever the output is going |

```bash
ls > list.txt
echo "new line" >> list.txt
cc file_that_does_not_exist.c 2> errors.txt
```

## Pipes: `|`

The pipe connects the **output** of one command to the **input** of the next. It's the central idea of Unix: small commands, combined.

```bash
cat nomes.txt | sort                  # sorts
cat nomes.txt | sort | uniq           # sorts and removes duplicates
grep ERRO log.txt | wc -l             # counts lines with ERRO
ls -l | grep '\.c$'                   # only files ending in .c
cut -d ' ' -f 1 log.txt | sort | uniq -c   # counts by type
```

```
cat nomes.txt ──> sort ──> uniq ──> terminal
           (output becomes input)
```

Other commands that combine well: `wc -l` (counts lines), `sort`, `uniq`, `head -n 3`, `tail -n 3`, `cut -d ':' -f 1` (cuts columns), `tr`, `sed`.

## `man`: the manual

No internet at hand? `man` has you covered. It is divided into **sections**:

| Section | Contents | Example |
|---|---|---|
| 1 | shell commands | `man 1 ls`, `man chmod` |
| 2 | system calls (*syscalls*) | `man 2 write` |
| 3 | C library functions | `man 3 malloc`, `man 3 strlen` |

Why does the number matter? Because names repeat: `man printf` shows the `printf` **command** (section 1); `man 3 printf` shows the C **function**.

Inside `man`: `/word` searches, `n` goes to the next match, `q` quits.

There's a list of the most useful pages for C in [useful `man` commands for C](../../02-exercicios/comandos-man.en.md).

> On Ubuntu/WSL, sections 2 and 3 come in the `manpages-dev` package. If `man 2 write` says there's no such page, install it with `sudo apt install manpages-dev`.

## Shell scripts

A script is a text file with commands:

```sh
#!/bin/sh
echo "Ola"
ls -l | wc -l
```

- The first line (*shebang*) says which program runs the file.
- To run it with `./script.sh`, it needs the `x` permission. Without it, run `sh script.sh`.
- `$1`, `$2`... are the arguments. `$#` is how many there are. `$?` is the exit code of the last command.

## It's normal to find this odd

The terminal seems slower than clicking. In the first week, it is. After a few days of using Tab, the up arrow (history) and `Ctrl+R` (history search), it gets much faster.

## Mini exercise (in the sandbox)

1. Create `ex00/` and `ex01/` and move `script.sh` to `ex00/`.
2. Give `ex00/script.sh` the permission `rwxr-x---` (which number?).
3. With a single pipeline, show the names in `nomes.txt` sorted and without duplicates.
4. Count how many lines of `log.txt` are **not** `INFO`.
5. Save the list of `.c` files in `projeto/src` to a file called `fontes.txt`.

## Check yourself

1. What is the number for `rw-r-----`?
2. What's the difference between `>` and `>>`?
3. What does `ls | wc -l` show?
4. Which section of `man` documents `malloc`? And `write`?
5. Why can `./script.sh` give "Permission denied"?

<details>
<summary>Answers</summary>

1. `640`.
2. `>` replaces the file's contents; `>>` appends to the end.
3. The number of lines in the output of `ls`, that is, how many items are in the folder.
4. `malloc`: section 3 (C library). `write`: section 2 (syscall).
5. Because the file doesn't have the execute permission (`x`). Fix it with `chmod +x script.sh` (or `chmod 755`).

Mini exercise:
```bash
mkdir ex00 ex01
mv script.sh ex00/
chmod 750 ex00/script.sh
sort nomes.txt | uniq          # or: sort -u nomes.txt
grep -v INFO log.txt | wc -l   # or: grep -vc INFO log.txt
ls projeto/src | grep '\.c$' > fontes.txt
```

</details>
