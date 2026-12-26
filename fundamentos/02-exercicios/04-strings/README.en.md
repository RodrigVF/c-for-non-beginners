# Strings

> Before this: lessons [07](../../01-exemplos/07-arrays-strings/README.en.md) and [08](../../01-exemplos/08-ponteiros/README.en.md).

Same general rules as Basics. In all the exercises, assume that the pointers you receive are valid and that the destination has enough room.

---

## Exercise 00: ft_strcpy 🟢

```
Exercise 00: ft_strcpy
Folder             : ex00/
File               : ft_strcpy.c
Allowed functions  : none
```

Reproduce the behavior of the `strcpy` function (`man 3 strcpy`): copy `src` (including the `'\0'`) to `dest` and return `dest`.

```c
char	*ft_strcpy(char *dest, char *src);
```

```
char buf[20];
ft_strcpy(buf, "Ola")   →   buf contains "Ola", return value == buf
```

<details>
<summary>Hint</summary>

The loop stops **before** copying the `'\0'`. Don't forget to add it afterwards.

</details>

---

## Exercise 01: ft_strcmp 🟡

```
Exercise 01: ft_strcmp
Folder             : ex01/
File               : ft_strcmp.c
Allowed functions  : none
```

Reproduce the behavior of the `strcmp` function (`man 3 strcmp`): compare `s1` and `s2` character by character and return a **negative** number if `s1` comes first, **zero** if they are equal, **positive** if `s1` comes later. The comparison treats the characters as `unsigned char`.

```c
int	ft_strcmp(char *s1, char *s2);
```

```
ft_strcmp("abc", "abc")   →   0
ft_strcmp("abc", "abd")   →   negative
ft_strcmp("abc", "ab")    →   positive
ft_strcmp("", "a")        →   negative
```

<details>
<summary>Hint</summary>

Move forward while the characters are equal and `s1` hasn't ended. When you stop, the difference between the two current characters is the answer.

</details>

---

## Exercise 02: ft_strrev 🟡

```
Exercise 02: ft_strrev
Folder             : ex02/
File               : ft_strrev.c
Allowed functions  : none
```

Write a function that reverses the string **in place** (changing the string itself) and returns it.

```c
char	*ft_strrev(char *str);
```

```
"abc"         →   "cba"
"abcd"        →   "dcba"
""            →   ""
```

<details>
<summary>Hint</summary>

Two indexes: one at the start, one at the last character (not at the `'\0'`). Swap and bring them closer until they meet. It's `ft_swap` applied to `char`.

</details>

---

## Exercise 03: ft_str_is_numeric 🟢

```
Exercise 03: ft_str_is_numeric
Folder             : ex03/
File               : ft_str_is_numeric.c
Allowed functions  : none
```

Write a function that returns `1` if the string contains **only** digits (`'0'` to `'9'`), and `0` otherwise. The empty string returns `1`.

```c
int	ft_str_is_numeric(char *str);
```

```
"123"   →   1
""      →   1
"12a"   →   0
"-1"    →   0
```

<details>
<summary>Hint</summary>

As soon as you find a character outside the range, return `0`. If the loop finishes, return `1`.

</details>

---

## Exercise 04: ft_strcat 🟡

```
Exercise 04: ft_strcat
Folder             : ex04/
File               : ft_strcat.c
Allowed functions  : none
```

Reproduce the behavior of the `strcat` function (`man 3 strcat`): append `src` to the end of `dest` (overwriting the `'\0'` of `dest`), finish with `'\0'` and return `dest`.

```c
char	*ft_strcat(char *dest, char *src);
```

```
char buf[20] containing "Ola, ";
ft_strcat(buf, "Memoria")   →   buf contains "Ola, Memoria"
```

<details>
<summary>Hint</summary>

First find the end of `dest`. After that, it's an `ft_strcpy` starting from there.

</details>
