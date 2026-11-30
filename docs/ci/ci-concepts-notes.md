# CI concepts notes — PREIshare dashboard

These notes share a vocabulary with `docs/ci/pr-pain-and-goals.md`. They do not add GitHub Actions YAML, product features, or secret values.

## In my own words

**Continuous integration (CI)**  
CI is the team habit of *automatically* running the same install and quality commands whenever someone proposes a change—almost always on a GitHub pull request. For PREIshare that means a cloud machine, not only the author’s laptop, runs `npm install`, `npm run typecheck`, and `npm run build` so we find out quickly if the TypeScript / TanStack Start dashboard is broken *before* it lands on `main`.

**Pipeline / workflow**  
A pipeline (GitHub calls the file a “workflow”) is the **ordered recipe** of those automated steps. A typical PREIshare recipe would be: check out this PR’s code → install npm packages in a clean folder → typecheck → build the dashboard → later, lint and test *if* those scripts exist in `package.json`. People write the recipe once; a shared cloud computer follows it the same way every time.

**Green check vs red X**  
- **Green:** every required automated step passed. That is a shared “the known scripts succeeded” signal. It is permission to *start* human review, not permission to merge without thinking (`pr-pain-and-goals.md`: humans still approve and decide merge).  
- **Red:** at least one required step failed (install, typecheck, or build today). Do not merge. A human reads the log, the author fixes, and CI runs again on the new push.

**Why every pull request (for PREIshare)**  
Step 1 listed forgotten local `npm install` / typecheck / build, no `.github/workflows/` job on open/update, skipped checks under time pressure, and reviewers redoing “does it build?”. Running **one** pipeline on **every** PR (open and each new commit) gives every teammate the same green/red signal. Checks only on some laptops, or only after merge, leave the same holes we already have.

## Pain → CI idea map

| Pain (from `docs/ci/pr-pain-and-goals.md`) | CI idea |
| --- | --- |
| No `.github/workflows/` folder, so opening a PR starts nothing | A workflow that **triggers on pull requests** (open + update), not a file that sits unused |
| `npm install` only if the author remembers; reviewers may lack `node_modules` | Pipeline always starts with install in a **clean** cloud environment |
| `npm run typecheck` and `npm run build` are easy to skip; nothing on the PR fails | Those scripts run on every PR; failure becomes a **red X** the team can open |
| No `lint` or `test` scripts in `package.json` yet | Do not pretend those steps exist. Automate them **after** scripts are named; until then they are a gap, not a fake check |
| Reviewers ask “did you typecheck?” instead of judging listing UX, RLS, or search | Red X filters obviously broken PRs so humans spend time on product and risk |
| No written line between machine proof and human merge; AI comments might look like approval | Green is a **signal**. AI review assists humans. Merge stays a human decision (not automatable in this sprint) |

Pains that do **not** map to a machine check: judging dashboard UX, RLS / service-role use, and whether the change is the right product. Those stay in “Human review stays in charge.”

## Non-examples (“CI washing”) — not real CI

1. **Only running `npm run build` on my laptop** — Proof stays personal. Other machines and `main` never get the same run, so we have not solved forgotten local checks.  
2. **Merging because an AI comment said the TypeScript “looks fine” while no PR check ran** — AI prompts help humans read a diff; they are not a green/red pipeline. Step 1 forbids treating AI as merge approval.  
3. **A workflow file in the repo that never triggers on `pull_request`** — The recipe exists on paper. Opening a PREIshare PR still starts nothing, which is our current pain.  
4. **Running typecheck/build only on `main` after merge** — Feedback is too late; broken dashboard code may already be on the default branch.  
5. **A job that always prints “success” even when `tsc` fails** — Hides the red X. That is worse than no CI, because reviewers trust a fake green.

## What I will demand from later agent-written YAML (preview)

- Triggers on pull requests (open and new commits), not only a manual “Run workflow” button.  
- Ordered steps that match scripts we actually have: install → typecheck → build, then lint/test only when `package.json` lists them.  
- A failed command must fail the job (red X) with a log on the PR.  
- No production deploy-from-PR, no printing secrets, no AI auto-merge. Humans still approve and merge.

## Open questions for inventory/design steps

- Exact scripts in this repo today: `npm install`, `npm run typecheck`, `npm run build` (`package.json`). There is **no** `lint` or `test` script yet.  
- Which checks are automatable vs must stay human (product UX, security judgment, merge)? Already answered in the pain-and-goals “human review” section—inventory should not reopen auto-merge.  
- Should a missing `lint`/`test` script skip those steps with a note, or should we add the scripts in a later step before wiring them?
