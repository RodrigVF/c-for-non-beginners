# Aula 15 — Depurando com `gdb -tui`

⏱️ ~12 minutos · Arquivos: [`soma.c`](soma.c), [`conta.c`](conta.c)

> Antes: a aula [13](../13-erros/README.pt-BR.md) (erros e segfault) e a [14](../14-argc-argv/README.pt-BR.md) (`argc` e `argv`).

## A ideia central

Encher o código de `printf` para ver o valor das variáveis funciona, mas é lento: muda o código, recompila, roda, apaga tudo depois. O **`gdb`** (GNU Debugger) faz isso sem mexer no código. Ele roda o seu programa **devagar**: para numa linha que você escolhe, deixa você olhar qualquer variável e avançar uma linha por vez.

Com **`-tui`** (*text user interface*), o `gdb` divide o terminal em duas partes: o código-fonte em cima, com a linha atual marcada, e os comandos embaixo.

```
┌─soma.c─────────────────────────────────────────┐
│    8        i = 1;                              │
│    9        soma = 0;                           │
│   10        while (i < n)                       │
│   11        {                                   │
│B+>12            soma = soma + i;                │  ← > é a próxima linha a rodar
│   13            i++;                            │    B+ é um breakpoint
│   14        }                                   │
└────────────────────────────────────────────────┘
(gdb) print i                                        ← você digita aqui
$1 = 1
```

> 💡 Analogia: o programa normal é um filme. O `gdb` é o controle remoto: pausa, avança quadro a quadro e dá zoom em qualquer variável.

## Passo 0: compilar com `-g`

```bash
cc -Wall -Wextra -Werror -g soma.c ../util/ft_util.c -o soma
```

O `-g` guarda no executável a ligação entre o código de máquina e as **linhas** e **nomes** do seu `.c`. Sem ele, o `gdb` não sabe que linha está rodando nem como a variável `i` se chama. Não use otimização (`-O2`) enquanto depura: ela reordena e apaga variáveis.

Se o `gdb` não estiver instalado: `sudo apt install gdb` (Ubuntu e WSL).

## Os comandos que você vai usar sempre

| Comando | Atalho | O que faz |
|---|---|---|
| `break ft_soma_ate` | `b` | põe um **breakpoint**: o programa para ao entrar na função |
| `break soma.c:12` | `b` | para numa linha |
| `run` | `r` | começa a rodar (até o primeiro breakpoint) |
| `run banana` | `r banana` | roda passando argumentos (o `argv`) |
| `start` | | põe um breakpoint no `main` e roda |
| `next` | `n` | roda a linha atual **sem entrar** nas funções chamadas nela |
| `step` | `s` | roda a linha atual **entrando** na função chamada |
| `finish` | `fin` | roda até a função atual terminar e mostra o que ela devolveu |
| `continue` | `c` | segue até o próximo breakpoint (ou o fim) |
| `until 16` | `u 16` | segue até chegar na linha 16 (bom para sair de um laço) |
| `print i` | `p i` | mostra o valor de uma expressão: `p i`, `p str[2]`, `p *ptr`, `p soma + 1` |
| `display i` | | mostra `i` automaticamente a cada passo |
| `info locals` | `i lo` | mostra todas as variáveis locais |
| `watch i` | | para toda vez que `i` **muda** de valor |
| `backtrace` | `bt` | mostra a pilha de chamadas: quem chamou quem |
| `frame 1` | `f 1` | sobe para a função que chamou (para olhar as variáveis dela) |
| `info breakpoints` | `i b` | lista os breakpoints; `delete 1` apaga o número 1 |
| `quit` | `q` | sai |

Apertar **Enter** sem digitar nada repete o último comando: depois de um `next`, é só ir apertando Enter.

## Exemplo 1: um resultado errado

O [`soma.c`](soma.c) deveria somar de 1 até 5 e mostrar 15:

```bash
./soma
```

```
1 + 2 + 3 + 4 + 5 = 10
```

Abra no `gdb` com a interface de texto:

```bash
gdb -tui ./soma
```

Agora, na linha `(gdb)`, siga estes comandos:

```
(gdb) break ft_soma_ate
(gdb) run
Breakpoint 1, ft_soma_ate (n=5) at soma.c:8
(gdb) display i
(gdb) display soma
(gdb) next
(gdb) next
```

A seta `>` do quadro de cima anda junto. Repare que o `gdb` mostra a linha que **vai** rodar, e não a que acabou de rodar. Por isso, logo no breakpoint (linha 8, antes de `i = 1` rodar), `i` pode mostrar um valor qualquer: é o lixo da [aula 03](../03-tipos/README.pt-BR.md).

Em vez de apertar `next` até o fim, peça para ele parar sempre que `i` mudar:

```
(gdb) watch i
(gdb) continue
Old value = 1
New value = 2
1: i = 2
2: soma = 1
(gdb) continue
Old value = 2
New value = 3
1: i = 3
2: soma = 3
(gdb) continue
(gdb) continue
Old value = 4
New value = 5
1: i = 5
2: soma = 10
(gdb) continue
Watchpoint 2 deleted because the program has left the block in
which its expression is valid.
```

Pronto, achamos o bug: quando `i` chega a 5, o `while (i < n)` já é falso, e o 5 nunca é somado. A condição certa é `i <= n`. O `gdb` não corrige nada: ele mostra **o que realmente acontece**, e é você que compara com o que deveria acontecer.

## Exemplo 2: um segmentation fault

O [`conta.c`](conta.c) conta quantas letras `a` tem o primeiro argumento:

```bash
cc -Wall -Wextra -Werror -g conta.c ../util/ft_util.c -o conta
./conta banana
./conta
```

```
letras 'a': 3
letras 'a': Segmentation fault
```

Sem argumento, ele quebra. Rode no `gdb` sem nenhum breakpoint: ele para sozinho no crash.

```
$ gdb -tui ./conta
(gdb) run
Program received signal SIGSEGV, Segmentation fault.
0x00005555555551b4 in ft_conta_letra (str=0x0, letra=97 'a') at conta.c:10
```

Já temos a **linha** (10, o `while (str[i] != '\0')`) e uma pista: `str=0x0`, ou seja, `str` é `NULL`. Mas quem passou `NULL`? O `backtrace` mostra a pilha:

```
(gdb) bt
#0  ft_conta_letra (str=0x0, letra=97 'a') at conta.c:10
#1  main (argc=1, argv=0x7fffffffd908) at conta.c:23
(gdb) frame 1
23		ft_putnbr(ft_conta_letra(argv[1], 'a'));
(gdb) print argv[1]
$1 = 0x0
```

Com `argc = 1`, `argv[1]` é `NULL` (aula 14), e a função tentou ler `NULL[0]`. A correção fica no `main`: conferir `argc` antes de usar `argv[1]`.

Para depurar o caso que funciona, passe o argumento no `run`:

```
(gdb) break ft_conta_letra
(gdb) run banana
Breakpoint 1, ft_conta_letra (str=0x7fffffffdd41 "banana", letra=97 'a') at conta.c:8
(gdb) print str[1]
$1 = 97 'a'
(gdb) until 16
(gdb) print total
$2 = 3
```

`print` entende C: `str[1]`, `*str`, `total + 1` e `argv[1]` funcionam do jeito que você escreveria no código. Um `char` aparece como número **e** como letra (`97 'a'`).

## O modo `-tui` por dentro

| Tecla ou comando | O que faz |
|---|---|
| `Ctrl+X` e depois `A` | liga e desliga o modo tui (também dá para entrar com `gdb ./soma` e ligar depois) |
| `Ctrl+L` | redesenha a tela, quando a saída do programa bagunçar o quadro |
| `layout src` | só o código (o padrão) |
| `layout split` | código **e** assembly |
| `layout regs` | mostra também os registradores (não precisa por enquanto) |
| `focus cmd` / `focus src` | escolhe qual quadro recebe as setas do teclado |
| `↑` e `↓` | com foco no código, rolam o código; com foco no comando, voltam aos comandos anteriores |

> ⚠️ A saída do seu programa (o `write`) aparece **por cima** do quadro e pode bagunçar a tela. Não é problema seu nem do programa: aperte `Ctrl+L`.

## Dicas

- Coloque o breakpoint **antes** do ponto suspeito e avance com `next`. Use `step` só quando quiser entrar numa função sua.
- Se entrou sem querer numa função (um `step` a mais), `finish` sai dela.
- Recompilou? Não precisa sair do `gdb`: um novo `run` carrega o executável novo.
- Na primeira vez, o `gdb` do Ubuntu pergunta sobre *debuginfod*. Responda `n`. Para não perguntar mais:
  ```bash
  echo "set debuginfod enabled off" >> ~/.gdbinit
  ```
- O `gdb` e o `valgrind` se completam: o `gdb` mostra **onde** e **por que** o programa quebra; o `valgrind` acha leaks e acessos inválidos que nem sempre quebram.

## Mini-exercício

Corrija o `soma.c` e confira no `gdb`: ponha `watch soma`, rode e veja `soma` passar por 1, 3, 6, 10 e 15. Depois, use `finish` dentro de `ft_soma_ate` e veja o valor devolvido (`Value returned is $1 = 15`).

## Perguntas de fixação

1. Para que serve o `-g` na compilação?
2. Qual a diferença entre `next` e `step`?
3. Como fazer o programa parar toda vez que uma variável muda?
4. O programa deu segfault dentro de uma função. Como descobrir quem chamou essa função, e com que valores?
5. Como passar argumentos para o programa dentro do `gdb`?
6. A tela do `gdb -tui` ficou bagunçada. O que fazer?

<details>
<summary>Respostas</summary>

1. Guarda no executável as linhas e os nomes do código-fonte. Sem ele, o `gdb` não mostra o código nem as variáveis pelo nome.
2. `next` roda a linha inteira, sem entrar nas funções chamadas nela; `step` entra na função chamada.
3. Com `watch variavel`, e depois `continue`.
4. Com `bt` (backtrace), que mostra a pilha de chamadas com os argumentos de cada uma. `frame 1` sobe para quem chamou, e aí `print` mostra as variáveis de lá.
5. No `run`: `run banana`.
6. `Ctrl+L` redesenha a tela.

Mini-exercício: a correção é trocar `while (i < n)` por `while (i <= n)`. Com `watch soma`, cada `continue` mostra `Old value` e `New value`: 0 → 1, 1 → 3, 3 → 6, 6 → 10 e 10 → 15.

</details>
