# Monkeytype Clean

Fork independente do [Monkeytype](https://github.com/monkeytypegame/monkeytype), mantido por [Marcos Santos Peres](https://github.com/marcossantosperesvw).

**Na tela de digitação, apenas as palavras e o cursor.** Os modos, os vocabulários, a correção de letras e o cálculo dos resultados continuam sendo os do Monkeytype original.

## Interface

O modo clean vem ativado por padrão. Cabeçalho, rodapé, configurações, anúncios, avisos de foco, estatísticas ao vivo e efeitos decorativos ficam ocultos na página de digitação, inclusive antes da primeira tecla e ao mover o mouse.

Ao terminar um teste, as palavras permanecem na tela. O resultado só aparece quando solicitado. As outras páginas e os modais continuam acessíveis pela paleta de comandos.

A preferência clean é salva neste navegador, separadamente das configurações de conta do Monkeytype.

## Resultados locais

Este fork não envia resultados aos rankings oficiais por padrão. Tanto em desenvolvimento quanto em produção, o backend padrão é `http://localhost:5005`, em vez da API oficial. Você pode configurar um servidor próprio pela variável `BACKEND_URL` em `frontend/.env`.

Sem backend e sem configurar Firebase, os testes são calculados no frontend e seus resultados podem ser consultados com `Alt+R`. Não há sincronização com uma conta nem participação nos rankings oficiais. Ocultar o resultado é apenas uma preferência visual; o teste continua sendo calculado normalmente.

## Atalhos

Use **Alt** no Windows/Linux ou **Option** no macOS.

| Atalho | Ação |
| --- | --- |
| `Alt+1` | Modo tempo |
| `Alt+2` | Modo palavras |
| `Alt+3` | Modo citações |
| `Alt+4` | Modo zen, para escrever livremente |
| `Alt+5` | Modo texto personalizado; abre o editor |
| `Alt+0` | Escolher duração, quantidade de palavras ou tamanho da citação; no modo personalizado, abre o editor |
| `Alt+L` | Escolher idioma |
| `Alt+C` | Ativar/desativar interface clean |
| `Alt+R` | Mostrar resultado do teste terminado |
| `Esc` | Abrir a paleta de comandos, conforme a configuração original |
| `Tab` | Reiniciar, conforme a configuração original |

Na paleta, procure **Toggle clean mode** ou **Show test result**. Também é possível procurar por “interface limpa” ou “mostrar resultado”.

Os atalhos adicionais só atuam na página de digitação. Não interferem nos campos dos modais, no AltGr, em composição de acentos/IME nem em teclas mantidas pressionadas. Trocar o modo usa a validação original e reinicia o teste quando necessário.

## Rodar localmente

Requisitos de Node e pnpm seguem os arquivos `.nvmrc` e `package.json` do Monkeytype.

```sh
git clone https://github.com/marcossantosperesvw/monkeytype-clean.git
cd monkeytype-clean
nvm install
nvm use
npm install --global pnpm@11.21.0
pnpm install --frozen-lockfile
cp frontend/src/ts/constants/firebase-config-example.ts frontend/src/ts/constants/firebase-config.ts
cp frontend/src/ts/constants/firebase-config-example.ts frontend/src/ts/constants/firebase-config-live.ts
pnpm dev-fe
```

Abra http://localhost:3000. O frontend pode ser usado sem configurar contas. Para autenticação, backend e recursos de conta, consulte o [guia original de desenvolvimento](docs/CONTRIBUTING_ADVANCED.md).

Este repositório publica o código do fork. Não é uma implantação de um site público.

## Verificação

No checkout completo, com dependências instaladas:

```sh
pnpm vitest run frontend/__tests__/input/clean-shortcuts.spec.ts frontend/__tests__/vite-plugins/env-config.spec.ts frontend/__tests__/components/pages/test/CleanMode.page-spec.tsx frontend/__tests__/components/pages/test/TestPage.page-spec.tsx
pnpm oxlint --type-aware --type-check --format agent frontend
pnpm lint-styles
pnpm build-fe
```

Os testes de página cobrem a retenção das palavras, a exibição do resultado sob demanda, um resultado ainda em processamento, a saída do modo clean, o reinício e a troca de modo por atalho. Os testes originais usam explicitamente o fluxo de interface original.

Consulte o [registro de validação](docs/CLEAN_MODE_VALIDATION.md) para distinguir as verificações executadas das que ainda estão pendentes.

## Origem e licença

Este é um fork com alterações na interface; não é o site oficial nem tem afiliação com a equipe do Monkeytype. Base inicial: [`b03a287`](https://github.com/monkeytypegame/monkeytype/commit/b03a2876651ae88743037329418e94128a29a317).

O código e os créditos originais foram preservados. O projeto e suas modificações continuam sob a [GNU GPL v3](LICENSE). Veja também o [README original](docs/UPSTREAM_README.md).
