# Monkeytype Clean

Monkeytype Clean is an independent fork of [Monkeytype](https://github.com/monkeytypegame/monkeytype) with a focused typing view. The test uses the original word lists, typing engine, and result calculations.

## Typing view

Clean mode is enabled by default. It centers the typing area and sets the default font size to `4`. Timed tests show a countdown, and Words mode shows progress such as `10/50` after you submit ten of the fifty words. Both indicators follow the typing font size. Results open automatically when the test ends.

The clean view hides the logo, navigation, footer, and extra live statistics on the test page. Ads are off by default. Promotional banners and the cookie prompt are skipped at startup.

## Keyboard controls

| Key | Default action in this fork |
| --- | --- |
| `Esc` | Open the Monkeytype command palette |
| `Tab` | Restart the test |

Use the command palette to change the test mode, duration, word count, or language. Search for **Toggle clean mode** to switch views. Your choice is saved in the current browser.

## Run locally

Use the Node.js version in [`.nvmrc`](.nvmrc) and the pnpm version pinned in [`package.json`](package.json). With nvm installed, run these commands from a terminal.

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

Open [localhost:3000](http://localhost:3000). The frontend calculates and displays results locally without a backend or a Firebase account. The default backend address is `http://localhost:5005`. To use your own server, set `BACKEND_URL` in `frontend/.env`. See the [upstream development guide](docs/CONTRIBUTING_ADVANCED.md) for account and backend setup.

## Verify changes

```sh
pnpm vitest run frontend/__tests__/vite-plugins/env-config.spec.ts frontend/__tests__/components/pages/test/CleanMode.page-spec.tsx frontend/__tests__/components/pages/test/TestPage.page-spec.tsx
pnpm oxlint --type-aware --type-check --format agent frontend
pnpm lint-styles
pnpm build-fe
```

See the [validation notes](docs/CLEAN_MODE_VALIDATION.md) for the checks run on the local build.

## Credits and license

Maintained by [Marcos Santos Peres](https://github.com/marcossantosperesvw). This independent fork started from Monkeytype commit [`b03a287`](https://github.com/monkeytypegame/monkeytype/commit/b03a2876651ae88743037329418e94128a29a317) and is distributed under the [GNU GPL v3](LICENSE). The [original README](docs/UPSTREAM_README.md) includes the upstream project credits.
