# Mock exam 04 with programs (40 minutes)

> No notes, in order, with the timer running.
> Before this: lesson [14 (`argc` and `argv`)](../../01-exemplos/14-argc-argv/README.en.md) and the [programs](../07-programas/README.en.md) module.

All the exercises in this mock exam are **programs**: the file has a `main`.

| Level | Exercise | Suggested time |
|---|---|---|
| 0 | `ft_last_arg` 🟢 | 6 min |
| 1 | `ft_show_args` 🟢 | 6 min |
| 2 | `ft_rev_args` 🟢 | 8 min |
| 3 | `ft_sort_args` 🟡 | 20 min |

---

## Level 0

```
Exercise          : ft_last_arg
File               : ft_last_arg.c
Allowed functions  : write
```

Write a program that displays the **last** argument it receives, followed by `\n`. With no arguments, it displays only the `\n`.

```
$> ./ft_last_arg um dois tres
tres
$> ./ft_last_arg
$> ./ft_last_arg "Abc 123"
Abc 123
```

(In the second call, the output is an empty line.)

---

## Level 1

```
Exercise          : ft_show_args
File               : ft_show_args.c
Allowed functions  : write
```

Display each argument, one per line, without the program's name.

---

## Level 2

```
Exercise          : ft_rev_args
File               : ft_rev_args.c
Allowed functions  : write
```

Display the arguments in reverse order, one per line, without the program's name.

---

## Level 3

```
Exercise          : ft_sort_args
File               : ft_sort_args.c
Allowed functions  : write
```

Display the arguments in ascending ASCII order (the order of `strcmp`), one per line, without the program's name.

---

When you finish:

```bash
./run.sh ft_last_arg
./run.sh ft_show_args
./run.sh ft_rev_args
./run.sh ft_sort_args
```
