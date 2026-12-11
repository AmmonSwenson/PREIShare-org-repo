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
- If I could not change settings, the maintainer must confirm: not needed for opening Settings. Maintainer `thortek` must still confirm the human Approve click. GitHub does not restrict who may merge to `thortek` only; that gap is recorded in the checklist and is not turned on by this file.

Writing this file does not turn a rule on. A rule that did not save is not enforced.

## Gate 1 — existing pr-ci check

- Pull request: 2 and https://github.com/AmmonSwenson/PREIShare-org-repo/pull/2
- Head branch: feature/saved-properties
- Base branch: main
- Result on the latest commit before I clicked Merge: green
- Run id or run URL from GitHub, compared with docs/saved-properties/pr-ci-run-log.md: newest run on head `9dbcd49` is https://github.com/AmmonSwenson/PREIShare-org-repo/actions/runs/48853956142 (Quality checks passed). The run log’s first green feature run remains https://github.com/AmmonSwenson/PREIShare-org-repo/actions/runs/48852781781 on `0015cbe`. A Vercel preview check is not this gate.
- Commit id that the green check covered: 9dbcd49f40b8b0eaee406f5ad088ec3c007bdcbd (latest head; Quality checks success). Earlier logged feature SHA: 0015cbe6942dd80453cc48c3609e0a839785db13.
- I merged while pr-ci was red or not run: no
- I did not merge while pr-ci was red or not run.

## Gate 2 — human review

- Was docs/saved-properties/human-review-record.md complete before merge: no
- Human reviewer name, a person and not an AI tool: thortek (named in the review record and in docs/ci/pr-approval-roles.md). thortek has not recorded a look. GitHub shows REVIEW_REQUIRED. The AI assistant is not the approver.
- Review date: 2026-12-11 (Ammon Swenson wrote the record). Privacy outcome is needs-info until thortek records a look.
- Open blockers at merge time: privacy is needs-info; the review record says the gate is not ready for merge; GitHub requires a human approval.

## Merge decision

- Both gates passed: no
- I clicked Merge: no
- If I did not merge, the gate that failed and why I stopped: Gate 2. The human review record is not complete for merge: privacy is needs-info until a second named human (`thortek`) records a check. A green pr-ci check does not override that. I did not invent a merge commit id.
- Merge method GitHub showed: not merged
- Merge commit id GitHub showed after merge: not merged
- If squash or rebase created a different id than the commit pr-ci checked, both ids: not merged
- Date and time merged: not merged
- How this receipt reached the repo: committed and pushed on `feature/saved-properties` because merge was refused. Not pushed to `main`. No follow-up docs pull request.

## What this step did not do

- Did not create a new Vercel project or treat a Preview URL as the ship.
- Did not add a second workflow beside `.github/workflows/pr-ci.yml`.
- Did not rebuild the shortlist, the properties table, or pgvector.
- Did not paste secrets, keys, or passwords.
- Did not click Merge. The pull request stays open.
