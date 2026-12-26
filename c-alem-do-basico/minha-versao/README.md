# minha-versao/ ("my version")

Write **your** solutions here. `run.sh` looks for the files by name, in any subfolder. Suggested layout:

```
minha-versao/
├── 01-listas/
│   ├── ex00/ft_lista_novo.c
│   ├── ex01/ft_lista_add_inicio.c
│   └── ...
└── 02-arvores/
    ├── ex00/ft_arvore_novo.c
    └── ...
```

Then, from inside `c-alem-do-basico/`:

```bash
./run.sh ft_lista_novo
```

Don't put a `main` or the `struct` in your files: the test `main.c` is in `testes/`, and the `struct` is in `include/`.
