# PREIshare PR CI — End-to-End Verification Log

**Date:** 2026-11-30 (America/Denver)
**Verifier:** Ammon (dry-run recorded on the `main` working tree)
**Repo / branch used:** PREIshare dashboard, branch `main` (GitHub `AmmonSwenson/PREIShare-org-repo`)
**Inputs checked:**
- `.github/workflows/pr-ci.yml`
- `docs/ci/ci-scripts-notes.md`
- `docs/ci/branch-protection-checklist.md`
- `docs/ci/ai-pr-review-prompts.md`

No GitHub Actions URL is recorded below. This workflow only triggers on `pull_request` to `main`. Commits pushed directly to `main` do not start the job, and this dry-run did **not** open a pull request.

---

## 1. Static workflow review

| Check | Result (pass/fail) | Evidence / notes |
| --- | --- | --- |
| Triggers on `pull_request` (branches as designed) | **pass** | `.github/workflows/pr-ci.yml`: `on.pull_request.branches: [main]` plus types `opened`, `synchronize`, `reopened`. Matches `docs/ci/pipeline-design.md` (PRs targeting `main` only). No `push` trigger. |
| Job name(s) clear for GitHub status checks | **pass** (display string unverified on GitHub) | Workflow `name:` **PR CI**. Job id `ci`, job `name:` **Quality checks**. Checklist tells maintainers GitHub may show `Quality checks` or `PR CI / Quality checks`. Exact UI string not copied from a real PR run. |
| Step order: checkout → runtime setup → install → typecheck → build → lint → test | **pass** (order matches our design, not the generic tutorial table) | Actual order: checkout → setup Node 22 → `npm ci` → **lint → typecheck → test → build**. That is the cheaper-first order in `docs/ci/pipeline-design.md` and `docs/ci/ci-scripts-notes.md`. Lint/test are not missing. |
| Each `run:` matches scripts in `docs/ci/ci-scripts-notes.md` | **pass** | `npm ci`, `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`. Same names in `package.json` (`lint` → `eslint .`, `test` → `vitest run`, `typecheck` → `tsc --noEmit`, `build` → `vite build`). |
| Caching / dependency install strategy present and sensible | **pass** | `actions/setup-node@v4` with `cache: npm` (lockfile `package-lock.json`). No Vite/`dist` cache. |
| Fail-fast behavior acceptable (failed step fails the job) | **pass** | No `continue-on-error` on any step. A failed lint/typecheck/test/build fails the job. |
| No plaintext secrets or unsafe `${{ }}` expansions in logs | **pass** | Workflow has no `secrets.*`, no Supabase keys, no echo of env values. Concurrency expression uses `github.workflow` and `github.event.pull_request.number \|\| github.ref` only. |

**Static review summary:** The YAML is a PR quality gate for `main`, not a deploy pipeline. Commands match the script notes. Step order is lint before typecheck before test before build on purpose. The remaining static gap is that nobody has yet copied the **exact** GitHub check title from an Actions run into the branch-protection checklist blanks.

---

## 2. Local CI command dry-run

Run the same sequence CI will run. Copy commands from `docs/ci/ci-scripts-notes.md`.

Executed **in workflow order** (install → lint → typecheck → test → build) on 2026-11-30. Table rows follow the scaffold labels; notes say when a row ran.

| Step | Exact command | Exit (pass/fail) | Notes |
| --- | --- | --- | --- |
| Install | `npm ci` | **pass** (exit 0) | “added 315 packages, audited 316 packages in 3s.” `npm audit` also printed 9 vulnerabilities (2 moderate, 4 high, 3 critical). Audit is **not** a CI step; logged as residual risk. |
| Typecheck | `npm run typecheck` | **pass** (exit 0) | Ran after lint. `tsc --noEmit` printed no errors. |
| Build | `npm run build` | **pass** (exit 0) | Ran last. Vite 8.1.5 client + SSR + Nitro `node-server` completed (`[nitro] ✔ You can preview this build using npx vite preview`). No env secrets were supplied; build did not need live Supabase. |
| Lint | `npm run lint` | **pass** (exit 0) | Ran immediately after install. `eslint .` produced no findings. |
| Test | `npm run test` | **pass** (exit 0) | Ran after typecheck. `vitest run` — 2 files, 6 tests passed in 164ms. Non-watch. Coverage is only `generate.test.ts` and `schema.test.ts`. |

**Environment notes:** Node `v22.23.4`, npm `10.9.9`, Linux `6.12.113+` x86_64. Matches workflow `node-version: "22"` and npm + `package-lock.json`.

**Local dry-run summary:** The full documented sequence succeeded on the first run. Nothing broke. `npm audit` noise is outside the gate. Tests are unit-only; they do not prove listing UX, RLS, or search ranking.

---

## 3. PR → CI loop checklist

Use `docs/ci/branch-protection-checklist.md` as the source of checklist items.

| Checklist item | Status (Ready / Needs work / Blocked) | Evidence |
| --- | --- | --- |
| Workflow runs on pull requests | **Ready** (YAML) / **Needs work** (live Actions proof) | File `.github/workflows/pr-ci.yml` triggers on `pull_request` to `main` (`opened` / `synchronize` / `reopened`). This dry-run did not open a PR, so there is **no Actions run URL**. Push-to-`main` would not exercise this workflow (by design). |
| Check names suitable as required status checks | **Ready** (intended name) / **Needs work** (UI copy) | Intended required check: job **Quality checks** on workflow **PR CI**. Checklist already says to paste the string GitHub shows after one real PR. Sign-off lines “Date verified against a real PR check run” and “Exact check name copied from that run” are still blank. |
| Concurrency / duplicate-run behavior acceptable | **Ready** (YAML) / **Needs work** (not observed live) | `concurrency.group: pr-ci-${{ github.workflow }}-${{ github.event.pull_request.number \|\| github.ref }}` with `cancel-in-progress: true`. Did not push two PR commits to watch a cancelled run. |
| Human still required for merge (CI ≠ auto-merge) | **Ready** | Workflow has no auto-merge job. `docs/ci/branch-protection-checklist.md` and `docs/ci/ai-pr-review-prompts.md` both say only a human approves/merges. No deploy job on PRs. |
| Branch protection readiness gaps listed | **Needs work** | Checklist items for protecting `main` and requiring status checks are still unchecked. Author does not flip Settings → Branches in this step. Maintainer name on the checklist is blank. |

**PR loop summary:** A teammate who opens a PR **into `main`** should get one **PR CI / Quality checks** job from the YAML we reviewed. That signal is trustworthy for install/lint/typecheck/test/build **if** GitHub loads the workflow from the PR head. It is **not** yet a merge blocker until a maintainer enables branch protection. Do not treat this log as proof that GitHub already required the check.

---

## 4. AI-assisted review dry-run (human remains accountable)

**Sample change used:** Existing helper `src/lib/supabase/server.ts` — `createServerSupabaseClient()` reads `SUPABASE_SERVICE_ROLE_KEY` and creates a client that bypasses RLS. Treated as if a PR had just added this server helper (no secret **values** pasted; names only).

**Prompt chosen:** Prompt 2 — Risk flags (auth, Supabase, migrations) from `docs/ci/ai-pr-review-prompts.md`

**Tool category used:** chat-assistant

**AI output — what helped:**
- Flagged **high** severity: `createServerSupabaseClient` uses `SUPABASE_SERVICE_ROLE_KEY` (`src/lib/supabase/server.ts`, `createServerSupabaseClient`). Observed in the file: the comment states the key bypasses RLS. Question for a human: which call sites import this helper, and is it limited to `createServerFn` / loaders (never React components)?
- Flagged **medium**: server URL falls back to `VITE_SUPABASE_URL`. Question: could a reviewer confuse the public Vite URL with a server-only secret, or accidentally put the service-role value in a `VITE_` name?
- Skipped migrations / destructive seed buckets (nothing in the sample).
- Labeled claims as observed vs questions. Did **not** say approve, LGTM, or merge. Did **not** claim the code is safe.

**AI output — problems (if any):**
- The sample was an existing file, not a PR diff, so the assistant could not list “files the PR added” vs “files already on main.” A real review should paste `git diff main...HEAD`.
- It did not inspect every import of `createServerSupabaseClient` (that would be a follow-up grep for the human).
- No CI logs were pasted, and the assistant did not invent a green check.

**Human judgment call:** **Ask for more info**, not approve. A reviewer should grep call sites, confirm sponsor listing CRUD still uses anon+JWT (`createUserServerSupabaseClient`), and confirm the service-role client is never imported from `src/components/`. Green CI would not answer those questions. AI output is advice only.

**Prompt fix applied?** **No.** The Prompt 2 hard rules held on this run (no “approved” / “safe to merge”). No second attempt.

---

## 5. Assess → fix → re-verify cycles

| Cycle | What failed | Fix applied (file + change) | Re-verify result |
| --- | --- | --- | --- |
| 1 | No failures; full local sequence passed on first dry-run (`npm ci` → `npm run lint` → `npm run typecheck` → `npm run test` → `npm run build`, all exit 0). | None in this step (no script or YAML change). | Residual risks still open — see section 6. |

Earlier Sprint 6 work (already on `main`, not re-fixed here): lint/test scripts were missing in the original inventory; they now exist as `eslint .` and `vitest run` and are called from `pr-ci.yml`. This dry-run confirmed those added scripts run.

---

## 6. Gate credibility decision

**Overall gate status:** Credible with known gaps

**Known gaps still open:**

1. **No live pull-request Actions run** in this verification. Exact GitHub check title and cancel-in-progress behavior were not observed in the UI. `docs/ci/branch-protection-checklist.md` sign-off blanks (maintainer, date, copied check name) remain empty.
2. **Branch protection is not enabled** by this log. Required status checks are a maintainer Settings → Branches action.
3. **`docs/ci/project-ci-inventory.md` still says lint/test are MISSING** even though `package.json` and `pr-ci.yml` now have those scripts. Teammates should trust `docs/ci/ci-scripts-notes.md` + `package.json` for current commands.
4. **Unit tests are thin** (6 tests, two files). No browser e2e, no live Supabase, no RLS proof in CI — by design (Bucket B/C).
5. **`npm audit` reported 9 vulnerabilities** during `npm ci`. Not a PR gate today; humans may track it later. Do not paste secrets into chat to “fix” audit.
6. **Push to `main` does not run this workflow.** The “every pull request” promise only holds for PRs targeting `main`.

**Safe for Sprint 6 stakeholder handoff?** Yes with caveats

**Notes for Step 12 handoff:**

- Local dry-run of the same commands as `.github/workflows/pr-ci.yml` passed on Node 22 + npm (`npm ci`, lint, typecheck, test, build).
- Intended required GitHub check: **Quality checks** (workflow **PR CI**); confirm the string after the first real PR.
- Humans still approve and merge; AI Prompt 2 stayed advisory on a service-role sample; do not auto-merge on AI or on a green check.
- Maintainer must still protect `main` and require the quality job — this repo did not flip that setting in Sprint 6.
- CI does not deploy, does not talk to production Supabase, and does not replace listing UX / RLS review.
