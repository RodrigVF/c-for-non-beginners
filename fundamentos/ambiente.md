# Set up your environment

Just once, before the first lesson. It takes about 5 minutes.

## Installing the tools (Ubuntu or WSL)

```bash
sudo apt update
sudo apt install build-essential valgrind gdb manpages-dev git
```

- `build-essential` brings `cc` and `make`.
- `valgrind` finds leaks (lesson 09).
- `gdb` follows the program line by line (lesson 15).
- `manpages-dev` brings sections 2 and 3 of `man` (`man 2 write`, `man 3 malloc`).

## Editor

**VS Code:** install the **WSL** extension on Windows, go to the folder in the Ubuntu terminal and run `code .`. The [`.vscode/`](../.vscode/settings.json) folder, at the repository root, already sets up tabs of width 4 (no spaces) and a ruler at column 80.

> 💡 Keep your files **inside Linux** (`~/...`), not in `/mnt/c/...`. On the Windows disk, file permissions don't work properly, and the shell exercises depend on them.

## Checking

```bash
cc --version && valgrind --version && gdb --version | head -1
```

If all three commands show a version, you're ready. Then download the material:

```bash
git clone https://github.com/RodrigVF/c-for-non-beginners.git
cd c-for-non-beginners/fundamentos
./run.sh --lista
```

The last command lists the exercises that `run.sh` can test.
