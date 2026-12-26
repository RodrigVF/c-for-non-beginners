# Lesson 03 — Types and variables

⏱️ ~9 minutes · Files: [`tamanhos.c`](tamanhos.c), [`char_numero.c`](char_numero.c)

## The core idea

In C, a variable is **a fixed-size box in memory**. The type says two things:

1. **How many bytes** the box takes.
2. **How to interpret** those bytes.

Why fixed? Because the compiler needs to know, **before running**, how much space to reserve and which machine instructions to use. There is no interpreter to figure it out later.

```
int	idade;      →   [ ? ][ ? ][ ? ][ ? ]   4 bytes reserved
char	letra;      →   [ ? ]                  1 byte reserved
```

## The sizes (on 64-bit Linux)

Run:

```bash
cc -Wall -Wextra -Werror tamanhos.c ../util/ft_util.c && ./a.out
```

```
char  : 1 byte(s)
short : 2 byte(s)
int   : 4 byte(s)
long  : 8 byte(s)
float : 4 byte(s)
double: 8 byte(s)
char *: 8 byte(s)
int * : 8 byte(s)
```

`sizeof(type)` is an operator that gives the size in bytes, computed at compile time.

Limits you'll use a lot:

| Type | Range |
|---|---|
| `char` | -128 to 127 |
| `unsigned char` | 0 to 255 |
| `int` | -2147483648 to 2147483647 (`INT_MIN` and `INT_MAX`, in `<limits.h>`) |

> ⚠️ `INT_MIN` goes one further than `INT_MAX`. So `-INT_MIN` **doesn't fit** in an `int`. That's the classic trap in `ft_putnbr`.

## `char` is a number

There is no "letter type" in C. `char` is a 1-byte integer. `'A'` is just a nicer way to write `65` (its ASCII code).

```bash
cc -Wall -Wextra -Werror char_numero.c ../util/ft_util.c && ./a.out
```

```
'A' como numero: 65
'A' + 1 como letra: B
'7' - '0' = 7
'a' - 'A' = 32
char 127 + 1 = -128
```

(`como numero` = "as a number"; `como letra` = "as a letter".)

The tricks you'll use all the time:

| Expression | What for |
|---|---|
| `c - '0'` | convert the character `'7'` into the number `7` |
| `n + '0'` | convert the number `7` into the character `'7'` |
| `c >= 'a' && c <= 'z'` | test whether it's lowercase |
| `c - 32` (or `c - 'a' + 'A'`) | lowercase to uppercase |

It works because in the ASCII table the digits and the letters are **consecutive**:

```
'0' '1' '2' ... '9'     'A' 'B' ... 'Z'     'a' 'b' ... 'z'
 48  49  50      57      65  66      90      97  98     122
```

See the full table with `man ascii`.

The last line (`127 + 1 = -128`) shows **overflow**: the 1-byte box "wraps around", like a car's odometer.

## Garbage: uninitialized variables

In Python, a variable is born with a value. In C, **declaring only reserves the box**. Whatever was in that memory before is still there: the "garbage".

```c
int	total;

total = total + 1;    /* total started with ANY value */
```

Why doesn't C zero it for you? Because zeroing takes time, and C does nothing you didn't ask for. With `-Wall`, the compiler usually warns you (`'total' is used uninitialized`), and with `-Werror` that becomes an error. But it **doesn't catch every case**. Rule of thumb: **give it a value before reading it**.

## Declarations in the style guide

The style guide is quite strict here:

```c
int	main(void)
{
	int		i;        /* declarations at the top, one per line */
	char	c;        /* names aligned with tabs */
	                  /* mandatory blank line */
	i = 0;            /* separate initialization */
	c = 'a';
	...
}
```

Forbidden by the style guide (but valid C):
```c
int	i = 0;           /* declaring and initializing on the same line */
int	i, j;            /* two variables on the same line */
```

## It's normal to find this odd

"Why does `char` accept arithmetic?" Because, to the processor, everything is a number. The "letter" only appears when a program (the terminal) draws the symbol for that number. Think of `char` as "a small integer we usually use for text".

## Mini exercise

Write a program that prints the uppercase alphabet using a `char` variable that starts at `'A'` and is incremented (`c++`) up to `'Z'`. Use `write(1, &c, 1)` to print each letter.

## Check yourself

1. What does it mean to say that types in C are fixed?
2. What is `'9' - '0'`? And `'0' + 5` as a character?
3. Why is `-(-2147483648)` a problem in an `int`?
4. What is inside an `int` variable right after `int x;`?
5. Why is `int i = 0;` forbidden in this material's style guide if C accepts it?

<details>
<summary>Answers</summary>

1. The size and interpretation of each variable are decided at compile time and never change while the program runs.
2. `9` (the number). `'5'` (the character with code 53).
3. Because the result would be `2147483648`, larger than `INT_MAX` (`2147483647`). It's overflow, and the result is undefined.
4. Garbage: whatever value was in that region of memory before. You can't predict it.
5. It's a style rule, to keep declarations separate from logic and make the code uniform. C itself accepts it.

Mini exercise:
```c
#include <unistd.h>

int	main(void)
{
	char	c;

	c = 'A';
	while (c <= 'Z')
	{
		write(1, &c, 1);
		c++;
	}
	write(1, "\n", 1);
	return (0);
}
```

</details>
