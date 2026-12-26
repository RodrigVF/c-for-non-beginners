# C Fundamentals

For people who **already program** in another language and have never written C. The focus is on what is specific to C: the syntax, why it is the way it is, memory, pointers and the terminal. There are 15 short lessons, 32 exercises with automated tests and commented answers, and 4 mock exams.

## Before you start

1. **Install the tools**, just once (Ubuntu or WSL):
   ```bash
   sudo apt install build-essential valgrind gdb manpages-dev git
   ```
   On Windows, use WSL and keep the files **inside Linux** (`~/`), not in `/mnt/c/`. Details in [Set up your environment](ambiente.md).
2. **Follow the topics in order.** Each topic has the lessons and, right after, the exercises. The lessons build on each other.
3. **Write your solutions in `minha-versao/` and test them with `run.sh`**, from inside `fundamentos/`:
   ```bash
   ./run.sh ft_putchar
   ```
   It compiles with `-Wall -Wextra -Werror`, compares the output and runs `valgrind`. See [how to do the exercises](02-exercicios/).
4. **Follow the style guide:** only `while`, short functions, `write` instead of `printf`. The rules are in [Style guide](convencao.md).
5. **Only open the answer after trying**, for about 20 minutes. Even if you got it right, read the "common mistakes".

Want a pace to follow? The [7-day plan](plano.md) says how much to do each day.

<!-- so-github -->
## Topics

1. **First steps:** lessons [01](01-exemplos/01-anatomia/) to [05](01-exemplos/05-if-while/) · [basics exercises](02-exercicios/02-basico/)
2. **Terminal and Git:** lessons [11](01-exemplos/11-shell/) and [12](01-exemplos/12-git/) · [shell exercises](02-exercicios/01-shell/)
3. **Errors and debugging:** lessons [13](01-exemplos/13-erros/) and [15](01-exemplos/15-gdb/)
4. **Functions and pointers:** lessons [06](01-exemplos/06-funcoes/) and [08](01-exemplos/08-ponteiros/) · [exercises](02-exercicios/03-ponteiros/)
5. **Arrays and strings:** lesson [07](01-exemplos/07-arrays-strings/) · [exercises](02-exercicios/04-strings/)
6. **Dynamic memory:** lesson [09](01-exemplos/09-malloc/) · [exercises](02-exercicios/05-memoria/)
7. **Recursion:** lesson [10](01-exemplos/10-recursao/) · [exercises](02-exercicios/06-recursao/)
8. **Programs with arguments:** lesson [14](01-exemplos/14-argc-argv/) · [exercises](02-exercicios/07-programas/)
9. **Challenges:** [exercises](02-exercicios/08-desafios/)
10. **Mock exams:** [4 timed sessions](02-exercicios/simulados/)
<!-- /so-github -->
