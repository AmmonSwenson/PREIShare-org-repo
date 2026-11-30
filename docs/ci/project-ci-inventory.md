# PREIshare dashboard — CI project inventory

## Purpose

List what this repo can run automatically on a GitHub-hosted runner for pull requests,
what needs secrets or external services, and what stays human. Downstream pipeline
design must use only real package-manager and script names found here.

This inventory answers the pains in `docs/ci/pr-pain-and-goals.md` (forgotten local
`npm install` / typecheck / build, no PR job, no lint or test script) using the
vocabulary in `docs/ci/ci-concepts-notes.md`. It does not invent scripts, add
tools, or write GitHub Actions YAML.

## Repo facts (fill from the real project)

- Package manager: **`npm`** (matches `package-lock.json`; README and `AGENTS.md` say npm). `package.json` also has a leftover `"pnpm": { "onlyBuiltDependencies": … }` block from the TanStack scaffold — **there is no `pnpm-lock.yaml`**. CI must use `npm`, not pnpm or yarn.
- Lockfile present: **`package-lock.json`**. No `yarn.lock`. No `pnpm-lock.yaml`.
- Node/TypeScript app signals: `package.json` (`preishare-org-repo`), `package-lock.json`, `tsconfig.json` (strict), `src/` (routes, components, types), `vite.config.ts`. No `engines` field and no `.nvmrc`; README says Node.js LTS.
- Framework signals: React 19 + TanStack Start (`@tanstack/react-start`, `src/routes/`, `src/router.tsx`, `src/routeTree.gen.ts`, `tsr.config.json`, `.cta.json`). Vite 8 + Tailwind v4 (`vite.config.ts`). Supabase client + SQL migrations exist (`src/lib/supabase/`, `src/lib/supabase.client.ts`, `supabase/migrations/`).
- Test runner (if any): **none found** (no `test` script, no vitest/jest config, no `*.test.*` / `*.spec.*` files).
- Lint tool (if any): **none found** (no `lint` script, no eslint config). Prettier appears only as a transitive dependency in the lockfile, not as a project script.

Exact `package.json` `"scripts"` block (copied, not renamed):

```json
"scripts": {
  "dev": "vite dev --port 3000",
  "generate-routes": "tsr generate",
  "build": "vite build",
  "preview": "vite preview",
  "typecheck": "tsc --noEmit",
  "seed:embeddings": "npx tsx scripts/seed-property-embeddings.ts"
}
```

`npm install` is **not** a script. It is the npm CLI command CI must use after checkout (same as the pain-and-goals install step).

## Scripts discovered in package.json

| Script name | Exact command (from package.json) | Role |
|-------------|-------------------------------------|------|
| `dev` | `vite dev --port 3000` | local interactive server — not a PR CI check |
| `generate-routes` | `tsr generate` | regenerate `src/routeTree.gen.ts` (codegen; see Bucket A note) |
| `build` | `vite build` | production build of the TanStack Start / Vite dashboard |
| `preview` | `vite preview` | local preview of a production build — not a PR CI check |
| `typecheck` | `tsc --noEmit` | TypeScript check (strict `tsconfig.json`) |
| `seed:embeddings` | `npx tsx scripts/seed-property-embeddings.ts` | seed listings + embeddings — **not** headless-safe (Bucket B) |

Missing common checks (write MISSING if not present):

- typecheck: **present** — script name `typecheck` (`tsc --noEmit`)
- build: **present** — script name `build` (`vite build`)
- lint: **MISSING** — no `lint` script; do not invent one for the first workflow
- test: **MISSING** — no `test` script; README already says do not invent one

## Bucket A — Headless-safe on GitHub-hosted runners

Checks that need only a clean checkout, the lockfile install, and public tooling.
Env-throwing helpers (`createBrowserSupabaseClient`, `createServerSupabaseClient`)
run at **request time**, not during `tsc` or the Vite compile. First PR CI should
not call those functions or hit a live database.

Recommended order for the first PREIshare PR pipeline (matches pain-and-goals):
**install → typecheck → build**. Do not insert lint or test until those scripts exist.

1. **`npm ci`** (or `npm install` if design later prefers it) — uses `package-lock.json` so every PR gets the same `node_modules`. Directly attacks “forgotten local install / reviewer has no `node_modules`.” Prefer `npm ci` on a runner because it requires the lockfile; the pain brief named `npm install` — both are npm, not a new script.
2. **`npm run typecheck`** — exact script `typecheck`. Catches TypeScript breakage that authors skip under time pressure. Failure must be a red X.
3. **`npm run build`** — exact script `build`. Proves the TanStack Start / Vite dashboard compiles. Failure must be a red X.

Optional / not required for the first job:

4. **`npm run generate-routes`** — exact script `generate-routes`. It can run without secrets, but it *rewrites* `src/routeTree.gen.ts`. First PR CI should **not** treat this as a required quality gate unless a later design step adds a “generated file is already committed” check. Typecheck + build already compile the committed tree.

Do **not** put `npm run dev` or `npm run preview` in PR CI: they start long-running servers.

## Bucket B — Needs secrets, env, or external services

Do **not** put these in the first PR CI job unless the team later adds protected secrets and a safe plan.

| Check or step | Why it is not headless-safe | What would be required later |
|---------------|-----------------------------|------------------------------|
| `npm run seed:embeddings` | Needs a live Supabase project plus `SUPABASE_URL` / `VITE_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (RLS bypass), `EMBEDDING_API_KEY` (or `mock`), and `SEED_OWNER_ID` | Protected GitHub secrets, a non-prod project, and a written rule never to print those values |
| Apply SQL in `supabase/migrations/` | Needs a database the runner can reach (hosted Supabase or a CI Postgres with pgvector) | Migration runner + connection **names** only; not a laptop `psql` against prod |
| Semantic search / listing CRUD against `public.properties` | Hits PostgREST and RLS; missing keys fail at runtime (`src/lib/supabase/`, `src/routes/api/properties/search.ts`) | Test project + anon/service keys, or a documented mock; still not first PR CI |
| Hosted Vercel deploy from the PR | Out of scope in pain-and-goals; needs host tokens and production env | Humans / host dashboard, not the first quality workflow |
| Calling `createBrowserSupabaseClient` / `createServerSupabaseClient` as a “health check” | Those functions throw without `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, or `SUPABASE_SERVICE_ROLE_KEY` | Dummy placeholders would only prove the throw message, not the app |

## Bucket C — Human judgment (not a green checkmark)

Items CI must not pretend to decide: product intent, UX quality, security-sensitive design,
"should we merge", AI review suggestions that still need a person.

- Approve or request changes on the pull request. Green means “install / typecheck / build succeeded,” not merge.
- Product and UX: dashboard nav, listing form, search ranking quality, copy.
- Security-sensitive design: auth cookies, RLS policies, never shipping `SUPABASE_SERVICE_ROLE_KEY` to the browser, service-role vs anon+JWT for sponsor CRUD.
- Decide to merge. Machines do not auto-merge in this sprint (pain-and-goals forbids AI auto-merge).
- AI review comments: optional second pair of eyes; they are not a green check and not approval (`docs/ci/ci-concepts-notes.md` CI-washing example).
- Whether a missing `lint` / `test` script should be **added** later. Inventory records MISSING; humans choose when to add real scripts before wiring them.

## Supabase / env caveats for CI

- Env var **names** referenced by the app or `.env.example` (values never committed):
  - Client-safe: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
  - Server-only: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
  - Embeddings / seed: `EMBEDDING_API_KEY`, `EMBEDDING_MODEL` (optional), `EMBEDDING_API_URL` (optional), `SEED_OWNER_ID`
- Local-only or dashboard-only steps (migrations against prod, manual SQL, etc.): filling `.env.local` from `.env.example`; applying `supabase/migrations/*.sql` in the Supabase SQL editor or CLI; seeding with `npm run seed:embeddings`; Vercel/Cursor publish env; rotating keys if leaked.
- Recommendation for Sprint 6 PR CI: **keep the first pipeline on Bucket A only** (`npm ci`/`npm install` → `npm run typecheck` → `npm run build`). Do not inject Supabase secrets into GitHub Actions for this sprint.

## Risks and open questions

- Multiple lockfiles? **No.** Only `package-lock.json`. The unused `"pnpm"` key in `package.json` is a confusion risk for agents—pipeline design must still pick npm.
- Interactive tools: `dev` and `preview` hang waiting for HTTP; they must not be CI steps.
- Tests that need a browser or network: none exist. When a `test` script appears, re-inventory before adding it to the workflow.
- `lint` / `test` are **MISSING**. A later agent must not add `npm run lint` or `npm run test` until those keys exist in `package.json` (same rule as pain-and-goals and concepts notes).
- `npm ci` vs the brief’s `npm install`: both are npm + lockfile. Design step should pick one and stick to it.
- Node version is unspecified (`@types/node` is ^22). Design should pin a current Node LTS on the runner so typecheck/build do not drift by machine.
- If a future change makes `vite build` fail without `VITE_*` values, that is a Bucket B problem or a documented placeholder—do not paste real keys into YAML.

## Link back to earlier docs

- Pain/goals addressed by Bucket A:
  - No `.github/workflows/` today → later design can trigger these three steps on every PR (this file does not add YAML).
  - Forgotten `npm install` → clean runner install from `package-lock.json`.
  - Skippable `npm run typecheck` / `npm run build` → those exact scripts on every PR; red X if they fail.
  - No lint/test commands → labeled MISSING so CI cannot “just run lint/test.”
  - Reviewers redoing “does it build?” → shared green/red for install/typecheck/build; humans keep UX, RLS, and merge.
- CI idea used: automated checks on every PR before merge (`docs/ci/ci-concepts-notes.md`). Green is a signal to start human review, not a merge button. Fake steps (invented lint/test, seed on a secret-less runner, AI LGTM) are CI washing.

## Source files inspected

- `package.json` (scripts, dependencies, leftover `pnpm` key)
- `package-lock.json` (npm lockfile; no yarn/pnpm lockfiles)
- `tsconfig.json`, `tsr.config.json`, `vite.config.ts`, `.cta.json`
- `README.md`, `AGENTS.md`, `docs/onboarding/repo-map.md`
- `docs/ci/pr-pain-and-goals.md`, `docs/ci/ci-concepts-notes.md`
- `.env.example`, `docs/env-var-checklist.md`, `docs/setup/supabase-env-checklist.md`
- `src/` layout (`src/routes/`, `src/components/`, `src/lib/supabase*`, `src/lib/embeddings/`)
- `supabase/migrations/` (four SQL files)
- `scripts/seed-property-embeddings.ts`
- Confirmed absent: `.github/workflows/`, `lint`/`test` scripts, eslint/vitest/jest configs
