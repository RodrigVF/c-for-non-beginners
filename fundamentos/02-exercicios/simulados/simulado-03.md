# Mock exam 03 (45 minutes)

> No notes, in order, with the timer running.

| Level | Exercise | Suggested time |
|---|---|---|
| 0 | `ft_power` 🟡 | 5 min |
| 1 | `ft_strdup` 🟡 | 8 min |
| 2 | `ft_atoi` 🔴 | 12 min |
| 3 | `ft_strjoin` 🔴 | 20 min |

---

## Level 0

```
Exercise          : ft_power
File               : ft_power.c
Allowed functions  : none
```

Write a **recursive** function that returns `nb` raised to `power`. If `power < 0`, return `0`. `0` raised to `0` is `1`.

```c
int	ft_power(int nb, int power);
```

---

## Level 1

```
Exercise          : ft_strdup
File               : ft_strdup.c
Allowed functions  : malloc
```

Reproduce the behavior of `strdup`: return an allocated copy of `src`, or `NULL` if the allocation fails.

```c
char	*ft_strdup(char *src);
```

---

## Level 2

```
Exercise          : ft_atoi
File               : ft_atoi.c
Allowed functions  : none
```

Write a function that converts the beginning of the string `str` to an `int`, following these rules **in this order**:

1. Ignore leading whitespace: `' '`, `'\t'`, `'\n'`, `'\v'`, `'\f'`, `'\r'`.
2. Read **any number** of `+` and `-` signs. The result is negative if the number of `-` is **odd**.
3. Read the digits that follow and stop at the first character that isn't a digit.

If there are no digits, return `0`. The result must be correct for all values that fit in an `int`, including `-2147483648`. Values outside the `int` range won't be tested.

```c
int	ft_atoi(char *str);
```

```
"42"            →   42
"   -42"        →   -42
" \t +17abc"    →   17
"--+-5"         →   -5      (three - signs)
"+-+-12"        →   12      (two - signs)
" 1 2"          →   1
"- 3"           →   0       (space after the sign: no digits)
"abc"           →   0
```

> Note: these sign rules belong to this exercise. The standard library's `atoi` accepts only **one** sign.

---

## Level 3

```
Exercise          : ft_strjoin
File               : ft_strjoin.c
Allowed functions  : malloc
```

Join the `size` strings of `strs` into a new allocated string, with `sep` between them. If `size <= 0`, return an allocated empty string.

```c
char	*ft_strjoin(int size, char **strs, char *sep);
```

```
{"Ola", "Memoria", "42"}, sep ", "   →   "Ola, Memoria, 42"
```

---

When you finish:

```bash
./run.sh ft_power
./run.sh ft_strdup
./run.sh ft_atoi
./run.sh ft_strjoin
```
