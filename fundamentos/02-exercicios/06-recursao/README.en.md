# Recursion

> Before this: lesson [10](../../01-exemplos/10-recursao/README.en.md).

Same general rules as Basics. In these exercises, the function **must be recursive** (no `while`).

---

## Exercise 00: ft_factorial 🟢

```
Exercise 00: ft_factorial
Folder             : ex00/
File               : ft_factorial.c
Allowed functions  : none
```

Write a **recursive** function that returns the factorial of `nb`. If `nb` is negative, return `0`. The factorial of `0` is `1`. You don't need to handle overflow (results larger than `INT_MAX`).

```c
int	ft_factorial(int nb);
```

```
ft_factorial(5)    →   120
ft_factorial(0)    →   1
ft_factorial(-5)   →   0
```

<details>
<summary>Hint</summary>

Start with the base cases (negative; 0 and 1). The general case is `nb * ft_factorial(nb - 1)`.

</details>

---

## Exercise 01: ft_power 🟡

```
Exercise 01: ft_power
Folder             : ex01/
File               : ft_power.c
Allowed functions  : none
```

Write a **recursive** function that returns `nb` raised to `power`. If `power` is negative, return `0`. By convention, `0` raised to `0` is `1`. You don't need to handle overflow.

```c
int	ft_power(int nb, int power);
```

```
ft_power(2, 10)   →   1024
ft_power(-2, 3)   →   -8
ft_power(0, 0)    →   1
ft_power(2, -1)   →   0
```

<details>
<summary>Hint</summary>

Which base case solves both `5^0` and `0^0`?

</details>
