# Saved Properties delivery plan

Status: topic 2 delivery plan. The shortlist already exists. This note does not build it again and does not merge.

## Where the work already is

- Repository: this existing PREIshare repo. Not a new app.
- Feature branch: `feature/saved-properties`
- What `git branch --show-current` printed: `feature/saved-properties`
- This branch is not what Production serves. Save, `/saved`, and More Like This are not live until a later merge to `main`.

## What I confirmed by reading (do not rebuild these)

| Doc I opened | One sentence I found | What it means for delivery |
| --- | --- | --- |
| `docs/handoff/sprint7-topic1-saved-properties-handoff.md` | Topic 2 opens a pull request from `feature/saved-properties`, waits for green existing pr-ci, human review, then merge, then the same Production URL. The public site does not have this feature yet. | Topic 2 delivers this branch. It does not merge from the handoff itself. |
| `docs/saved-properties/feature-brief.md` | A signed-in investor keeps a private shortlist. Do not recreate `properties`, pgvector, `match_properties`, pr-ci, or a new hosting project. | The investor shortlist is already specified. Do not recreate it. |
| `docs/saved-properties/verification-checklist.md` | Typecheck and test already run from `package.json`; two-investor Row Level Security, `/saved` sign-in gate, shared Save/Remove, and More Like This reuse are already recorded. | Repo checks from topic 1 are done. This plan does not list them as missing. |
| `docs/saved-properties/production-readiness.md` | One existing Hobby project; the shortlist is not on Production until after merge. HTTP 200 and a rendered app is healthy. A 404 is a failure. | The shortlist is not on Production until after merge. |
| `docs/vercel-hobby-setup.md` | That Sprint 1 file is not on disk. The same Hobby project and Production URL are already written in `docs/onboarding/team-orientation-notes.md` and `docs/ci/stakeholder-handoff.md`. Production deploys from `main`. | One Hobby project already exists. Production deploys from `main`. Do not create another project. |

## Delivery order (this topic, later steps)

1. Sponsor demo of the branch, before anyone claims the public site has the feature.
2. One pull request from `feature/saved-properties` into `main`. A pull request is a proposal, not a merge.
3. Wait until the existing pr-ci check is green. That check is `.github/workflows/pr-ci.yml`. It already runs install, typecheck, build, lint, and test. Do not add a second workflow and do not edit that file.
4. Human review using the checklists already in `docs/ci` (`docs/ci/human-judgment-checklist.md`, `docs/ci/ai-pr-review-prompts.md`, and `docs/ci/branch-protection-checklist.md`). A green check is not a substitute for a person.
5. Merge to `main` only after the green pr-ci check and the human review are both done.
6. Production check on the same Production URL recorded for Sprint 1 Hobby (`docs/vercel-hobby-setup.md` if present; otherwise `docs/saved-properties/production-readiness.md`). Not localhost. Not a Preview URL. Not the host dashboard URL.

## Forbidden in this delivery

- Do not scaffold a new app.
- Do not create a new `saved_properties` table. Topic 1 already added it.
- Do not add a second continuous integration workflow.
- Do not create a new Vercel project or a new GitHub repository.
- Do not paste API keys, passwords, tokens, or `.env` values into this file.
- Do not treat a Preview URL, localhost, or a 404 as a successful ship.

## Same host only

- Host notes: `docs/vercel-hobby-setup.md` (not on disk). Copy from `docs/saved-properties/production-readiness.md`, `docs/onboarding/team-orientation-notes.md`, and `docs/ci/stakeholder-handoff.md`. Do not invent a new project name.
- Plan: Hobby (free). One project for the whole course.
- Production URL: `https://prei-share-org-repo-omega.vercel.app` (the stable URL already recorded; not a Preview URL).
- What I saw on that URL today: the existing app rendered (HTTP 200, title PREIshare Investor Dashboard). `/saved` returned 404, which is expected because this branch has not merged. A working homepage does not mean `/saved` is live.

## How I will know Production is healthy (later, after merge)

- Healthy means the Production URL returns HTTP 200 and the app renders.
- A 404, including a 404 on every route, is a failure. “Status below 500” is not success.
- Deployment logs for the Production deployment of `main` are for the later check. A build log does not override a live 404.

## Risks a sponsor can read

- Until the merge, the public site will not show Saved Properties.
- Two investors must never see each other’s saves. The database rule from topic 1 is the protection, not a hidden button.
- If the `saved_properties` database change is not applied on the live database, Save can fail after the website updates. Confirm that with whoever manages Supabase. Do not put the key in git.

## What this plan does not do

This file does not open a pull request, does not merge, and does not create the later demo, review, or production notes. Those are the next steps.
