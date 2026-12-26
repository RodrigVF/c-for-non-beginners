# Lesson 01 — Anatomy of a C program

⏱️ ~7 minutes · Files: [`ola.c`](ola.c), [`saida.c`](saida.c)

## The core idea

In Python or JavaScript, you write the code and a program (the interpreter) reads and runs it line by line.

In C, **nobody reads your code at run time**. A compiler translates everything to machine language **beforehand**, and what runs is that binary file. That's why C is so "formal": the compiler needs to know everything in advance.

> 💡 Analogy: Python is a simultaneous interpreter at a talk. C is a translator who receives the whole book, translates it and hands over the finished book. If one sentence makes no sense, they return the book without translating anything.

## The smallest useful program

```c
#include <unistd.h>

int	main(void)
{
	write(1, "Ola, mundo C!\n", 14);
	return (0);
}
```

Let's go line by line.

### `#include <unistd.h>`

Brings into your file the **declarations** of system functions, `write` among them.
Without it, the compiler doesn't know that `write` exists or which parameters it takes.
(The `#` marks an instruction for the **preprocessor**, which you'll meet in lesson 02.)

### `int	main(void)`

- `main` is **where the program starts**. Always. You can't choose another name.
- `int` before the name: the function **returns an integer**. In C, every type is declared.
- `(void)`: the function **takes no parameters**. In C, an empty `()` has an old, ambiguous meaning; `(void)` makes it explicit.
- That space between `int` and `main` is a **tab**. It's required by this material's style guide, not by the language.

### `{ }` — the block

Braces delimit the function body. Indentation in C **has no meaning** (unlike Python). The style guide requires it only for readability.

### `;` — end of statement

Every statement ends with `;`. Why? Because C ignores line breaks: to the compiler, the file is a sequence of symbols. The `;` is the "period" at the end of the sentence.

### `write(1, "Ola, mundo C!\n", 14);`

`write` is a direct call to the operating system (a *syscall*):

| Parameter | Meaning |
|---|---|
| `1` | where to write: `0` = input, `1` = standard output (stdout), `2` = error output (stderr) |
| `"Ola..."` | the address where the bytes start |
| `14` | **how many bytes** to write |

Notice: you have to say how many bytes. `write` doesn't know where the text ends. That's very C: nothing is automatic.

(`Ola, mundo C!` is "Hello, C world!" in Portuguese. The example programs in this material print their messages in Portuguese.)

### `return (0);`

The value `main` returns becomes the program's **exit code**. By convention:
- `0` = everything went fine
- any other value = something went wrong

The parentheses in `return (0)` are required by the style guide. For the language, `return 0;` is fine too.

## Testing: compile and run

```bash
cc -Wall -Wextra -Werror ola.c
./a.out
```

- `cc` is the compiler. Without `-o name`, it creates a file called `a.out`.
- `./a.out`: the `./` says "the file in this folder". For security, the shell doesn't look for programs in the current folder.
- `-Wall -Wextra -Werror`: turns warnings on and **makes every warning an error**. That's how all the examples and tests here are compiled. Get used to it from the start.

To name the executable:

```bash
cc -Wall -Wextra -Werror ola.c -o ola
./ola
```

## The exit code with `echo $?`

```bash
cc -Wall -Wextra -Werror saida.c -o saida
./saida
echo $?
```

Output (the program says "I'll exit with code 42. Run: echo $?"):
```
Vou sair com o codigo 42. Rode: echo $?
42
```

`$?` is a shell variable that holds the exit code of the **last** command. If you run `echo $?` twice, the second one shows `0` (the exit code of the first `echo`).

> 💡 Why does this matter? Scripts and test tools look at this code. And when your program crashes with a *segmentation fault*, `echo $?` shows `139`.

## Drawing: from file to process

```
 ola.c (text)           a.out (binary)           running process
┌──────────────┐  cc   ┌──────────────┐  ./a.out  ┌──────────────┐
│ int main ... │ ────> │ 0101 1100... │ ───────>  │ main() runs  │
└──────────────┘       └──────────────┘           │ return (0)   │──> $? = 0
                                                  └──────────────┘
```

## A note about the code snippets in the lessons

From the next lesson on, some snippets have `/* ... */` comments inside functions, to explain what each line does. The style guide **forbids** comments inside functions: don't do that in your exercises. The lessons' `.c` files follow the rule.

## It's normal to find this odd

- "Why do I have to count the bytes in `write`?" Because almost nothing is automatic in C. It will feel natural once you write `ft_putstr`.
- "Why so many rules about spaces and tabs?" Half is the language, half is this material's style guide. In the lessons, I tell you which is which.

## Mini exercise

Write `meu_nome.c`, which prints your name and a line break and ends with exit code `7`. Compile with the flags and check with `echo $?`.

## Check yourself

1. What happens if you change the `14` in `write` to `5`?
2. Why is `main` declared with `int` before its name?
3. What's the difference between `write(1, ...)` and `write(2, ...)`?
4. After running `./a.out` and then `ls`, what does `echo $?` show?
5. Why do we need `./` before `a.out`?

<details>
<summary>Answers</summary>

1. Only the first 5 bytes are written: `Ola, ` (with no line break).
2. Because `main` returns an integer (the exit code) and, in C, every function's return type must be declared.
3. `1` is standard output (stdout), `2` is error output (stderr). Both show up in the terminal, but they are different channels: `./a.out > file` only redirects `1`.
4. The exit code of `ls` (normally `0`), because `$?` holds the code of the **last** command.
5. Because the shell only looks for programs in the folders listed in `$PATH`, and the current folder isn't there, for security.

Mini exercise:
```c
#include <unistd.h>

int	main(void)
{
	write(1, "Your Name\n", 10);
	return (7);
}
```

Count the bytes: `Your Name` has 9 characters, plus the `\n` makes 10. After `./a.out`, `echo $?` shows `7`.

</details>
