# Simulado 04 com programas (40 minutos)

> Sem consulta, na ordem, com o cronômetro ligado.
> Antes: aula [14 (`argc` e `argv`)](../../01-exemplos/14-argc-argv/README.pt-BR.md) e o módulo [programas](../07-programas/README.pt-BR.md).

Todos os exercícios deste simulado são **programas**: o arquivo tem `main`.

| Nível | Exercício | Tempo sugerido |
|---|---|---|
| 0 | `ft_last_arg` 🟢 | 6 min |
| 1 | `ft_show_args` 🟢 | 6 min |
| 2 | `ft_rev_args` 🟢 | 8 min |
| 3 | `ft_sort_args` 🟡 | 20 min |

---

## Nível 0

```
Exercício          : ft_last_arg
Arquivo            : ft_last_arg.c
Funções permitidas : write
```

Escreva um programa que mostre o **último** argumento recebido, seguido de `\n`. Sem argumentos, mostra só o `\n`.

```
$> ./ft_last_arg um dois tres
tres
$> ./ft_last_arg
$> ./ft_last_arg "Abc 123"
Abc 123
```

(Na segunda chamada, a saída é uma linha vazia.)

---

## Nível 1

```
Exercício          : ft_show_args
Arquivo            : ft_show_args.c
Funções permitidas : write
```

Mostre cada argumento, um por linha, sem o nome do programa.

---

## Nível 2

```
Exercício          : ft_rev_args
Arquivo            : ft_rev_args.c
Funções permitidas : write
```

Mostre os argumentos em ordem inversa, um por linha, sem o nome do programa.

---

## Nível 3

```
Exercício          : ft_sort_args
Arquivo            : ft_sort_args.c
Funções permitidas : write
```

Mostre os argumentos em ordem ASCII crescente (a ordem do `strcmp`), um por linha, sem o nome do programa.

---

Ao terminar:

```bash
./run.sh ft_last_arg
./run.sh ft_show_args
./run.sh ft_rev_args
./run.sh ft_sort_args
```
