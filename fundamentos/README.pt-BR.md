# Fundamentos de C

Para quem **já programa** em outra linguagem e nunca escreveu C. O foco é o que é específico de C: a sintaxe, por que ela é assim, a memória, os ponteiros e o terminal. São 15 aulas curtas, 32 exercícios com teste automático e resposta comentada e 4 simulados.

## Antes de começar

1. **Instale as ferramentas**, uma vez só (Ubuntu ou WSL):
   ```bash
   sudo apt install build-essential valgrind gdb manpages-dev git
   ```
   No Windows, use o WSL e guarde os arquivos **dentro do Linux** (`~/`), não em `/mnt/c/`. Detalhes em [Preparar o ambiente](ambiente.pt-BR.md).
2. **Siga os assuntos em ordem.** Cada assunto traz as aulas e, logo depois, os exercícios. As aulas dependem umas das outras.
3. **Escreva as soluções em `minha-versao/` e teste com o `run.sh`**, de dentro de `fundamentos/`:
   ```bash
   ./run.sh ft_putchar
   ```
   Ele compila com `-Wall -Wextra -Werror`, compara a saída e roda o `valgrind`. Veja [como fazer os exercícios](02-exercicios/README.pt-BR.md).
4. **Siga a convenção de estilo:** só `while`, funções curtas, `write` em vez de `printf`. As regras estão em [Convenção de estilo](convencao.pt-BR.md).
5. **Só abra a resposta depois de tentar**, por uns 20 minutos. Mesmo acertando, leia os "erros comuns".

Quer um ritmo? O [plano de 7 dias](plano.pt-BR.md) diz quanto fazer por dia.

<!-- so-github -->
## Assuntos

1. **Primeiros passos:** aulas [01](01-exemplos/01-anatomia/README.pt-BR.md) a [05](01-exemplos/05-if-while/README.pt-BR.md) · [exercícios do básico](02-exercicios/02-basico/README.pt-BR.md)
2. **Terminal e Git:** aulas [11](01-exemplos/11-shell/README.pt-BR.md) e [12](01-exemplos/12-git/README.pt-BR.md) · [exercícios de shell](02-exercicios/01-shell/README.pt-BR.md)
3. **Erros e depuração:** aulas [13](01-exemplos/13-erros/README.pt-BR.md) e [15](01-exemplos/15-gdb/README.pt-BR.md)
4. **Funções e ponteiros:** aulas [06](01-exemplos/06-funcoes/README.pt-BR.md) e [08](01-exemplos/08-ponteiros/README.pt-BR.md) · [exercícios](02-exercicios/03-ponteiros/README.pt-BR.md)
5. **Arrays e strings:** aula [07](01-exemplos/07-arrays-strings/README.pt-BR.md) · [exercícios](02-exercicios/04-strings/README.pt-BR.md)
6. **Memória dinâmica:** aula [09](01-exemplos/09-malloc/README.pt-BR.md) · [exercícios](02-exercicios/05-memoria/README.pt-BR.md)
7. **Recursão:** aula [10](01-exemplos/10-recursao/README.pt-BR.md) · [exercícios](02-exercicios/06-recursao/README.pt-BR.md)
8. **Programas com argumentos:** aula [14](01-exemplos/14-argc-argv/README.pt-BR.md) · [exercícios](02-exercicios/07-programas/README.pt-BR.md)
9. **Desafios:** [exercícios](02-exercicios/08-desafios/README.pt-BR.md)
10. **Simulados:** [4 treinos cronometrados](02-exercicios/simulados/README.pt-BR.md)
<!-- /so-github -->
