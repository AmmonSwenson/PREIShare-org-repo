# Branch protection checklist (PREIshare PR CI)

## Purpose

Connect the automated green/red signal from `.github/workflows/pr-ci.yml` to merge policy on protected branches. This document is for maintainers with **admin access**. Contributors without admin rights prepare and verify the checklist only — writing this file does **not** turn branch protection on.

## Protected branches

- [ ] Protect `main` (the only merge target named in `docs/ci/pipeline-design.md`)
- [ ] Do **not** add `develop` or other branch names unless the pipeline design is updated first

## Required status checks

After the workflow has run at least once on a PR, GitHub will show the check name. Copy the name from that run if it differs from the job `name:` below.

- [ ] Require status checks to pass before merging
- [ ] Required check name must match this workflow’s quality job:
  - Workflow `name:` **PR CI**
  - Job id: `ci`
  - Job `name:` **Quality checks**
  - GitHub often displays this as **Quality checks** or **PR CI / Quality checks** — use the exact string from a real PR Actions run
- [ ] Prefer “Require branches to be up to date before merging” so the last CI run reflects the merge base
- [ ] Do not mark this setting complete until a maintainer with admin rights has actually saved it in **Settings → Branches**

## What CI already enforces (automated)

These steps live in `.github/workflows/pr-ci.yml` and must stay required together (one job):

- Dependency install (`npm ci`)
- Lint (`npm run lint`)
- Typecheck (`npm run typecheck`)
- Tests (`npm run test` → `vitest run`)
- Production build (`npm run build`)

Triggers: `pull_request` to `main` with types `opened`, `synchronize`, and `reopened` so new commits re-run CI. Concurrency cancels an in-progress run for the same PR when a newer push lands.

## What humans still own (not optional)

- [ ] At least one human review/approval before merge
- [ ] AI-assisted review prompts are helpers only — never auto-merge on AI output alone (`docs/ci/pr-pain-and-goals.md`, `docs/ci/ci-concepts-notes.md`)
- [ ] Secret/config and product intent review outside a pure CI green (listing UX, RLS, service-role use)
- [ ] Final merge decision stays with a person. A green **Quality checks** run means the known scripts succeeded — not that the change is the right product decision.

## What not to require yet

- [ ] Do not require optional or flaky jobs that are not in `pr-ci.yml`
- [ ] Do not require deploy/production jobs on pull requests (Vercel/host dashboards stay human-controlled)
- [ ] Do not store secrets in the PR CI workflow just to satisfy a check
- [ ] Do not require live Supabase, seed, or migration jobs on PRs

## Readiness sign-off

- [ ] Workflow file path: `.github/workflows/pr-ci.yml`
- [ ] Triggers: `pull_request` to `main` (`opened` / `synchronize` / `reopened`)
- [ ] Concurrency: cancel in-progress runs for the same PR when new commits land
- [ ] This checklist was prepared without flipping repository settings (author may lack admin rights)
- [ ] Maintainer who can edit branch protection: __________________
- [ ] Date verified against a real PR check run: __________________
- [ ] Exact check name copied from that run: __________________

## Notes for Sprint 6 handoff

A **red** required check should block merge. A **green** check means automated quality gates passed — not that product review is done. Enable the settings above only if you have admin access; otherwise hand this file to a maintainer.

## Enforcement record

This section was added after the existing checklist. The sections above stay in this file. They describe the rules we intended. This section records what GitHub actually saved. Branch protection is a GitHub website setting, not code. Writing this file does not turn a rule on. A rule that did not save is not enforced. Do not describe it as on.

- Date: 2026-11-30
- GitHub user who tried: AmmonSwenson
- Repository visibility seen on the repo page: public
- Could open Settings and change rules: yes, I am an admin
- Screen used: classic branch protection
- Branch name pattern: main
- Paid upgrade: No paid GitHub upgrade was purchased.

### Intended rules versus what saved

Copied from docs/ci/pr-approval-roles.md: the human reviewer who may approve is GitHub collaborator `thortek`; the maintainer who may merge is the same person, `thortek`. The roles file does not name an approval count, so this attempt used **1** because this gate needs at least one human approval. The AI assistant is not an approver.

- Require a pull request before merging. Wanted: yes. Result: **saved**. What I saw after refresh: `main` still has required pull request reviews (`required_approving_review_count` is 1). Open sample pull request 1 shows `REVIEW_REQUIRED` and remains Open, not Merged. I did not click Merge.
- Human approvals before merge. Count and approver roles from docs/ci/pr-approval-roles.md: count **1**; approver is `thortek` (human reviewer). Count is at least 1. The AI assistant is not an approver. Result: **saved**. What I saw after refresh: required approving review count is still 1. GitHub does not list a chat assistant as a reviewer.
- Required status check from the existing workflow `.github/workflows/pr-ci.yml`. Exact check name selected: **Quality checks** (job `name` on workflow **PR CI**; a finished Actions run on pull request 1 showed that name). No new workflow was added. Result: **saved**. What I saw after refresh: required status checks still list `Quality checks`, with “require branches to be up to date” (`strict: true`). Lock branch is off. Required signed commits are off. Required deployments were not turned on.
- Who may merge, from docs/ci/pr-approval-roles.md: GitHub collaborator `thortek`. Did GitHub limit merge to those people? **no**. This user-owned public repository has no branch restriction list (org team restrictions were not available). That limit is **not enforced** by GitHub.

### Gaps

- GitHub does **not** restrict who may merge to `thortek` only. Result: not shown / could not set. That merger limit is **not enforced**.
- `enforce_admins` is off, so a repository admin could still push in ways a required review would not catch. That extra force is **not enforced**.
- Bypass-list UI was **not shown** on this classic protection save; nobody was added as a bypass, including the AI.

### What humans still do

People still follow docs/ci/human-judgment-checklist.md and docs/ci/ai-review-orchestration.md before merge, including for sign-in, money, privacy, and product intent. The sample review in docs/ci/sample-pr-review/critique-and-prompt-revision.md is advice only and is **not** a required status check. The AI assistant does not approve or merge (`docs/ci/ai-review-overlay-brief.md`). The existing pr-ci workflow remains the only automated check this record tried to require. The sample pull request with the planted privacy mistake stays unmerged.
