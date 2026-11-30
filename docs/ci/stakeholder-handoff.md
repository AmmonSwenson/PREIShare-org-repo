# PREIshare Sprint 6 — Stakeholder Handoff

**Audience:** PREIshare product owners, tech leads, and reviewers  
**Sprint goal:** Continuous integration on every pull request + AI-assisted review that does not replace human judgment  
**Date:** 2026-11-30 (America/Denver)  
**Author:** Ammon

---

## 1. Client story recap (why we did this)

Before this work, opening a PREIshare GitHub pull request started **nothing**. Teammates had to remember `npm install`, typecheck, and build on their own laptops. Those steps were easy to skip, results differed by machine, and broken dashboard code could reach `main` before anyone noticed (`docs/ci/pr-pain-and-goals.md`).

**What changed:** Every pull request **into `main`** now gets one shared GitHub Actions job named **Quality checks** (workflow **PR CI**). It installs dependencies, lints, typechecks, runs unit tests, and builds the TanStack Start dashboard. Humans still decide whether the change is the right product decision and whether it is safe to merge.

**Source notes:** `docs/ci/pr-pain-and-goals.md`, `docs/ci/pipeline-design.md`

---

## 2. What is automated on every pull request

| Stage | What runs | Where defined |
| --- | --- | --- |
| Trigger | `pull_request` to **`main`** only, when the PR is opened, updated (`synchronize`), or reopened | `.github/workflows/pr-ci.yml` |
| Concurrency | Newer push to the same PR cancels the older run | same (`cancel-in-progress: true`) |
| Setup | Check out the PR → Node.js **22** → `npm ci` (npm cache from `package-lock.json`) | same |
| Quality gates (this order) | **Lint** `npm run lint` → **Typecheck** `npm run typecheck` → **Test** `npm run test` (`vitest run`) → **Build** `npm run build` | same + `docs/ci/ci-scripts-notes.md` |
| Failure behavior | Any required step failing turns the job **red**. That should block merge **after** an admin requires this check (not automatic today) | `docs/ci/branch-protection-checklist.md` |

**Plain-language summary for stakeholders:**  
If install, lint, types, tests, or the production build break, the PR should show a failed **Quality checks** run. Teammates should fix the PR before merge—not skip the check, and not treat an AI comment as a green light.

**What CI does *not* do (by design):**  
- Does not deploy production or staging  
- Does not talk to live Supabase, run migrations, or seed embeddings  
- Does not approve product/UX decisions (listing copy, search ranking, dashboard nav)  
- Does not replace reading the diff  
- Does not store or print secret values in logs  
- Does not auto-merge  

---

## 3. What humans still decide

| Decision | Owner | Why it stays human |
| --- | --- | --- |
| Merge approval | Reviewer / maintainer | CI proves the known scripts passed, not that the feature is right |
| Using AI review prompts | Reviewer | AI can miss context, RLS nuance, or product intent; it must not approve or merge |
| Secret and env configuration | Maintainer | Names like `SUPABASE_SERVICE_ROLE_KEY` belong in host dashboards—not in the workflow file or PR body |
| Enabling required status checks | Repo admin | Branch protection is a GitHub setting. YAML alone does not block merge |
| Auth, RLS, and service-role use | Reviewer | Machines do not judge whether the service-role client leaks to the browser |
| Accepting red checks or skipping them | Tech lead | Do not disable the whole workflow to dodge a failure; fix the PR or the script |

**AI-assisted review boundary:**  
Use `docs/ci/ai-pr-review-prompts.md` to speed reading (diff summary, auth/Supabase/migration risk flags, review questions). A human must still approve or request changes on GitHub. AI output is **advice, not a merge vote**. Treating “LGTM” from a chatbot as approval is not CI.

---

## 4. How to enable branch protection (operator checklist)

Point admins at `docs/ci/branch-protection-checklist.md` and require at least:

1. Protect **`main`** (the only merge target this sprint designed for).
2. Require the CI job to pass before merge. Intended name: **Quality checks** on workflow **PR CI**. After the first real PR, copy the **exact** string GitHub shows on the Actions tab (it may appear as `PR CI / Quality checks`).
3. Prefer “Require branches to be up to date before merging.”
4. Require at least one human review. Do not auto-merge on AI output.
5. Do not require deploy jobs, live Supabase jobs, or checks that are not in `pr-ci.yml`.
6. Do not allow bypassing checks for routine contributor work.

**Status after verification:** [x] Not enabled yet  /  [ ] Enabled on main  

**Evidence:** `docs/ci/e2e-verification-log.md` — checklist sign-off blanks (maintainer name, date, copied check name) are still empty. This handoff does **not** turn the setting on.

**Maintainer who can edit branch protection:** __________________

---

## 5. Known limits and risks (honest scope)

Limits we actually designed around or saw in verification:

| Limit | Impact | Recommended next action |
| --- | --- | --- |
| No live PR Actions run in the e2e log | We proved commands locally, not the GitHub UI check title or cancel-in-progress | Open one draft PR into `main`, copy the check name, then enable branch protection |
| Secrets / private env | PR CI does **not** receive Supabase or embedding keys. Live listing/search/seed would fail or be unsafe on a PR runner | Keep first-pipeline Bucket A only. Document GitHub Secrets later; never commit `.env` / `.env.local` |
| Supabase / external services | Migrations, `npm run seed:embeddings`, and semantic search against `public.properties` stay off PR CI | Decide next sprint whether a non-prod project or containers are worth it—not this workflow |
| Thin tests, not flakes | Six unit tests in two files passed once; there is **no** browser e2e suite. We did not observe a flaky red X | Grow `src/**/*.test.ts` for logic you care about; do not add Playwright just to look busy |
| Inventory doc drift | `docs/ci/project-ci-inventory.md` still says lint/test are MISSING | Trust `package.json` + `docs/ci/ci-scripts-notes.md`; update the inventory in a docs follow-up |
| `npm audit` noise | `npm ci` reported 9 vulnerabilities; that is **not** a PR gate | Track separately; do not paste secrets into chat to “fix” audit |
| Push to `main` does not run this workflow | The “every PR” promise only applies to pull requests targeting `main` | Do not merge by pushing straight to `main` if you want the gate |

---

## 6. Verification snapshot

From `docs/ci/e2e-verification-log.md` (2026-11-30, verifier Ammon). This is what we **actually** recorded—not a hoped-for GitHub run.

- **PR opened / workflow triggered:** **no** — no Actions run URL. YAML is set to run on PRs to `main`; that was not exercised in the GitHub UI.
- **Expected steps ran in order:** **yes, locally** — `npm ci` → `npm run lint` → `npm run typecheck` → `npm run test` → `npm run build`, all exit 0, Node `v22.23.4`.
- **Intentional failure experiment (optional):** **no** — we did not break a script on purpose to watch a red X on GitHub.
- **AI review prompt trial:** **yes** — Prompt 2 (risk flags) on the service-role helper `src/lib/supabase/server.ts`. Output stayed advisory (questions, no approve/merge). Human call: ask for more info, not approve.
- **Blockers found:** Branch protection not enabled; exact GitHub check title unverified; no live cancel-in-progress proof; inventory still stale; unit coverage thin.

**Overall gate status from the log:** Credible with known gaps. **Safe for Sprint 6 stakeholder handoff?** Yes with caveats.

---

## 7. Artifact index (where everything lives)

| Artifact | Purpose |
| --- | --- |
| `docs/ci/pr-pain-and-goals.md` | Original PR pain and success goals |
| `docs/ci/ci-concepts-notes.md` | Beginner CI vocabulary (green/red, CI washing) |
| `docs/ci/project-ci-inventory.md` | What the repo could run before lint/test scripts were added |
| `docs/ci/pipeline-design.md` | Planned stages before YAML |
| `.github/workflows/pr-ci.yml` | Live PR CI workflow |
| `docs/ci/ci-scripts-notes.md` | Scripts CI relies on (current commands) |
| `docs/ci/branch-protection-checklist.md` | Admin steps to require checks |
| `docs/ci/ai-pr-review-prompts.md` | Human-in-the-loop review prompts |
| `docs/ci/e2e-verification-log.md` | Proof the loop was exercised |
| `docs/ci/stakeholder-handoff.md` | This handoff |

---

## 8. What should roll into the next Sprint 6 topic

1. Turn on branch protection on `main` with the **real** GitHub check name after one PR run, and confirm contributors cannot merge on red.
2. Open a real pull request (not a push to `main`) and confirm **Quality checks** appears, including cancel-in-progress on a second push.
3. Update `docs/ci/project-ci-inventory.md` so lint/test are no longer labeled MISSING.
4. Decide policy for secrets and optional Supabase-backed checks on PRs (keep them **out** of the first job unless there is a non-prod plan).
5. Grow unit tests beyond the two files we have; still skip Playwright unless the team explicitly wants e2e.
6. Refine AI review prompts after one or two real PR trials (keep humans accountable).
7. Optionally triage the `npm audit` findings outside PR CI.

---

## 9. One-paragraph executive summary

PREIshare pull requests into `main` now have a GitHub Actions job (**PR CI** / **Quality checks**) that installs with `npm ci`, then runs lint, typecheck, unit tests, and a production build so broken changes fail in public instead of on a teammate’s laptop. That job does not deploy, does not use production Supabase, and does not merge the PR. AI-assisted prompts can speed review of auth and data risks, but merge decisions, secret handling, and product judgment stay with humans. Admins still need to enable branch protection using `docs/ci/branch-protection-checklist.md`. Local commands passed on 2026-11-30; a live GitHub PR run and required-check setting remain the next steps.
