# Style guide

All the code in this material follows these rules, and the exercises ask your solutions to follow them too. `run.sh` doesn't check style: that's up to you.

## Why such a strict style

The style is strict on purpose. It forces you to write out every step and to break the code into small functions. Outside this material, many of these rules are optional (`for`, for example, is normal in C); the lessons tell you when something is a style rule and not a language rule.

## The rules

| Rule | Example |
|---|---|
| Indentation with **tabs** (width 4); a tab between type and name | `int	main(void)` |
| At most 25 lines per function, 80 columns per line | |
| At most 4 parameters per function and 5 functions per file | |
| Variables at the top of the function, one per line, not initialized in the declaration, followed by a blank line | `int	i;` ↵ ↵ `i = 0;` |
| Loops only with `while` (no `for`, `do...while`, `switch`, `goto` or ternary `? :`) | only `while` |
| No comments **inside** functions | |
| `return` with parentheses | `return (0);` |
| `ft_` prefix, and the file named after the function | `ft_putnbr.c` |
| Always compile with `cc -Wall -Wextra -Werror` | |
| No `printf` in exercise functions: use `write` | `printf` only in the test `main.c` files |
