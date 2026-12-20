# Simulado 01 (30 minutos)

> Sem consulta, na ordem, com o cronômetro ligado.

| Nível | Exercício | Tempo sugerido |
|---|---|---|
| 0 | `ft_print_reverse_alphabet` 🟢 | 5 min |
| 1 | `ft_strlen` 🟢 | 5 min |
| 2 | `ft_swap` 🟢 | 5 min |
| 3 | `ft_strrev` 🟡 | 15 min |

---

## Nível 0

```
Exercício          : ft_print_reverse_alphabet
Arquivo            : ft_print_reverse_alphabet.c
Funções permitidas : write
```

Escreva uma função que mostre o alfabeto em minúsculas em ordem **decrescente**, numa única linha, a partir de `z`. Sem quebra de linha.

```c
void	ft_print_reverse_alphabet(void);
```

```
zyxwvutsrqponmlkjihgfedcba
```

---

## Nível 1

```
Exercício          : ft_strlen
Arquivo            : ft_strlen.c
Funções permitidas : nenhuma
```

Escreva uma função que devolva o número de caracteres de uma string, sem contar o `'\0'`.

```c
int	ft_strlen(char *str);
```

---

## Nível 2

```
Exercício          : ft_swap
Arquivo            : ft_swap.c
Funções permitidas : nenhuma
```

Escreva uma função que troque os valores de dois inteiros cujos endereços são recebidos.

```c
void	ft_swap(int *a, int *b);
```

---

## Nível 3

```
Exercício          : ft_strrev
Arquivo            : ft_strrev.c
Funções permitidas : nenhuma
```

Escreva uma função que inverta a string recebida, no lugar, e devolva o próprio ponteiro.

```c
char	*ft_strrev(char *str);
```

```
"Abc 123"   →   "321 cbA"
""             →   ""
```

---

Ao terminar:

```bash
./run.sh ft_print_reverse_alphabet
./run.sh ft_strlen
./run.sh ft_swap
./run.sh ft_strrev
```
