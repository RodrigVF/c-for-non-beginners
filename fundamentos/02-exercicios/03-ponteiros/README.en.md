# Pointers

> Before this: lessons [06](../../01-exemplos/06-funcoes/README.en.md) and [08](../../01-exemplos/08-ponteiros/README.en.md).

Same general rules as Basics. **Draw boxes and arrows on paper** before coding.

---

## Exercise 00: ft_swap 🟢

```
Exercise 00: ft_swap
Folder             : ex00/
File               : ft_swap.c
Allowed functions  : none
```

Write a function that swaps the values of two integers whose addresses are passed as parameters.

```c
void	ft_swap(int *a, int *b);
```

```
x = 1; y = 2;
ft_swap(&x, &y);
→ x is 2, y is 1
```

<details>
<summary>Hint</summary>

You need a temporary variable. And remember: `a` is the address; `*a` is the value.

</details>

---

## Exercise 01: ft_div_mod 🟡

```
Exercise 01: ft_div_mod
Folder             : ex01/
File               : ft_div_mod.c
Allowed functions  : none
```

Write a function that divides `a` by `b`, stores the quotient in the `int` pointed to by `div` and the remainder in the `int` pointed to by `mod`. You don't need to handle `b == 0`.

```c
void	ft_div_mod(int a, int b, int *div, int *mod);
```

```
ft_div_mod(42, 10, &d, &m)   →   d = 4, m = 2
ft_div_mod(-7, 2, &d, &m)    →   d = -3, m = -1
```

<details>
<summary>Hint</summary>

This is how a C function "returns" two values: by writing to the addresses it receives.

</details>

---

## Exercise 02: ft_ultimate_div_mod 🟡

```
Exercise 02: ft_ultimate_div_mod
Folder             : ex02/
File               : ft_ultimate_div_mod.c
Allowed functions  : none
```

Write a function that divides `*a` by `*b`. The quotient must be stored in `*a` and the remainder in `*b`. You don't need to handle `*b == 0`.

```c
void	ft_ultimate_div_mod(int *a, int *b);
```

```
a = 42; b = 10;
ft_ultimate_div_mod(&a, &b);
→ a is 4, b is 2
```

<details>
<summary>Hint</summary>

If you do `*a = *a / *b;` first, the original value of `*a` is gone before you compute the remainder. Store the results in variables before writing.

</details>
