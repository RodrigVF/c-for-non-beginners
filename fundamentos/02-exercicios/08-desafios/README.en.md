# Challenges

> Before this: everything up to lesson [10](../../01-exemplos/10-recursao/README.en.md). ex02 uses `malloc` (lesson [09](../../01-exemplos/09-malloc/README.en.md)).

Harder exercises that combine what you saw in the other modules. Same general rules as Basics. Take your time: getting things wrong here is normal.

---

## Exercise 00: ft_strncmp 🟡

```
Exercise 00: ft_strncmp
Folder             : ex00/
File               : ft_strncmp.c
Allowed functions  : none
```

Reproduce the behavior of the `strncmp` function (`man 3 strncmp`): like `ft_strcmp`, but comparing **at most `n` characters**. With `n == 0`, the strings are considered equal.

```c
int	ft_strncmp(char *s1, char *s2, unsigned int n);
```

```
ft_strncmp("abc", "abd", 2)    →   0         (only "ab" is compared)
ft_strncmp("abc", "abd", 3)    →   negative
ft_strncmp("ab", "abc", 3)     →   negative  ('\0' < 'c')
ft_strncmp("abc", "xyz", 0)    →   0
```

<details>
<summary>Hint</summary>

Start from your `ft_strcmp` and add a condition to the loop. Be careful with `n == 0` and with the type `unsigned int`: `n - 1` when `n` is `0` is not `-1`.

</details>

---

## Exercise 01: ft_putnbr_base 🔴

```
Exercise 01: ft_putnbr_base
Folder             : ex01/
File               : ft_putnbr_base.c
Allowed functions  : write
```

Write a function that displays the number `nbr` written in the base given by the string `base`. The string's length is the base, and each character is a "digit": `"01"` is binary, `"0123456789ABCDEF"` is hexadecimal, `"abcdefgh"` is octal with other symbols.

The function displays nothing if the base is **invalid**:
- it has fewer than 2 characters;
- it has a repeated character;
- it contains `+` or `-`.

```c
void	ft_putnbr_base(int nbr, char *base);
```

```
ft_putnbr_base(255, "0123456789ABCDEF")   →   FF
ft_putnbr_base(-42, "01")                 →   -101010
ft_putnbr_base(10, "abcdefgh")            →   bc
ft_putnbr_base(42, "0120")                →   (nothing: repeated '0')
```

It must work for all `int` values, including `INT_MIN`.

<details>
<summary>Hint 1</summary>

It's `ft_putnbr` with `10` replaced by the length of the base, and `'0' + digit` replaced by `base[digit]`.

</details>

<details>
<summary>Hint 2</summary>

Split it into functions: one validates the base and returns its length (or `0` if invalid), another writes the number recursively. For `INT_MIN`, work with `long`.

</details>

---

## Exercise 02: ft_split 🔴

```
Exercise 02: ft_split
Folder             : ex02/
File               : ft_split.c
Allowed functions  : malloc, free
```

Write a function that splits the string `str` into words, using **any** character in `charset` as a separator. The function returns an array of strings, allocated with `malloc`, ending with a `NULL` pointer. Consecutive separators, and separators at the start or end, don't produce empty words.

```c
char	**ft_split(char *str, char *charset);
```

```
ft_split("  Ola  Abc 123 ", " ")   →   {"Ola", "Abc", "123", NULL}
ft_split("a,b;;c", ",;")              →   {"a", "b", "c", NULL}
ft_split("    ", " ")                 →   {NULL}
```

The caller calls `free` on each word and then on the array. The test checks for leaks with `valgrind`.

<details>
<summary>Hint 1</summary>

Three steps: (1) count the words to know the array's size (+1 for the `NULL`); (2) for each word, measure it and copy it with `malloc` (as in `ft_strdup`); (3) put the `NULL` at the end.

</details>

<details>
<summary>Hint 2 (style guide)</summary>

A function `ft_eh_sep(char c, char *charset)` that says whether `c` is a separator simplifies everything else. The limit is 5 functions: plan before writing.

</details>
