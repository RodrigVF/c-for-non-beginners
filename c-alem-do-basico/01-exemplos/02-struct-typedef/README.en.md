# 02 — `struct` and `typedef`

⏱️ ~8 minutes · Files: [`ponto.h`](exemplo/ponto.h), [`ponto.c`](exemplo/ponto.c), [`main.c`](exemplo/main.c)

## The core idea

Until now, each variable held **one** thing. A `struct` groups several related variables into a new type. It's the closest thing to an "object" that C has: only data, no methods.

```c
struct s_ponto
{
	int	x;
	int	y;
};
```

(`ponto` = "point".) In memory, the fields sit side by side, in a single block:

```
struct s_ponto a;     a.x = 1;  a.y = 2;

 a: ┌──────────┬──────────┐
    │  x = 1   │  y = 2   │   8 bytes (2 ints)
    └──────────┴──────────┘
```

> 💡 Analogy: a form. The `struct` is the form's template (which fields exist). Each variable is a filled-in form.

## `typedef`: a shorter name

Writing `struct s_ponto` every time gets tiring. `typedef` creates a nickname for the type:

```c
typedef struct s_ponto
{
	int	x;
	int	y;
}	t_ponto;
```

Now you can declare `t_ponto	a;`. `typedef` doesn't create anything in memory: it only gives a new name to a type that already exists.

**In this material's style guide:**
- The `struct` name starts with `s_` and the `typedef` name with `t_`.
- The struct and the `typedef` live in a header, like the example's [`ponto.h`](exemplo/ponto.h): that way, every `.c` that uses the type only needs to include the header.
- Notice the tab between `}` and `t_ponto`.

## Accessing the fields: `.` and `->`

| You have | Use | Example |
|---|---|---|
| the struct itself | `.` | `a.x = 1;` |
| a **pointer** to the struct | `->` | `p->x = 1;` |

`p->x` is just a shortcut for `(*p).x`: "go to the address in `p` and get the field `x`".

## Structs are passed by value (a full copy)

Remember [lesson 06 of C Fundamentals](../../../fundamentos/01-exemplos/06-funcoes/README.en.md)? With structs it's the same: the function receives a **copy** of the whole struct. To change the original, pass its address.

```c
void	ft_move_copia(t_ponto p, int dx, int dy)   /* changes the copy */
void	ft_move(t_ponto *p, int dx, int dy)       /* changes the original */
{
	p->x = p->x + dx;
	p->y = p->y + dy;
}
```

```bash
cd exemplo
cc -Wall -Wextra -Werror main.c ponto.c
./a.out
```

```
a = (1, 2)
a depois de ft_move_copia = (1, 2)
a depois de ft_move = (4, 1)
b (copia feita antes) = (1, 2)
```

Two things to notice in the output (`depois de` = "after"; `copia feita antes` = "copy made before"):
1. `ft_move_copia` didn't change `a`: it touched a copy.
2. `b = a;` copied the **whole** struct, field by field. That's why `b` is still `(1, 2)` after `a` changed. (Arrays can't be copied with `=`; structs can.)

> ⚠️ Copying a large struct on every call costs time. That's why, even when the function only **reads** the struct, it's common to pass a pointer.

## Structs with a pointer inside

If the struct has a `char *`, copying with `=` copies **the address**, not the text:

```c
typedef struct s_aluno
{
	char	*nome;
	int		nota;
}	t_aluno;
```

```
a.nome ──┐
         ├──> "Ana\0"     ← b = a; both point to the SAME text
b.nome ──┘
```

Changing the text through one changes it for the other. For an independent copy, you need to copy the text too (with your `ft_strdup`, for example).

## It's normal to find this odd

People coming from languages with classes miss methods. In C, the pattern is: the struct holds the data, and functions receive a pointer to it (`ft_move(&a, ...)`). That's exactly what a method does behind the scenes.

## Mini exercise

Create `t_retangulo` ("rectangle", with the fields `largura`, width, and `altura`, height), the function `int	ft_area(t_retangulo r)` and the function `void	ft_dobra(t_retangulo *r)`, which doubles both sides. Test with 3 × 4: the area should be 12 and, after doubling, 48.

## Check yourself

1. What's the difference between `struct s_ponto` and `t_ponto`?
2. When do you use `.` and when do you use `->`?
3. A function receives `t_ponto p` and changes `p.x`. Does the original change?
4. After `b = a;`, does changing `a.x` change `b.x`?
5. Why does the struct with its `typedef` live in a header?

<details>
<summary>Answers</summary>

1. None, after the `typedef`: `t_ponto` is just a nickname for `struct s_ponto`.
2. `.` when you have the struct; `->` when you have a pointer to it.
3. No. The function received a copy.
4. No. `b = a;` copies the whole struct; they are independent (unless they have pointers inside, which still point to the same place).
5. So that every `.c` that uses the type sees the same definition: each one just includes the header.

Mini exercise:

```c
/* retangulo.h */
#ifndef RETANGULO_H
# define RETANGULO_H

typedef struct s_retangulo
{
	int	largura;
	int	altura;
}	t_retangulo;

int		ft_area(t_retangulo r);
void	ft_dobra(t_retangulo *r);

#endif
```

```c
/* retangulo.c */
#include "retangulo.h"

int	ft_area(t_retangulo r)
{
	return (r.largura * r.altura);
}

void	ft_dobra(t_retangulo *r)
{
	r->largura = r->largura * 2;
	r->altura = r->altura * 2;
}
```

```c
/* main.c (test, printf is allowed) */
#include <stdio.h>
#include "retangulo.h"

int	main(void)
{
	t_retangulo	r;

	r.largura = 3;
	r.altura = 4;
	printf("area = %d\n", ft_area(r));
	ft_dobra(&r);
	printf("depois de dobrar: %d x %d, ", r.largura, r.altura);
	printf("area = %d\n", ft_area(r));
	return (0);
}
```

```
area = 12
depois de dobrar: 6 x 8, area = 48
```

</details>
