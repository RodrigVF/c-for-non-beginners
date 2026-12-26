# Mock exam 01 (30 minutes)

> No notes, in order, with the timer running.

| Level | Exercise | Suggested time |
|---|---|---|
| 0 | `ft_print_reverse_alphabet` 🟢 | 5 min |
| 1 | `ft_strlen` 🟢 | 5 min |
| 2 | `ft_swap` 🟢 | 5 min |
| 3 | `ft_strrev` 🟡 | 15 min |

---

## Level 0

```
Exercise          : ft_print_reverse_alphabet
File               : ft_print_reverse_alphabet.c
Allowed functions  : write
```

Write a function that displays the lowercase alphabet in **descending** order, on a single line, starting from `z`. No line break.

```c
void	ft_print_reverse_alphabet(void);
```

```
zyxwvutsrqponmlkjihgfedcba
```

---

## Level 1

```
Exercise          : ft_strlen
File               : ft_strlen.c
Allowed functions  : none
```

Write a function that returns the number of characters in a string, not counting the `'\0'`.

```c
int	ft_strlen(char *str);
```

---

## Level 2

```
Exercise          : ft_swap
File               : ft_swap.c
Allowed functions  : none
```

Write a function that swaps the values of two integers whose addresses it receives.

```c
void	ft_swap(int *a, int *b);
```

---

## Level 3

```
Exercise          : ft_strrev
File               : ft_strrev.c
Allowed functions  : none
```

Write a function that reverses the string it receives, in place, and returns that same pointer.

```c
char	*ft_strrev(char *str);
```

```
"Abc 123"   →   "321 cbA"
""             →   ""
```

---

When you finish:

```bash
./run.sh ft_print_reverse_alphabet
./run.sh ft_strlen
./run.sh ft_swap
./run.sh ft_strrev
```
