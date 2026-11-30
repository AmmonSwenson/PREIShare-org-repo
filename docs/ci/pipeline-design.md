# PREIshare PR CI — Pipeline Design

## Purpose

Plain-language design for automated checks on every pull request for the PREIshare dashboard.
This document is the source of truth for the GitHub Actions workflow we will write next.
It does **not** deploy anything and does **not** replace human review.

Grounding docs:

- `docs/ci/pr-pain-and-goals.md` — forgotten local install/typecheck/build; no job on PR open
- `docs/ci/ci-concepts-notes.md` — green/red signal on every PR; humans still merge
- `docs/ci/project-ci-inventory.md` — real npm scripts only; lint and test are MISSING

## Trigger

- Event: `pull_request` (open and every new commit on the PR — not a manual “Run workflow” button, not only `push` to `main`)
- Branches: PRs targeting the main integration branch (`main`)
- Goal: every proposed change gets the same **install → typecheck → build** loop before merge discussion continues

This matches the inventory Bucket A recommendation and the pain that opening a PR today starts nothing (no `.github/workflows/` yet). The workflow file itself is the *next* step; this design only names the trigger.

## Ordered stages (happy path)

Inventory has **no** `lint` or `test` script. Those stages stay in this list so later YAML authors see the canonical order, then skip them until scripts exist. We do **not** invent `npm run lint` or `npm test`.

1. **Checkout** — fetch the PR commit so the runner has the proposed code.
2. **Setup Node** — install Node.js **current LTS**. The repo has no `.nvmrc` and no `package.json` `engines` field (inventory). README says Node.js LTS; `@types/node` is `^22`. Pin one LTS in the later YAML so laptops and the runner do not drift.
3. **Install dependencies** — clean install from `package-lock.json` with **`npm ci`**. Inventory prefers `npm ci` on a runner because it requires the lockfile. Pain-and-goals named `npm install`; both are npm. This design **picks `npm ci`** so every PR gets the same `node_modules`. Do not use pnpm or yarn (leftover `"pnpm"` key in `package.json` is not a lockfile).
4. **Lint** — **skip (gap).** No `lint` script, no eslint config. Do not add this stage to the first workflow.
5. **Typecheck** — `npm run typecheck` (`tsc --noEmit`). Cheaper than a full Vite build; run after install, before build.
6. **Test** — **skip (gap).** No `test` script, no vitest/jest. Do not add this stage to the first workflow.
7. **Build** — `npm run build` (`vite build`). Proves the TanStack Start / React dashboard compiles so broken imports fail on the PR, not after merge.

Required first-workflow order (what YAML must implement):

**checkout → setup Node (LTS) → `npm ci` → `npm run typecheck` → `npm run build`**

Reason for the adjustment: install before anything that needs `node_modules`; typecheck before the slower production build; lint/test omitted because they are MISSING, not because we prefer a shorter recipe.

Do **not** run `npm run dev`, `npm run preview` (long-running servers), `npm run generate-routes` as a required gate (rewrites `src/routeTree.gen.ts`; typecheck + build already compile the committed tree), or `npm run seed:embeddings` (Bucket B secrets).

## Commands / scripts (from inventory)

| Stage | Script or command (from project-ci-inventory) | Required on PR? |
|-------------|-----------------------------------------------|-----------------|
| Install | `npm ci` (uses `package-lock.json`; npm only) | **Yes** |
| Lint | **gap** — `lint` script MISSING | No — do not invent `npm run lint` |
| Typecheck | `npm run typecheck` (`tsc --noEmit`) | **Yes** |
| Test | **gap** — `test` script MISSING | No — do not invent `npm test` |
| Build | `npm run build` (`vite build`) | **Yes** |

Every required cell is an inventory Bucket A item. Gap rows must stay gaps until `package.json` gains those script names.

## Failure policy

- Any required stage failing (`npm ci`, `npm run typecheck`, `npm run build`) → the CI job fails (**red X** on the PR).
- Do not add `continue-on-error: true` (or equivalent) for those quality gates. A job that prints success while `tsc` failed is CI washing (`docs/ci/ci-concepts-notes.md`).
- There are **no** optional/experimental checks in the first pipeline. When lint or test scripts appear later, they become required gates unless a later design explicitly labels them optional.
- Humans still decide merge; CI only reports whether automated gates passed. Green is permission to *start* review, not to merge without thinking.

## Caching intent

- Cache npm dependency downloads keyed on `package-lock.json` so repeated PRs install faster.
- Do **not** cache Vite/`dist` build output across unrelated PRs — that can hide a broken build behind stale artifacts.
- Exact cache actions (for example GitHub `actions/setup-node` npm cache) land in the workflow YAML later; this is intent only.

## Environment and secrets

- First PR CI is Bucket A only: committed config, lockfile, public npm registry. No GitHub secrets required.
- Browser/server helpers throw at **runtime** if `VITE_SUPABASE_*` / `SUPABASE_*` are missing; `tsc` and `vite build` must not be used as a live Supabase health check.
- No production secrets in PR CI logs. Do not echo env values.
- Do not connect PR CI to production (or any shared) Supabase projects.
- Env **names** that must *not* be required for this job: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `EMBEDDING_API_KEY`, `SEED_OWNER_ID`.

## Explicitly out of scope for this PR pipeline

- Production or staging **deploy** (Vercel or otherwise). Host dashboards stay human-controlled.
- Live **Supabase** schema migrations or data mutations against shared/prod projects (`supabase/migrations/`, `npm run seed:embeddings`).
- Calling listing/search APIs or `createBrowserSupabaseClient` / `createServerSupabaseClient` as a CI step.
- Manual QA, product acceptance, listing UX, search ranking quality, and final **merge approval** (human review — Bucket C).
- AI auto-merge, unattended approval, or treating an AI “LGTM” as a green check.
- Inventing lint/test tools or scripts so the workflow has more steps.
- `push`-only-to-`main` checks as a substitute for PR CI (feedback would be too late).

## Mapping back to PREIshare goals

- Pain addressed: teammates no longer rely on memory to install/typecheck/build locally; reviewers stop asking “does it typecheck?” before they look at listing UX or RLS (`docs/ci/pr-pain-and-goals.md`).
- Inventory sources:
  - Install → Bucket A item 1 (`npm ci` / lockfile)
  - Typecheck → Bucket A item 2 (`npm run typecheck`)
  - Build → Bucket A item 3 (`npm run build`)
  - Lint/test → inventory MISSING rows (gaps, not gates)
  - Seed/migrations/search → Bucket B (out of scope)
  - Merge / UX / security intent → Bucket C (human)
- Human boundary: CI is a consistent green/red signal on every PR (`docs/ci/ci-concepts-notes.md`). Reviewers still own judgment. Later AI review prompts support—not replace—that judgment.

## Open questions / gaps

- [x] Lint script missing from `package.json` — **gap**; skip until a real `lint` script exists.
- [x] Test script missing from `package.json` — **gap**; skip until a real `test` script exists. No database tests to skip/mock yet.
- [x] Node version source of truth unclear — no `.nvmrc` / `engines`. **Decision for YAML:** pin current Node LTS (inventory notes `@types/node` ^22). Revisit if the repo adds `.nvmrc`.
- [ ] `npm ci` vs pain-brief `npm install` — this design **locks `npm ci`**. Revisit only if a lockfile-less contributor workflow appears (it should not).
- [ ] `generate-routes` as a “committed file is fresh” check — **not** in the first pipeline. Optional later if generated-file drift becomes a pain.
- [ ] Tests that need a database — **blocked** until a `test` script and a safe non-prod setup exist. Do not add live Supabase to close this.

## Sign-off for next step

When this design is stable, Step 6 may scaffold `.github/workflows/pr-ci.yml` from these stages only—no extra scope:

`pull_request` to `main` → checkout → Node LTS → `npm ci` (cache by lockfile) → `npm run typecheck` → `npm run build` → fail the job on any required failure.

No deploy. No live Supabase. No invented lint/test. Humans still merge.
