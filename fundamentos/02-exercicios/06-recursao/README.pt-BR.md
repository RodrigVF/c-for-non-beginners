# Recursão

> Antes: aula [10](../../01-exemplos/10-recursao/README.pt-BR.md).

Mesmas regras gerais do Básico. Nestes exercícios, a função **deve ser recursiva** (sem `while`).

---

## Exercício 00: ft_factorial 🟢

```
Exercício 00: ft_factorial
Pasta              : ex00/
Arquivo            : ft_factorial.c
Funções permitidas : nenhuma
```

Escreva uma função **recursiva** que devolva o fatorial de `nb`. Se `nb` for negativo, devolva `0`. O fatorial de `0` é `1`. Não é preciso tratar overflow (resultados maiores que `INT_MAX`).

```c
int	ft_factorial(int nb);
```

```
ft_factorial(5)    →   120
ft_factorial(0)    →   1
ft_factorial(-5)   →   0
```

<details>
<summary>Dica</summary>

Comece pelos casos base (negativo; 0 e 1). O caso geral é `nb * ft_factorial(nb - 1)`.

</details>

---

## Exercício 01: ft_power 🟡

```
Exercício 01: ft_power
Pasta              : ex01/
Arquivo            : ft_power.c
Funções permitidas : nenhuma
```

Escreva uma função **recursiva** que devolva `nb` elevado a `power`. Se `power` for negativo, devolva `0`. Por convenção, `0` elevado a `0` é `1`. Não é preciso tratar overflow.

```c
int	ft_power(int nb, int power);
```

```
ft_power(2, 10)   →   1024
ft_power(-2, 3)   →   -8
ft_power(0, 0)    →   1
ft_power(2, -1)   →   0
```

<details>
<summary>Dica</summary>

Qual é o caso base que resolve tanto `5^0` quanto `0^0`?

</details>
