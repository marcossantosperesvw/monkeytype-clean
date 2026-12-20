# Validação do modo clean

Base: `b03a2876651ae88743037329418e94128a29a317` do Monkeytype.

## Executado neste ambiente

- 28 testes unitários aprovados: 22 de interpretação dos atalhos e 6 de configuração independente do backend.
- Testes executados isoladamente com Vitest 4.1.11 disponível no ambiente. O lockfile original do projeto permanece intacto.
- Compilação do novo SCSS com Sass aprovada.
- Checagem de sintaxe dos arquivos TS/TSX alterados com esbuild aprovada.
- `git diff --check` aprovado.

## Ainda pendente

- Executar os testes integrados `CleanMode.page-spec.tsx` e a suíte original com o checkout completo e suas dependências.
- Executar build, typecheck, lint, stylelint e Oxfmt com as versões do lockfile.
- Conferir visualmente em um navegador: centralização, troca de modos, acentos, perda de foco, conclusão, reinício e resultado sob demanda.

O terminal deste ambiente estava sem acesso de rede, sem as dependências completas do Monkeytype e sem Oxfmt no cache. Nenhum navegador estava conectado. Por isso, as verificações acima não equivalem a um teste completo do aplicativo em execução.

Os comandos de verificação e de execução local estão no [README](../README.md).
