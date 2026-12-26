# Programs — command-line arguments

> Before this: lesson [14 (`argc` and `argv`)](../../01-exemplos/14-argc-argv/README.en.md).

Rules for this module:
- Here you write a **program**: the file **has a `main`**, with the prototype `int	main(int argc, char **argv)`.
- Compiled with `cc -Wall -Wextra -Werror`, style guide, only the *allowed functions* (no `printf`).
- Every printed line ends with `\n`.
- Test with `./run.sh <name>`: the test compiles your file alone and runs it with several arguments.

Always test by hand as well:

```bash
cc -Wall -Wextra -Werror ft_show_args.c -o ft_show_args
./ft_show_args Ola "Abc 123"
```

---

## Exercise 00: ft_show_name 🟢

```
Exercise 00: ft_show_name
Folder             : ex00/
File               : ft_show_name.c
Allowed functions  : write
```

Write a program that displays its own name (exactly as it was called), followed by `\n`. Any arguments are ignored.

```
$> ./ft_show_name
./ft_show_name
$> ./ft_show_name um dois
./ft_show_name
```

<details>
<summary>Hint</summary>

The name is in `argv[0]`. Since `argc` isn't used, the compiler will complain: see lesson 14.

</details>

---

## Exercise 01: ft_show_args 🟢

```
Exercise 01: ft_show_args
Folder             : ex01/
File               : ft_show_args.c
Allowed functions  : write
```

Write a program that displays each argument it receives, one per line, in the order they were passed. The program's name is **not** displayed. With no arguments, it displays nothing.

```
$> ./ft_show_args Ola "Abc 123" ""
Ola
Abc 123

$> ./ft_show_args
$>
```

(The empty argument `""` produces an empty line.)

<details>
<summary>Hint</summary>

Start the index at `1`. A helper function that writes a string and the `\n` keeps `main` short.

</details>

---

## Exercise 02: ft_rev_args 🟢

```
Exercise 02: ft_rev_args
Folder             : ex02/
File               : ft_rev_args.c
Allowed functions  : write
```

Write a program that displays the arguments **in reverse order**, one per line. The program's name is not displayed.

```
$> ./ft_rev_args 1 2 3
3
2
1
```

<details>
<summary>Hint</summary>

Start at `argc - 1` and stop **before** reaching `0`.

</details>

---

## Exercise 03: ft_sort_args 🟡

```
Exercise 03: ft_sort_args
Folder             : ex03/
File               : ft_sort_args.c
Allowed functions  : write
```

Write a program that displays the arguments **in ascending ASCII order** (the same order as `strcmp`), one per line. The program's name is not displayed.

```
$> ./ft_sort_args b a C aa
C
a
aa
b
```

`C` comes before `a` because, in the ASCII table, uppercase letters (65 to 90) come before lowercase ones (97 to 122).

<details>
<summary>Hint 1</summary>

You already have `ft_strcmp` (strings). A simple sorting algorithm, like *bubble sort*, does the job: go through the list swapping neighbors that are out of order until a full pass makes no swaps.

</details>

<details>
<summary>Hint 2</summary>

You don't need to copy strings: swap the **pointers** inside `argv`. And `argv + 1` is a list that already starts at the first real argument.

</details>
