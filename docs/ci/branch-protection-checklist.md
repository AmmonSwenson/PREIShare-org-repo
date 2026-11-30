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
