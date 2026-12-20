# Validação do modo clean

Base: `b03a2876651ae88743037329418e94128a29a317` do Monkeytype.

## Verificações executadas

- 135 testes passaram com Vitest 4.1.0, incluindo o fluxo do cronômetro, contador de palavras, resultados e reinício.
- Build do frontend com Vite e checagens de tipo e estilo nos arquivos alterados aprovados.
- `git diff --check` aprovado.

## Ainda pendente

- Conferir visualmente em um navegador a centralização, a troca de modos, os acentos, a perda de foco, o reinício e a exibição automática do resultado.

A sessão bloqueia a inicialização do navegador de testes.

Os comandos de verificação e de execução local estão no [README](../README.md).
