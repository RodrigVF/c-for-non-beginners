# 04 — Listas ligadas

⏱️ ~12 minutos · Arquivos: [`lista.h`](exemplo/lista.h), [`lista.c`](exemplo/lista.c), [`main.c`](exemplo/main.c)

## A ideia central

Um array é um bloco só, com tamanho fixo. Para "crescer", é preciso alocar outro bloco maior e copiar tudo. Uma **lista ligada** resolve isso de outro jeito: cada elemento é um bloco separado (um **nó**), e cada nó guarda o endereço do próximo.

```c
typedef struct s_no
{
	int			valor;
	struct s_no	*prox;
}	t_no;
```

Repare que, dentro da struct, o campo é `struct s_no *` e não `t_no *`: nessa linha o `typedef` ainda não terminou, então o apelido `t_no` ainda não existe.

```
lista
  │
  ▼
┌────┬──────┐    ┌────┬──────┐    ┌────┬──────┐
│ 10 │ prox─┼───>│ 20 │ prox─┼───>│ 30 │ NULL │
└────┴──────┘    └────┴──────┘    └────┴──────┘
```

- A variável `lista` é só um ponteiro para o **primeiro** nó.
- O último nó tem `prox = NULL`: é assim que se sabe que a lista acabou.
- Uma lista **vazia** é `lista = NULL`.
- Os nós podem estar em qualquer lugar da memória: cada um vem de um `malloc` diferente.

> 💡 Analogia: uma caça ao tesouro. Cada pista diz onde está a próxima. Para chegar na quinta, é preciso passar pelas quatro primeiras.

## Array ou lista?

| | Array | Lista ligada |
|---|---|---|
| Pegar o elemento `i` | na hora: `tab[i]` | percorre `i` nós |
| Pôr no início | move todos os elementos | só troca dois ponteiros |
| Crescer | realoca e copia tudo | um `malloc` por nó |
| Memória extra | nenhuma | um ponteiro por nó |

## Criando um nó

```c
t_no	*ft_novo(int valor)
{
	t_no	*no;

	no = malloc(sizeof(t_no));
	if (no == NULL)
		return (NULL);
	no->valor = valor;
	no->prox = NULL;
	return (no);
}
```

Sempre deixe `prox = NULL` num nó novo. Lixo nesse campo vira um ponteiro para lugar nenhum.

## Percorrendo: o laço que você vai escrever mil vezes

```c
while (lista != NULL)
{
	printf("%d -> ", lista->valor);
	lista = lista->prox;
}
```

`lista` aqui é uma **cópia** do ponteiro (parâmetro da função), então andar com ela não estraga a lista de quem chamou.

## Por que `t_no **lista` para mudar o início?

Para pôr um nó no começo, o ponteiro `lista` de quem chamou precisa mudar: ele vai apontar para o nó novo. Lembra da [aula de ponteiros](../../../fundamentos/01-exemplos/08-ponteiros/README.pt-BR.md)? Para uma função mudar uma variável, ela recebe o **endereço** da variável. A variável aqui já é um ponteiro, então a função recebe um ponteiro para ponteiro.

```c
void	ft_add_inicio(t_no **lista, t_no *novo)
{
	novo->prox = *lista;   /* o novo aponta para o antigo primeiro */
	*lista = novo;         /* quem chamou passa a apontar para o novo */
}
```

```
antes:   lista ──> [20] ──> [30] ──> NULL        novo ──> [10]

1. novo->prox = *lista;      novo ──> [10] ──> [20] ──> [30] ──> NULL
2. *lista = novo;            lista ──> [10] ──> [20] ──> [30] ──> NULL
```

A ordem importa: se você fizer o passo 2 primeiro, perde o endereço do `[20]`.

## Liberando: guarde o próximo antes do `free`

```c
while (*lista != NULL)
{
	seguinte = (*lista)->prox;   /* depois do free, não dá mais para ler */
	free(*lista);
	*lista = seguinte;
}
```

Depois de `free(no)`, ler `no->prox` é acesso a memória liberada (o `valgrind` acusa "Invalid read"). Por isso o endereço do próximo é guardado **antes**. No fim, `*lista` vale `NULL`, e quem chamou não fica com um ponteiro solto.

## Rodando o exemplo

```bash
cd exemplo
cc -Wall -Wextra -Werror main.c lista.c
./a.out
```

```
NULL
10 -> 20 -> 30 -> NULL
primeiro: 10, segundo: 20
NULL
```

Os nós foram postos na ordem 30, 20, 10, sempre no início, por isso a lista sai `10 -> 20 -> 30`. Rode também com `valgrind ./a.out`: nenhum leak.

## Erros comuns

| Erro | O que acontece |
|---|---|
| Esquecer `prox = NULL` no nó novo | o laço segue um endereço de lixo: segmentation fault |
| Andar com `*lista` em vez de uma cópia | quem chamou perde o início da lista |
| `free(no)` e depois `no->prox` | leitura de memória liberada |
| Não tratar a lista vazia | `lista->valor` com `lista == NULL`: segmentation fault |

## Mini-exercício

Escreva `int	ft_soma(t_no *lista)`, que devolve a soma dos valores da lista (0 para a lista vazia). Teste com a lista do exemplo: deve dar 60.

## Perguntas de fixação

1. Como se sabe que uma lista ligada acabou?
2. Como se representa uma lista vazia?
3. Por que `ft_add_inicio` recebe `t_no **` e não `t_no *`?
4. Por que guardar `prox` numa variável antes do `free`?
5. Por que o campo dentro da struct é `struct s_no *` e não `t_no *`?

<details>
<summary>Respostas</summary>

1. O último nó tem `prox == NULL`.
2. Com o ponteiro do início valendo `NULL`.
3. Porque a função precisa mudar o ponteiro de quem chamou (o início da lista). Para mudar uma variável, a função recebe o endereço dela, e o endereço de um `t_no *` é um `t_no **`.
4. Depois do `free`, o nó não pode mais ser lido. Sem guardar antes, o resto da lista se perde (e vaza).
5. Porque, naquela linha, o `typedef` ainda não terminou: o nome `t_no` só existe depois do `}	t_no;`.

Mini-exercício:

```c
int	ft_soma(t_no *lista)
{
	int	soma;

	soma = 0;
	while (lista != NULL)
	{
		soma = soma + lista->valor;
		lista = lista->prox;
	}
	return (soma);
}
```

</details>

Para praticar: [exercícios de listas ligadas](../../02-exercicios/01-listas/README.pt-BR.md).
