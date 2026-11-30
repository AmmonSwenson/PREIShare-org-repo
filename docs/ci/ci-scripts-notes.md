# CI scripts notes — PREIshare dashboard

These notes list the commands GitHub Actions runs on every pull request and the
same commands a teammate should run locally. They match
`.github/workflows/pr-ci.yml` and `package.json`. Earlier inventory
(`docs/ci/project-ci-inventory.md`) marked **lint** and **test** as MISSING;
this step added those scripts with ESLint and Vitest. There is still no browser
end-to-end suite.

## Package manager

- CI uses: **npm**
- Lockfile present: `package-lock.json`
- Node on the runner: **22** (LTS; inventory has no `.nvmrc` / `engines`)
- Do not use pnpm or yarn (leftover `"pnpm"` key in `package.json` is not a lockfile)

## Scripts CI calls (must match package.json and pr-ci.yml)

| CI step | package.json script | Exact local command | Purpose |
|------------|---------------------|----------------------------|----------------------------------|
| Install | *(npm CLI, not a script)* | `npm ci` | Clean install from `package-lock.json` |
| Lint | `lint` | `npm run lint` | ESLint (`eslint .`) — style and common mistakes |
| Typecheck | `typecheck` | `npm run typecheck` | TypeScript without emit (`tsc --noEmit`) |
| Test | `test` | `npm run test` | Vitest **non-watch** (`vitest run`) |
| Build | `build` | `npm run build` | Production Vite / TanStack Start build (`vite build`) |

Job order on GitHub (and locally): **install → lint → typecheck → test → build**.
Lint and typecheck are cheaper than the production build, so they run first.
A non-zero exit from any required step fails the job (no `continue-on-error`).

## package.json script entries (stabilized this step)

```json
{
  "scripts": {
    "typecheck": "tsc --noEmit",
    "build": "vite build",
    "lint": "eslint .",
    "test": "vitest run"
  }
}
```

`test` is **`vitest run`**, not `vitest` / watch mode, so the GitHub job exits.

Other `package.json` scripts CI does **not** call:

- `dev` / `preview` — long-running servers
- `generate-routes` — rewrites `src/routeTree.gen.ts`
- `seed:embeddings` — needs secrets and a live Supabase project

## Intentional gaps

- No full browser end-to-end suite (Playwright/Cypress) in PR CI. Listing UX and search ranking stay human review (`docs/ci/pr-pain-and-goals.md` Bucket C).
- Tests that hit live Supabase, apply migrations, or run `seed:embeddings` stay out of PR CI (inventory Bucket B).
- Secrets, production deploys, and merge approval stay out of this workflow.
- Unit coverage is small on purpose: `src/lib/embeddings/generate.test.ts` and `src/lib/listings/schema.test.ts` only. Add more `src/**/*.test.ts` files later; CI already runs the whole Vitest suite.

## How to reproduce a CI failure locally

1. `git checkout` the PR branch
2. `npm ci`
3. `npm run lint && npm run typecheck && npm run test && npm run build`
4. Fix until all four pass, then push again

If a GitHub step is red, run **that same script** first (for example `npm run test`
when the Test step failed). Do not treat an AI comment as a substitute for a
green run of these commands.
