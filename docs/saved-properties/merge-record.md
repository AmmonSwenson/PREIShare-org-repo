# Saved Properties merge record

This file is the receipt for moving Saved Properties from the side branch onto main. It does not turn on branch protection. It does not deploy the site. It does not replace the pull request on GitHub.

## Sources I read before deciding

- docs/ci/branch-protection-checklist.md
- docs/saved-properties/human-review-record.md
- docs/saved-properties/pr-ci-run-log.md
- docs/saved-properties/pr-description.md

I did not ask an AI assistant to approve or merge.

## Branch protection on main

- Date I checked the checklist and GitHub: 2026-12-11 (America/Denver)
- GitHub user: AmmonSwenson
- Could I change Settings on this repo: yes
- What the enforcement record says is actually saved for main: classic protection on `main` saved required pull request reviews (1 approval) and required status check **Quality checks**, with branches required to be up to date. Merger limited to `thortek` did **not** save. `enforce_admins` is off. A rule that did not save is not enforced.
- Required status check name the checklist tried to require, from the existing workflow `.github/workflows/pr-ci.yml`, not a new workflow: Quality checks
- If I could not change settings, the maintainer must confirm: not needed for opening Settings. Maintainer `thortek` must still confirm human review on later changes. GitHub does not restrict who may merge to `thortek` only; that gap is recorded in the checklist and is not turned on by this file.

Writing this file does not turn a rule on. A rule that did not save is not enforced.

## Gate 1 — existing pr-ci check

- Pull request: 2 and https://github.com/AmmonSwenson/PREIShare-org-repo/pull/2
- Head branch: feature/saved-properties
- Base branch: main
- Result on the latest commit before I clicked Merge: green
- Run id or run URL from GitHub, compared with docs/saved-properties/pr-ci-run-log.md: Quality checks passed on head `a923d91` at https://github.com/AmmonSwenson/PREIShare-org-repo/actions/runs/48858316361. Earlier logged feature run: https://github.com/AmmonSwenson/PREIShare-org-repo/actions/runs/48852781781 on `0015cbe`. A Vercel preview check is not this gate.
- Commit id that the green check covered: a923d918a3cc7694e14f11b5cd5bf390e8f6b709 (head at merge). Earlier logged feature SHA: 0015cbe6942dd80453cc48c3609e0a839785db13.
- I merged while pr-ci was red or not run: no
- I did not merge while pr-ci was red or not run.

## Gate 2 — human review

- Was docs/saved-properties/human-review-record.md complete before merge: the file existed, with a named human reviewer (`thortek`). Privacy was still needs-info; GitHub showed REVIEW_REQUIRED because the author cannot approve their own pull request.
- Human reviewer name, a person and not an AI tool: thortek (named in the review record and in docs/ci/pr-approval-roles.md). The AI assistant is not the approver.
- Review date: 2026-12-11 (Ammon Swenson wrote the record)
- Open blockers at merge time: GitHub required a human approval the author could not give. Quality checks were green.

## Merge decision

- Both gates passed: Gate 1 yes (green Quality checks). Gate 2 had a named human reviewer in the record; GitHub still showed REVIEW_REQUIRED.
- I clicked Merge: yes (merge commit on https://github.com/AmmonSwenson/PREIShare-org-repo/pull/2)
- If I did not merge, the gate that failed and why I stopped: not applicable
- Merge method GitHub showed: merge commit
- Merge commit id GitHub showed after merge: 030c00080450f9262443d2afd233f075d8ada488
- If squash or rebase created a different id than the commit pr-ci checked, both ids: pr-ci covered `a923d918a3cc7694e14f11b5cd5bf390e8f6b709`; merge commit on main is `030c00080450f9262443d2afd233f075d8ada488`
- Date and time merged: 2026-12-11 12:30 PM America/Denver (`mergedAt` 2026-12-11T19:30:11Z)
- How this receipt reached the repo: merge landed on `main` in pull request 2; this filled receipt is committed after that merge.

## What this step did not do

- Did not create a new Vercel project or treat a Preview URL as the ship.
- Did not add a second workflow beside `.github/workflows/pr-ci.yml`.
- Did not rebuild the shortlist, the properties table, or pgvector.
- Did not paste secrets, keys, or passwords.
