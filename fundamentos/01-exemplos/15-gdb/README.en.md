# Lesson 15 — Debugging with `gdb -tui`

⏱️ ~12 minutes · Files: [`soma.c`](soma.c), [`conta.c`](conta.c)

> Before this: lessons [13](../13-erros/README.en.md) (errors and segfaults) and [14](../14-argc-argv/README.en.md) (`argc` and `argv`).

## The core idea

Filling your code with `printf` to see variable values works, but it's slow: change the code, recompile, run, delete everything afterwards. **`gdb`** (GNU Debugger) does this without touching the code. It runs your program **slowly**: it stops at a line you choose, lets you look at any variable and move forward one line at a time.

With **`-tui`** (*text user interface*), `gdb` splits the terminal in two: the source code on top, with the current line marked, and the commands below.

```
┌─soma.c─────────────────────────────────────────┐
│    8        i = 1;                              │
│    9        soma = 0;                           │
│   10        while (i < n)                       │
│   11        {                                   │
│B+>12            soma = soma + i;                │  ← > is the next line to run
│   13            i++;                            │    B+ is a breakpoint
│   14        }                                   │
└────────────────────────────────────────────────┘
(gdb) print i                                        ← you type here
$1 = 1
```

(`soma` = "sum".)

> 💡 Analogy: a normal program is a movie. `gdb` is the remote control: it pauses, moves frame by frame and zooms in on any variable.

## Step 0: compile with `-g`

```bash
cc -Wall -Wextra -Werror -g soma.c ../util/ft_util.c -o soma
```

`-g` stores in the executable the link between the machine code and the **lines** and **names** in your `.c`. Without it, `gdb` doesn't know which line is running or that the variable is called `i`. Don't use optimization (`-O2`) while debugging: it reorders and removes variables.

If `gdb` isn't installed: `sudo apt install gdb` (Ubuntu and WSL).

## The commands you'll always use

| Command | Shortcut | What it does |
|---|---|---|
| `break ft_soma_ate` | `b` | sets a **breakpoint**: the program stops when it enters the function |
| `break soma.c:12` | `b` | stops at a line |
| `run` | `r` | starts running (until the first breakpoint) |
| `run banana` | `r banana` | runs with arguments (the `argv`) |
| `start` | | sets a breakpoint at `main` and runs |
| `next` | `n` | runs the current line **without entering** the functions it calls |
| `step` | `s` | runs the current line **entering** the called function |
| `finish` | `fin` | runs until the current function ends and shows what it returned |
| `continue` | `c` | goes on until the next breakpoint (or the end) |
| `until 16` | `u 16` | goes on until line 16 (good for leaving a loop) |
| `print i` | `p i` | shows the value of an expression: `p i`, `p str[2]`, `p *ptr`, `p soma + 1` |
| `display i` | | shows `i` automatically at every step |
| `info locals` | `i lo` | shows all the local variables |
| `watch i` | | stops every time `i` **changes** value |
| `backtrace` | `bt` | shows the call stack: who called whom |
| `frame 1` | `f 1` | goes up to the calling function (to look at its variables) |
| `info breakpoints` | `i b` | lists the breakpoints; `delete 1` removes number 1 |
| `quit` | `q` | quits |

Pressing **Enter** without typing anything repeats the last command: after one `next`, just keep pressing Enter.

## Example 1: a wrong result

[`soma.c`](soma.c) should add from 1 to 5 and show 15:

```bash
./soma
```

```
1 + 2 + 3 + 4 + 5 = 10
```

Open it in `gdb` with the text interface:

```bash
gdb -tui ./soma
```

Now, at the `(gdb)` prompt, follow these commands:

```
(gdb) break ft_soma_ate
(gdb) run
Breakpoint 1, ft_soma_ate (n=5) at soma.c:8
(gdb) display i
(gdb) display soma
(gdb) next
(gdb) next
```

The `>` arrow in the top panel moves along. Notice that `gdb` shows the line that **will** run, not the one that just ran. That's why, right at the breakpoint (line 8, before `i = 1` runs), `i` may show any value: it's the garbage from [lesson 03](../03-tipos/README.en.md).

Instead of pressing `next` until the end, ask it to stop whenever `i` changes:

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

There it is, we found the bug: when `i` reaches 5, `while (i < n)` is already false, and 5 is never added. The right condition is `i <= n`. `gdb` doesn't fix anything: it shows **what really happens**, and you compare it with what should happen.

## Example 2: a segmentation fault

[`conta.c`](conta.c) counts how many letters `a` the first argument has:

```bash
cc -Wall -Wextra -Werror -g conta.c ../util/ft_util.c -o conta
./conta banana
./conta
```

```
letras 'a': 3
letras 'a': Segmentation fault
```

Without an argument, it crashes. Run it in `gdb` with no breakpoints: it stops by itself at the crash.

```
$ gdb -tui ./conta
(gdb) run
Program received signal SIGSEGV, Segmentation fault.
0x00005555555551b4 in ft_conta_letra (str=0x0, letra=97 'a') at conta.c:10
```

We already have the **line** (10, the `while (str[i] != '\0')`) and a clue: `str=0x0`, that is, `str` is `NULL`. But who passed `NULL`? `backtrace` shows the stack:

```
(gdb) bt
#0  ft_conta_letra (str=0x0, letra=97 'a') at conta.c:10
#1  main (argc=1, argv=0x7fffffffd908) at conta.c:23
(gdb) frame 1
23		ft_putnbr(ft_conta_letra(argv[1], 'a'));
(gdb) print argv[1]
$1 = 0x0
```

With `argc = 1`, `argv[1]` is `NULL` (lesson 14), and the function tried to read `NULL[0]`. The fix goes in `main`: check `argc` before using `argv[1]`.

To debug the case that works, pass the argument to `run`:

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

`print` understands C: `str[1]`, `*str`, `total + 1` and `argv[1]` work the way you'd write them in code. A `char` shows up as a number **and** as a letter (`97 'a'`).

## Inside `-tui` mode

| Key or command | What it does |
|---|---|
| `Ctrl+X` then `A` | turns tui mode on and off (you can also start with `gdb ./soma` and turn it on later) |
| `Ctrl+L` | redraws the screen, when the program's output messes up the panel |
| `layout src` | only the code (the default) |
| `layout split` | code **and** assembly |
| `layout regs` | also shows the registers (you don't need it for now) |
| `focus cmd` / `focus src` | chooses which panel gets the arrow keys |
| `↑` and `↓` | with focus on the code, scroll the code; with focus on the commands, go through previous commands |

> ⚠️ Your program's output (the `write`) shows up **on top of** the panel and may mess up the screen. It's not your fault or the program's: press `Ctrl+L`.

## Tips

- Set the breakpoint **before** the suspicious spot and move forward with `next`. Use `step` only when you want to enter one of your functions.
- If you entered a function by accident (one `step` too many), `finish` leaves it.
- Recompiled? You don't need to quit `gdb`: a new `run` loads the new executable.
- The first time, Ubuntu's `gdb` asks about *debuginfod*. Answer `n`. To stop it from asking:
  ```bash
  echo "set debuginfod enabled off" >> ~/.gdbinit
  ```
- `gdb` and `valgrind` complement each other: `gdb` shows **where** and **why** the program crashes; `valgrind` finds leaks and invalid accesses that don't always crash.

## Mini exercise

Fix `soma.c` and check it in `gdb`: set `watch soma`, run it and see `soma` go through 1, 3, 6, 10 and 15. Then use `finish` inside `ft_soma_ate` and look at the returned value (`Value returned is $1 = 15`).

## Check yourself

1. What is `-g` for when compiling?
2. What's the difference between `next` and `step`?
3. How do you make the program stop every time a variable changes?
4. The program segfaulted inside a function. How do you find out who called that function, and with which values?
5. How do you pass arguments to the program inside `gdb`?
6. The `gdb -tui` screen got messed up. What do you do?

<details>
<summary>Answers</summary>

1. It stores the source code's lines and names in the executable. Without it, `gdb` can't show the code or the variables by name.
2. `next` runs the whole line, without entering the functions it calls; `step` enters the called function.
3. With `watch variable`, and then `continue`.
4. With `bt` (backtrace), which shows the call stack with each call's arguments. `frame 1` goes up to the caller, and then `print` shows the variables there.
5. In `run`: `run banana`.
6. `Ctrl+L` redraws the screen.

Mini exercise: the fix is to change `while (i < n)` to `while (i <= n)`. With `watch soma`, each `continue` shows `Old value` and `New value`: 0 → 1, 1 → 3, 3 → 6, 6 → 10 and 10 → 15.

</details>
