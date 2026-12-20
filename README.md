# Monkeytype Clean

Fork independente do [Monkeytype](https://github.com/monkeytypegame/monkeytype), mantido por [Marcos Santos Peres](https://github.com/marcossantosperesvw).

**Palavras centralizadas com fonte tamanho 4.** Os testes por tempo mostram o cronômetro, e o modo Words mostra o total concluído, como `10/50`. Os modos, os vocabulários, a correção de letras e o cálculo dos resultados vêm do Monkeytype original.

## Interface

O modo clean vem ativado por padrão. Cabeçalho, logo, rodapé, configurações, avisos de foco, estatísticas ao vivo e efeitos decorativos ficam ocultos na tela de digitação. Anúncios ficam desativados por padrão, e a inicialização dispensa banners promocionais e popups de consentimento.

Ao terminar um teste, a tela de resultados abre automaticamente. As outras páginas e os modais continuam acessíveis pela paleta de comandos.

A preferência clean é salva neste navegador, separadamente das configurações de conta do Monkeytype.

## Resultados locais

Este fork não envia resultados aos rankings oficiais por padrão. Tanto em desenvolvimento quanto em produção, o backend padrão é `http://localhost:5005`, em vez da API oficial. Você pode configurar um servidor próprio pela variável `BACKEND_URL` em `frontend/.env`.

Sem backend e sem configurar Firebase, o frontend calcula e exibe os resultados localmente.

## Atalhos

| Atalho | Ação |
| --- | --- |
| `Esc` | Abrir a paleta de comandos por padrão |
| `Tab` | Reiniciar por padrão |

Use a paleta para mudar o modo, duração, quantidade de palavras ou idioma. Procure **Toggle clean mode** ou “interface limpa” para alternar a apresentação.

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
pnpm vitest run frontend/__tests__/vite-plugins/env-config.spec.ts frontend/__tests__/components/pages/test/CleanMode.page-spec.tsx frontend/__tests__/components/pages/test/TestPage.page-spec.tsx
pnpm oxlint --type-aware --type-check --format agent frontend
pnpm lint-styles
pnpm build-fe
```

Os testes de página cobrem o cronômetro, o contador de palavras, os resultados e o reinício.

Consulte o [registro de validação](docs/CLEAN_MODE_VALIDATION.md) para distinguir as verificações executadas das que ainda estão pendentes.

## Origem e licença

Este é um fork com alterações na interface; não é o site oficial nem tem afiliação com a equipe do Monkeytype. Base inicial: [`b03a287`](https://github.com/monkeytypegame/monkeytype/commit/b03a2876651ae88743037329418e94128a29a317).

O código e os créditos originais foram preservados. O projeto e suas modificações continuam sob a [GNU GPL v3](LICENSE). Veja também o [README original](docs/UPSTREAM_README.md).
