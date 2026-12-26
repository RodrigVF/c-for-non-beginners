# 05 — Árvores binárias de busca

⏱️ ~15 minutos · Arquivos: [`arvore.h`](exemplo/arvore.h), [`arvore.c`](exemplo/arvore.c), [`main.c`](exemplo/main.c)

> Antes: a aula de [listas ligadas](../04-listas-ligadas/README.pt-BR.md) e a de [recursão](../../../fundamentos/01-exemplos/10-recursao/README.pt-BR.md) da trilha Fundamentos de C.

## A ideia central

Numa lista, cada nó aponta para **um** próximo. Numa **árvore binária**, cada nó aponta para até **dois**: um filho à esquerda e um à direita.

```c
typedef struct s_arvore
{
	int				valor;
	struct s_arvore	*esq;
	struct s_arvore	*dir;
}	t_arvore;
```

```
                 ┌────┐
       raiz ───> │ 50 │
                 └────┘
               ╱        ╲
          ┌────┐        ┌────┐
          │ 30 │        │ 70 │
          └────┘        └────┘
          ╱    ╲        ╱    ╲
       [20]   [40]   [60]   [80]      ← folhas: esq e dir valem NULL
```

| Palavra | Significado |
|---|---|
| raiz | o nó de cima, o ponto de entrada (`raiz` é um `t_arvore *`) |
| filho | o nó apontado por `esq` ou por `dir` |
| folha | nó sem filhos (`esq == NULL` e `dir == NULL`) |
| subárvore | um filho e tudo o que está abaixo dele: também é uma árvore |
| altura | quantos nós há no caminho mais longo da raiz até uma folha |

## A regra da árvore de **busca**

Uma árvore binária de busca (em inglês, *binary search tree* ou BST) segue uma regra em **todo** nó:

- tudo o que está à **esquerda** é **menor** que ele;
- tudo o que está à **direita** é **maior** que ele.

Na figura: 20 e 40 (à esquerda do 30) são menores que 50, e 60 e 80 são maiores. Neste material, valores repetidos não entram.

> 💡 Analogia: adivinhar um número de 1 a 100 com "maior" ou "menor". Cada pergunta descarta metade. Numa árvore equilibrada, cada passo para baixo também descarta metade dos nós.

## Buscar: um caminho só

Para saber se o 40 está na árvore: 40 < 50, vai para a esquerda; 40 > 30, vai para a direita; achou. Só três nós visitados, em vez de percorrer tudo.

```c
int	ft_contem(t_arvore *raiz, int valor)
{
	while (raiz != NULL)
	{
		if (valor == raiz->valor)
			return (1);
		if (valor < raiz->valor)
			raiz = raiz->esq;
		else
			raiz = raiz->dir;
	}
	return (0);
}
```

Chegar a `NULL` quer dizer que o valor não está lá: seria naquele lugar que ele ficaria.

## Inserir: descer até um `NULL`

Inserir é buscar até achar o `NULL` onde o valor deveria estar e pôr um nó novo ali. Como o `NULL` que vai mudar é um campo (`esq` ou `dir`) ou a própria `raiz` de quem chamou, a função recebe um **ponteiro para ponteiro**, igual ao `ft_add_inicio` da aula de listas.

```c
void	ft_insere(t_arvore **raiz, int valor)
{
	if (*raiz == NULL)
	{
		*raiz = malloc(sizeof(t_arvore));
		if (*raiz == NULL)
			return ;
		(*raiz)->valor = valor;
		(*raiz)->esq = NULL;
		(*raiz)->dir = NULL;
	}
	else if (valor < (*raiz)->valor)
		ft_insere(&(*raiz)->esq, valor);
	else if (valor > (*raiz)->valor)
		ft_insere(&(*raiz)->dir, valor);
}
```

`&(*raiz)->esq` é "o endereço do campo `esq` do nó atual". Quando a recursão chega num `NULL`, ela escreve o nó novo **direto nesse campo**, e ele já fica ligado ao pai.

A **ordem** de inserção decide o formato da árvore. Inserindo 1, 2, 3, 4 nessa ordem, cada um vai para a direita do anterior, e a árvore vira uma "lista torta", com altura 4:

```
1
 ╲
  2
   ╲
    3
     ╲
      4
```

## Percorrer: a recursão faz o trabalho

Quase toda função de árvore tem o mesmo formato: "se for `NULL`, caso base; senão, faça algo com o nó e chame a função para os dois filhos".

```c
void	ft_mostra_em_ordem(t_arvore *raiz)
{
	if (raiz == NULL)
		return ;
	ft_mostra_em_ordem(raiz->esq);   /* 1. tudo o que é menor */
	printf("%d ", raiz->valor);      /* 2. o próprio nó */
	ft_mostra_em_ordem(raiz->dir);   /* 3. tudo o que é maior */
}
```

Esse percurso se chama **em ordem** (*in-order*). Numa árvore de busca, ele mostra os valores **ordenados**: primeiro os menores, depois o nó, depois os maiores, em todo nó.

| Percurso | Ordem | Serve para |
|---|---|---|
| pré-ordem | nó, esquerda, direita | copiar a árvore, desenhar |
| em ordem | esquerda, nó, direita | listar ordenado |
| pós-ordem | esquerda, direita, nó | **liberar** (os filhos antes do pai) |

## Liberar: os filhos primeiro

```c
void	ft_libera(t_arvore **raiz)
{
	if (*raiz == NULL)
		return ;
	ft_libera(&(*raiz)->esq);
	ft_libera(&(*raiz)->dir);
	free(*raiz);
	*raiz = NULL;
}
```

É uma pós-ordem: se o pai fosse liberado primeiro, não daria mais para ler `esq` e `dir`, e os filhos vazariam.

## Rodando o exemplo

```bash
cd exemplo
cc -Wall -Wextra -Werror main.c arvore.c
./a.out
```

```
em ordem: 20 30 40 50 60 70 80 
raiz: 50, esquerda: 30, direita: 70
tem 40? 1  tem 45? 0
depois de liberar: raiz == NULL
```

Os valores entraram na ordem 50, 30, 70, 20, 40, 60, 80 e saíram ordenados. Rode também com `valgrind ./a.out`.

## Erros comuns

| Erro | O que acontece |
|---|---|
| Esquecer `esq = NULL` e `dir = NULL` no nó novo | a recursão segue lixo: segmentation fault |
| `ft_insere(t_arvore *raiz, ...)` (um `*` só) | o nó novo é ligado numa cópia e se perde (leak) |
| Liberar o pai antes dos filhos | leitura de memória liberada e leak dos filhos |
| Esquecer o caso `NULL` na recursão | `raiz->esq` com `raiz == NULL`: segmentation fault |

## Mini-exercício

Escreva `int	ft_menor(t_arvore *raiz)`, que devolve o menor valor de uma árvore de busca **não vazia**. Dica: onde fica o menor? Teste com a árvore do exemplo: deve dar 20.

## Perguntas de fixação

1. Qual é a regra de uma árvore binária de **busca**?
2. Por que buscar numa árvore equilibrada é mais rápido que numa lista?
3. Por que `ft_insere` recebe `t_arvore **`?
4. Qual percurso mostra os valores ordenados?
5. Por que liberar usa pós-ordem?
6. Inserindo 1, 2, 3, 4, 5 nessa ordem, qual é a altura da árvore?

<details>
<summary>Respostas</summary>

1. Em todo nó, o que está à esquerda é menor e o que está à direita é maior.
2. Porque cada passo para baixo descarta uma subárvore inteira. Numa árvore equilibrada com 1000 nós, são uns 10 passos; numa lista, até 1000.
3. Porque o `NULL` que vira nó novo pertence a quem chamou (a `raiz` ou o campo `esq`/`dir` do pai), e a função precisa escrever nele.
4. Em ordem: esquerda, nó, direita.
5. Porque, depois do `free` do pai, não dá mais para ler `esq` e `dir`. Os filhos têm que ser liberados antes.
6. 5: cada valor vai para a direita do anterior, e a árvore vira uma lista.

Mini-exercício:

```c
int	ft_menor(t_arvore *raiz)
{
	while (raiz->esq != NULL)
		raiz = raiz->esq;
	return (raiz->valor);
}
```

O menor valor é o que está mais à esquerda: basta descer pela esquerda até não dar mais.

</details>

Para praticar: [exercícios de árvores binárias](../../02-exercicios/02-arvores/README.pt-BR.md).
