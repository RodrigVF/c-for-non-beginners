# Memory — dynamic allocation

> Before this: lesson [09](../../01-exemplos/09-malloc/README.en.md).

Same general rules as Basics. Also:
- Always check the return value of `malloc`.
- Whoever calls your function is responsible for the `free` (the tests do that).
- `run.sh` runs `valgrind`: any leak or invalid access counts as an error.

---

## Exercise 00: ft_strdup 🟡

```
Exercise 00: ft_strdup
Folder             : ex00/
File               : ft_strdup.c
Allowed functions  : malloc
```

Reproduce the behavior of the `strdup` function (`man 3 strdup`): allocate enough memory for a copy of `src`, copy it and return the address of the copy. If the allocation fails, return `NULL`.

```c
char	*ft_strdup(char *src);
```

```
char *c = ft_strdup("Ola");   →   c contains "Ola", c != address of the literal
free(c);
```

<details>
<summary>Hint</summary>

Length + 1. Why? (Lesson 09.)

</details>

---

## Exercise 01: ft_range 🟡

```
Exercise 01: ft_range
Folder             : ex01/
File               : ft_range.c
Allowed functions  : malloc
```

Write a function that returns an allocated array of `int` with all the values from `min` (included) to `max` (excluded). If `min >= max`, return `NULL`.

```c
int	*ft_range(int min, int max);
```

```
ft_range(0, 5)    →   {0, 1, 2, 3, 4}
ft_range(-3, 3)   →   {-3, -2, -1, 0, 1, 2}
ft_range(5, 5)    →   NULL
```

<details>
<summary>Hint</summary>

How many elements? `max - min`. How many **bytes**? Multiply by `sizeof(int)`. Be careful with `max - min` for extreme values (e.g. `min = -2147483648`): do the math in `long`.

</details>

---

## Exercise 02: ft_strjoin 🔴

```
Exercise 02: ft_strjoin
Folder             : ex02/
File               : ft_strjoin.c
Allowed functions  : malloc
```

Write a function that joins the `size` strings of the array `strs` into a single new allocated string, placing `sep` **between** them (not before the first or after the last).

If `size` is `0` (or negative), return an **allocated** empty string (one that can be passed to `free`).

```c
char	*ft_strjoin(int size, char **strs, char *sep);
```

```
strs = {"Ola", "Memoria", "42"}
ft_strjoin(3, strs, ", ")   →   "Ola, Memoria, 42"
ft_strjoin(1, strs, ", ")   →   "Ola"
ft_strjoin(0, strs, ", ")   →   ""
```

<details>
<summary>Hint 1</summary>

Two phases: (1) compute the total length (sum of the lengths + `sep` × (`size` − 1) + 1 for the `'\0'`); (2) allocate and copy.

</details>

<details>
<summary>Hint 2 (style guide)</summary>

It will go over 25 lines if you do everything in one function. Create helpers: `ft_strlen`, one that computes the total length and one that copies a string and returns where it stopped. At most 5 functions in the file.

</details>
