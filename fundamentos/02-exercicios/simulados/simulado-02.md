# Mock exam 02 (40 minutes)

> No notes, in order, with the timer running.

| Level | Exercise | Suggested time |
|---|---|---|
| 0 | `ft_str_is_alpha` 🟢 | 5 min |
| 1 | `ft_strcmp` 🟡 | 8 min |
| 2 | `ft_putnbr` 🔴 | 12 min |
| 3 | `ft_range` 🟡 | 15 min |

---

## Level 0

```
Exercise          : ft_str_is_alpha
File               : ft_str_is_alpha.c
Allowed functions  : none
```

Write a function that returns `1` if the string contains **only** letters (`a` to `z` or `A` to `Z`), and `0` otherwise. The empty string returns `1`.

```c
int	ft_str_is_alpha(char *str);
```

```
"abc"      →   1
"ABCdef"   →   1
""         →   1
"abc1"     →   0
"a b"      →   0
```

---

## Level 1

```
Exercise          : ft_strcmp
File               : ft_strcmp.c
Allowed functions  : none
```

Reproduce the behavior of `strcmp`: return negative, zero or positive depending on whether `s1` is less than, equal to or greater than `s2`, comparing the characters as `unsigned char`.

```c
int	ft_strcmp(char *s1, char *s2);
```

---

## Level 2

```
Exercise          : ft_putnbr
File               : ft_putnbr.c
Allowed functions  : write
```

Write a function that displays the integer it receives, for all possible `int` values.

```c
void	ft_putnbr(int nb);
```

```
-2147483648   →   -2147483648
0             →   0
```

---

## Level 3

```
Exercise          : ft_range
File               : ft_range.c
Allowed functions  : malloc
```

Return an allocated array with the integers from `min` (included) to `max` (excluded). If `min >= max`, return `NULL`.

```c
int	*ft_range(int min, int max);
```

---

When you finish:

```bash
./run.sh ft_str_is_alpha
./run.sh ft_strcmp
./run.sh ft_putnbr
./run.sh ft_range
```
