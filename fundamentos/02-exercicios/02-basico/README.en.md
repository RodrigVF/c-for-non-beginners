# Basics — first steps in C

> Before this: lessons [01](../../01-exemplos/01-anatomia/README.en.md) to [05](../../01-exemplos/05-if-while/README.en.md). For ex06 (`ft_putnbr`), also read [lesson 10 (recursion)](../../01-exemplos/10-recursao/README.en.md).

General rules (they apply to every C module):
- Compiled with `cc -Wall -Wextra -Werror`.
- The code follows this material's style guide (see the track's README).
- **Don't write a `main`.** Your file contains only the function(s).
- Use only the *allowed functions*. No `printf`.
- Test with `./run.sh <function_name>`.
- Stuck, with a wrong result and no idea why? Write a **separate** test `main` (outside `minha-versao/`), compile with `-g` and follow the function line by line in `gdb -tui`: see [lesson 15](../../01-exemplos/15-gdb/README.en.md).

---

## Exercise 00: ft_putchar 🟢

```
Exercise 00: ft_putchar
Folder             : ex00/
File               : ft_putchar.c
Allowed functions  : write
```

Write a function that displays the character it receives as a parameter.

```c
void	ft_putchar(char c);
```

```
ft_putchar('4'); ft_putchar('2');   →   42
```

<details>
<summary>Hint</summary>

`write` needs an **address**, not the character. How do you get the address of `c`? (Lesson 08, the `&` operator.)

</details>

---

## Exercise 01: ft_print_alphabet 🟢

```
Exercise 01: ft_print_alphabet
Folder             : ex01/
File               : ft_print_alphabet.c
Allowed functions  : write
```

Write a function that displays the lowercase alphabet, in ascending order, on a single line, starting from `a`. No line break at the end.

```c
void	ft_print_alphabet(void);
```

```
abcdefghijklmnopqrstuvwxyz
```

<details>
<summary>Hint</summary>

`char` is a number (lesson 03). Use a variable that starts at `'a'` and goes up to `'z'` with `++`.

</details>

---

## Exercise 02: ft_print_numbers 🟢

```
Exercise 02: ft_print_numbers
Folder             : ex02/
File               : ft_print_numbers.c
Allowed functions  : write
```

Write a function that displays all the digits, in ascending order, on a single line. No line break.

```c
void	ft_print_numbers(void);
```

```
0123456789
```

<details>
<summary>Hint</summary>

You want to print the **character** `'0'` (code 48), not the number `0` (which is the null character, invisible).

</details>

---

## Exercise 03: ft_is_negative 🟢

```
Exercise 03: ft_is_negative
Folder             : ex03/
File               : ft_is_negative.c
Allowed functions  : write
```

Write a function that displays `N` if the integer it receives is negative, and `P` if it is positive **or zero**.

```c
void	ft_is_negative(int n);
```

```
ft_is_negative(-3)   →   N
ft_is_negative(0)    →   P
ft_is_negative(42)   →   P
```

<details>
<summary>Hint</summary>

`write(1, "N", 1)`: a string literal is already an address. Watch out for zero.

</details>

---

## Exercise 04: ft_putstr 🟢

```
Exercise 04: ft_putstr
Folder             : ex04/
File               : ft_putstr.c
Allowed functions  : write
```

Write a function that displays the characters of a string, one by one.

```c
void	ft_putstr(char *str);
```

```
ft_putstr("Ola, mundo C!")   →   Ola, mundo C!
ft_putstr("")                →   (nothing)
```

<details>
<summary>Hint</summary>

Walk through it until you find `'\0'` (lesson 07). Extra challenge: do it with **a single** `write`, after finding the length.

</details>

---

## Exercise 05: ft_strlen 🟢

```
Exercise 05: ft_strlen
Folder             : ex05/
File               : ft_strlen.c
Allowed functions  : none
```

Write a function that counts and returns the number of characters in a string (not counting the `'\0'`).

```c
int	ft_strlen(char *str);
```

```
ft_strlen("")      →   0
ft_strlen("42")    →   2
ft_strlen("Ola")   →   3
```

<details>
<summary>Hint</summary>

It's the same loop as `ft_putstr`, without the `write`. The index where the `'\0'` sits is exactly the length.

</details>

---

## Exercise 06: ft_putnbr 🔴

```
Exercise 06: ft_putnbr
Folder             : ex06/
File               : ft_putnbr.c
Allowed functions  : write
```

Write a function that displays the integer it receives. The function must work for **all** `int` values, including `-2147483648` and `2147483647`.

```c
void	ft_putnbr(int nb);
```

```
ft_putnbr(42)            →   42
ft_putnbr(-7)            →   -7
ft_putnbr(0)             →   0
ft_putnbr(-2147483648)   →   -2147483648
```

<details>
<summary>Hint 1</summary>

`nb % 10` is the last digit; `nb / 10` is the number without it (lesson 04). The digits come out "backwards": recursion (lesson 10) solves the order.

</details>

<details>
<summary>Hint 2 (INT_MIN)</summary>

If `nb` is negative, the natural idea is to print `-` and do `nb = -nb`. But `-(-2147483648)` doesn't fit in an `int` (lesson 03). Handle that case separately, or copy the value to a `long` before negating it.

</details>
