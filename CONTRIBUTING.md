# Contributing to Zora-chan

## Prerequisites

- Node.js 20+
- npm

## Setup

```bash
npm install
npm run dev
```

Optional environment variables (create `.env.local`):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_ZORA_API_KEY` | Zora Coins SDK API key (client-side) |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | WalletConnect project ID for RainbowKit |
| `PINATA_JWT` | Server-side Pinata JWT used by `/api/key` to mint scoped upload keys |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run lint` | ESLint (`next/core-web-vitals` + `next/typescript`) |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run docs` | Generate API documentation with TypeDoc into `docs/api` |

## Testing

Tests use [Vitest](https://vitest.dev/) and live next to the code they cover as
`*.test.ts` (see `src/lib/validation.test.ts`). The `@/` path alias resolves to
`src/` in tests exactly as it does in the app.

Before opening a pull request, make sure all of these pass locally — they are
the same gates CI runs:

```bash
npm run lint && npm run typecheck && npm test && npm run build
```

Pure logic (validation, helpers, handlers) belongs in `src/lib` or `src/utils`
so it can be unit-tested without rendering React components.

### Lint baseline

The ESLint config extends `next/core-web-vitals` and `next/typescript`. Three
rules are downgraded to warnings because of pre-existing violations in legacy
pages: `@typescript-eslint/no-explicit-any`, `@typescript-eslint/no-unused-vars`,
and `react/no-unescaped-entities`. New code should not add warnings; cleaning up
the existing ones is welcome as focused, separate pull requests.

## CI/CD

- **CI** (`.github/workflows/ci.yml`) runs lint, typecheck, unit tests, and a
  production build on every pull request and push to `main`.
- **Release** (`.github/workflows/release.yml`) runs when a `v*.*.*` tag is
  pushed. It re-runs all quality gates, generates TypeDoc documentation,
  publishes it to GitHub Pages, attaches a documentation archive to the GitHub
  release, and triggers the production deployment.

### Required configuration

- **GitHub Pages**: set Pages source to "GitHub Actions" in repository settings.
- **Deployment**: add a `VERCEL_DEPLOY_HOOK_URL` repository secret containing a
  Vercel deploy hook URL. The release workflow POSTs to it to deploy the app.

### Cutting a release

```bash
npm version patch   # or minor / major — updates package.json and creates a v* tag
git push --follow-tags
```

The release workflow takes it from there: verify → docs → GitHub release → deploy.
