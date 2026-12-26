# Lesson 04 — Operators and pitfalls

⏱️ ~7 minutes · Files: [`divisao.c`](divisao.c), [`verdade.c`](verdade.c)

You already know `+ - * / % == != < > && || !`. Here are only the C differences that cause bugs.

## Pitfall 1 — Integer division throws away the decimal part

```bash
cc -Wall -Wextra -Werror divisao.c ../util/ft_util.c && ./a.out
```

```
7 / 2      = 3
7 % 2      = 1
-7 / 2     = -3
-7 % 2     = -1
1 / 3 * 3  = 0
1 * 3 / 3  = 1
123 % 10   = 3
123 / 10   = 12
```

**Why?** The type of the result depends on the type of the operands. `int / int` produces `int`. There's no "automatic promotion" to a decimal as in JavaScript.

- Division **truncates toward zero**: `-7 / 2` is `-3` (not `-4`, as in Python with `//`).
- The remainder has the **sign of the dividend**: `-7 % 2` is `-1`.
- Order matters: `1 / 3 * 3` is `0` because `1 / 3` has already become `0`.

The pair `% 10` and `/ 10` is the key to splitting a number into digits (you'll use it in `ft_putnbr`):

```
123 % 10 = 3    → last digit
123 / 10 = 12   → "chops off" the last digit
```

## Pitfall 2 — `=` assigns, `==` compares

```c
if (x = 5)      /* ASSIGNS 5 to x. The expression's value is 5 → always true */
if (x == 5)     /* compares */
```

In C, **assignment is an expression that has a value**. That's why the first `if` compiles.
The good news: with `-Wall -Werror`, `cc` refuses:

```
error: suggest parentheses around assignment used as truth value [-Werror=parentheses]
```

If this message shows up, you almost always meant `==`.

## Pitfall 3 — There is no `true` and `false` (by default)

In C, conditions are numbers:

- `0` is **false**.
- **Any** other value is **true** (even `-1`).
- Comparisons return an `int`: `1` or `0`.

```bash
cc -Wall -Wextra -Werror verdade.c ../util/ft_util.c && ./a.out
```

```
5 > 3    vale 1
5 < 3    vale 0
!0       vale 1
!42      vale 0
3 && 0   vale 0
3 || 0   vale 1
if (-1) entrou: qualquer valor diferente de 0 e verdade
```

(`vale` = "is". The last line says "it entered: any value other than 0 is true".)

This explains idioms you'll see a lot:

```c
while (str[i])            /* stops when str[i] is 0, that is, '\0' */
if (!ptr)                 /* "if ptr is null" */
```

In this material, it's common to write the explicit comparison (`str[i] != '\0'`) for readability. Both forms are the same to the compiler.

## Pitfall 4 — `&&` and `||` stop early (short-circuit)

```c
if (ptr != NULL && ptr[0] == 'a')
```

If `ptr != NULL` is false, the second part **doesn't even run**. That's a safeguard: reading `ptr[0]` with a null `ptr` would crash the program. The order of the conditions matters.

## Pitfall 5 — `i++` and `++i`

Both add 1. The difference only shows if you use the value in the same expression:

```c
i = 5;
a = i++;     /* a gets 5, then i becomes 6 */
b = ++i;     /* i becomes 7, then b gets 7 */
```

Advice: use `i++;` alone on a line. Never use `i` twice in an expression with `++` (`i = i++;` is undefined behavior).

## Pitfall 6 — Silent overflow

```c
int	x;

x = 2147483647;
x = x + 1;      /* overflow: undefined behavior; in practice it becomes -2147483648 */
```

C doesn't warn you at run time. The number "wraps around". When there's a risk, use a larger type (`long`) for the math.

## It's normal to find this odd

People from languages with `bool` find `if (-1)` weird. In C, `if` only asks: "is this zero?". That's all. Always think of it that way.

## Mini exercise

Without running it, say what each line produces. Then confirm it in a program.

```c
17 / 5
17 % 5
-17 / 5
2 * 3 % 4
!(5 == 5)
```

## Check yourself

1. Why is `7 / 2` equal to `3` in C?
2. What does `if (x = 0)` do? Does it enter the `if`?
3. What is the value of the expression `10 > 3`?
4. How do you get the last digit of 4321? And how do you "remove" that digit?
5. In `if (p != NULL && p[0] == 'x')`, why does the order matter?

<details>
<summary>Answers</summary>

1. Because both operands are `int`, so the result is an `int` and the decimal part is dropped (truncated toward zero).
2. It assigns `0` to `x`. The expression's value is `0` (false), so it never enters the `if`. With `-Wall -Werror`, it doesn't even compile.
3. `1`.
4. `4321 % 10` gives `1`. `4321 / 10` gives `432`.
5. Because of short-circuiting: if `p` is `NULL`, the second part is not evaluated, which avoids reading invalid memory.

Mini exercise: `3`, `2`, `-3`, `2` (`6 % 4`), `0`.

</details>
