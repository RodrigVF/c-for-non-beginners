# Lesson 07 — Arrays and strings

⏱️ ~10 minutes · Files: [`array_int.c`](array_int.c), [`strings.c`](strings.c)

## Array = identical boxes, side by side

```c
int	notas[3];
```

Reserves **3 consecutive ints** (12 bytes). The size is fixed, decided at compile time. (`notas` = "grades".)

```
notas:   [  10  ][  7   ][  25  ]
index:      0       1       2
bytes:   0-3     4-7     8-11
```

- Indexes start at `0`.
- **C doesn't check bounds.** `notas[5] = 1;` compiles and writes to memory that isn't yours. Maybe nothing happens, maybe it corrupts another variable, maybe you get a *segmentation fault*. C trusts you.

> 💡 Why doesn't C check? Checking costs one comparison per access. C prefers to be fast and leave the responsibility to the programmer.

Arrays don't know their own size when passed to functions. That's why the function also receives the size, as in [`array_int.c`](array_int.c):

```c
int	soma(int *tab, int tamanho)
```

(`soma` = "sum"; `tamanho` = "size".)

## String = array of `char` ending in `'\0'`

C has no "string" type. A string is **a sequence of `char` that ends with the zero byte** (`'\0'`).

```c
"ola"
```

takes **4 bytes**:

```
[ 'o' ][ 'l' ][ 'a' ][ '\0' ]
  111    108    97     0
```

The `'\0'` is the **only** way to know where the string ends. Every string function (`ft_strlen`, `ft_putstr`, `ft_strcpy`...) is a loop that says "walk until you find `'\0'`":

```c
i = 0;
while (str[i] != '\0')
{
	...
	i++;
}
```

> ⚠️ If you build a string and forget the `'\0'`, functions will keep reading memory until they happen to hit a zero. It's one of the most common bugs in C (`ft_strcpy` without `dest[i] = '\0'`).

`'\0'` (null char, value 0) is not `'0'` (the character zero, value 48).

## Literal versus array

There are two ways to have a string, and they are **not the same**:

```c
char	*literal;
char	palavra[4];

literal = "ola";        /* points to fixed text in the program */
palavra[0] = 'o';       /* your own array, on the stack */
palavra[1] = 'l';
palavra[2] = 'a';
palavra[3] = '\0';
```

(`palavra` = "word".)

(In a lot of C code you'd see `char palavra[] = "ola";`, which does the same in one line. The style guide forbids initializing in the declaration.)

```
 STACK (your variables)                     PROGRAM'S READ-ONLY AREA
┌───────────────────────────┐              ┌──────────────────────────┐
│ palavra: [o][l][a][\0]    │              │ "ola\0"  ← the literal   │
│ literal: [ address ]  ────┼─────────────>│                          │
└───────────────────────────┘              └──────────────────────────┘
```

| | `palavra` (array) | `literal` (`char *`) |
|---|---|---|
| What it is | 4 bytes of chars | 8 bytes holding an address |
| `sizeof` | 4 | 8 |
| Can you change letters? | Yes | **No** (crash: *segmentation fault*) |

Run [`strings.c`](strings.c):

```bash
cc -Wall -Wextra -Werror strings.c ../util/ft_util.c && ./a.out
```

```
[o][l][a][\0]
Ola
sizeof(palavra) = 4 | sizeof(literal) = 8
[o][l][a][\0]
```

> ⚠️ When testing `ft_strrev`, `ft_strcpy` and `ft_strcat`, **never** pass a literal as the destination. Use an array (`char buf[64];`). Writing to a literal causes a *segmentation fault*.

## `char *` and `char[]` in parameters

When you pass an array to a function, what goes in is the **address of the first element**. That's why these prototypes are equivalent:

```c
void	ft_putstr(char *str);
void	ft_putstr(char str[]);
```

This material uses `char *str`. And that's why `ft_strcpy` can change the caller's `dest`: it received its address.

## Array of strings: `char **`

```c
char	*nomes[3];      /* 3 pointers to char */

nomes[0] = "Ana";
nomes[1] = "Bia";
nomes[2] = "Caio";
```

(`nomes` = "names".)

Passed to a function, it becomes `char **strs`. That's what `ft_strjoin` receives. `strs[1][0]` is `'B'`.

## It's normal to find this odd

"A string is an array, but sometimes it's a pointer?" Yes, and that's the most confusing part of C for everyone. The rule: **in most expressions, an array's name turns into the address of its first element**. Lesson 08 makes this clearer.

## Mini exercise

Write `int	ft_count_char(char *str, char c)`, which returns how many times `c` appears in `str`. Test it with `"banana"` and `'a'` (it should give 3).

## Check yourself

1. How many bytes does `"Memoria"` take?
2. What happens if you access `tab[10]` in an `int tab[3]`?
3. Why does changing `literal[0]` crash, but changing `palavra[0]` doesn't?
4. What's the difference between `'\0'` and `'0'`?
5. Why do functions that receive arrays need a size parameter (except for strings)?

<details>
<summary>Answers</summary>

1. 8 bytes: 7 letters plus the `'\0'`.
2. Undefined behavior: C doesn't check. It may read garbage, corrupt another variable or cause a *segmentation fault*.
3. The literal lives in a read-only memory area of the program; `palavra` is your own array, on the stack, which you can change.
4. `'\0'` is the byte with value 0 (end of string). `'0'` is the character for the digit zero (value 48).
5. Because the function only receives the address of the first element and has no way to know the size. Strings don't need it because they end in `'\0'`.

Mini exercise:
```c
#include "../util/ft_util.h"

int	ft_count_char(char *str, char c)
{
	int	i;
	int	total;

	i = 0;
	total = 0;
	while (str[i] != '\0')
	{
		if (str[i] == c)
			total++;
		i++;
	}
	return (total);
}

int	main(void)
{
	ft_putnbr(ft_count_char("banana", 'a'));
	ft_putchar('\n');
	return (0);
}
```

```bash
cc -Wall -Wextra -Werror arquivo.c ../util/ft_util.c && ./a.out
```

</details>
