# Preparar o ambiente

Uma vez só, antes da primeira aula. Leva uns 5 minutos.

## Instalar as ferramentas (Ubuntu ou WSL)

```bash
sudo apt update
sudo apt install build-essential valgrind gdb manpages-dev git
```

- `build-essential` traz o `cc` e o `make`.
- `valgrind` encontra leaks (aula 09).
- `gdb` segue o programa linha por linha (aula 15).
- `manpages-dev` traz as seções 2 e 3 do `man` (`man 2 write`, `man 3 malloc`).

## Editor

**VS Code:** instale a extensão **WSL** no Windows, entre na pasta pelo terminal do Ubuntu e rode `code .`. A pasta [`.vscode/`](../.vscode/settings.json), na raiz do repositório, já configura tabs de largura 4 (sem espaços) e uma régua na coluna 80.

> 💡 Guarde seus arquivos **dentro do Linux** (`~/...`), não em `/mnt/c/...`. No disco do Windows, as permissões de arquivo não funcionam direito, e os exercícios de shell dependem delas.

## Conferindo

```bash
cc --version && valgrind --version && gdb --version | head -1
```

Se os três comandos mostram uma versão, está tudo pronto. Depois, baixe o material:

```bash
git clone https://github.com/RodrigVF/c-for-non-beginners.git
cd c-for-non-beginners/fundamentos
./run.sh --lista
```

O último comando lista os exercícios que o `run.sh` sabe testar.

