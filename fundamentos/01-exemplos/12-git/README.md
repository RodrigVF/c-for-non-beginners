# Lesson 12 — Basic Git

⏱️ ~7 minutes

## Why git

**Git** keeps the history of your code: every version you save is recorded, and you can go back to any of them. With a service like GitHub, that history is also stored outside your computer, which works as a backup and lets you work in a group.

Almost every programming project uses git. It's worth keeping your exercises in a repository from the start.

## The cycle in 4 commands

```
  your folder         staging area             local history           server
(working dir) ──add──> (staging) ──commit──> (.git repository) ──push──> (remote)
```

```bash
git clone <repository-url> my-exercises   # 1. downloads the repository (once)
cd my-exercises
mkdir ex00
# ... write ex00/ft_putchar.c ...
git add ex00/ft_putchar.c              # 2. chooses what goes in the commit
git commit -m "ex00: ft_putchar"       # 3. saves a local "snapshot"
git push                               # 4. sends it to the server
```

> 💡 Analogy: `add` is putting things in the box, `commit` is closing and labeling the box, `push` is mailing the box. Without `push`, the box is closed, but still at your house.

Commands to find your bearings:

```bash
git status          # what changed, what is staged
git log --oneline   # commit history
git diff            # what changed and isn't staged yet
```

Run `git status` **before every commit and after every push**. It's the most useful command.

## Organizing the exercises

One folder per exercise, with predictable names, makes the repository easy to navigate (and it's the layout this material's `run.sh` understands):

```
my-exercises/                  ← repository root
├── ex00/
│   └── ft_putchar.c
├── ex01/
│   └── ft_print_alphabet.c
└── ex02/
    └── ft_print_numbers.c
```

Things to watch:

- **Exact names** for folders and files (`ex00`, not `Ex00` or `ex0`; `ft_putchar.c`, not `putchar.c`).
- **Only what matters in the repository.** No `a.out`, `.o` or temporary files. A `.gitignore` helps, but it's best to look at `git status` and avoid `git add .` without checking.
- **No `main`** in function files (lesson 02): the test `main.c` is kept separate.

## Common git mistakes

| Situation | What to do |
|---|---|
| `git commit` asks you to set your name/email | `git config --global user.name "Your Name"` and `git config --global user.email "your_email"` |
| I `add`ed the wrong file | `git restore --staged file` (takes it out of staging) |
| I committed a file I shouldn't have | `git rm --cached file`, then `commit` and `push` |
| `push` rejected (`rejected`, `fetch first`) | someone (or you, on another machine) pushed first: `git pull` and then `git push` |

## Recommended flow for each exercise

```bash
# 1. write ex03/ft_is_negative.c
# 2. test with a main.c OUTSIDE the repository
cc -Wall -Wextra -Werror ex03/ft_is_negative.c ~/testes/main.c && ./a.out
# 3. save
git add ex03/ft_is_negative.c
git commit -m "ex03: ft_is_negative"
git push
git status
```

## Practice now

Create a local repository to practice the full cycle, without an account on any service:

```bash
mkdir -p ~/git-practice/remote && cd ~/git-practice/remote && git init --bare
cd ~/git-practice && git clone remote my-exercises && cd my-exercises
mkdir ex00 && touch ex00/ft_putchar.c
git add ex00/ft_putchar.c && git commit -m "ex00" && git push
git log --oneline
```

`git init --bare` creates a "server" repository on your machine, just for practice.

## It's normal to find this odd

Having three "places" (folder, staging, repository) and a fourth (server) feels like red tape. The advantage is that you choose exactly what goes into each commit, and each commit becomes a point you can return to.

## Check yourself

1. Is a file that was committed but not pushed already on the server?
2. What is `git add` for?
3. Why not run `git add .` without thinking?
4. Which command shows what will go into the next commit?
5. Where does the test `main.c` go?

<details>
<summary>Answers</summary>

1. No. It's only in the local history; `push` is what sends it to the server.
2. Choosing which changes go into the next commit (putting them in staging).
3. Because it adds everything, including `a.out`, `main.c` and other files that shouldn't go to the repository.
4. `git status` (and `git diff --staged` to see the contents).
5. Outside the exercise folder (or, at the very least, never added to git).

</details>
