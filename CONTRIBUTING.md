# Como contribuir

Este projeto é **open-source** e aceita contribuições: correções de texto, explicações melhores, exercícios novos ou trilhas inteiras.

## Antes de abrir um pull request

1. **Código C** segue a convenção deste material e compila com `cc -Wall -Wextra -Werror`.
2. **Exercícios da trilha `fundamentos/`** precisam de teste em `fundamentos/testes/<nome>/`. Confira com:
   ```bash
   cd fundamentos && ./testes/rodar_todos.sh --resposta
   ```
3. **Site:** gere de novo e inclua a pasta `docs/` no commit:
   ```bash
   python3 site/build.py
   ```
4. **Conteúdo próprio.** Escreva exercícios e textos seus; não copie material de cursos ou livros sem permissão.

## Licença das contribuições

Ao contribuir, você concorda que o seu código fica sob a licença [MIT](LICENSE) e os seus textos sob a [CC BY 4.0](LICENSE-CONTEUDO.md), como o resto do projeto.
