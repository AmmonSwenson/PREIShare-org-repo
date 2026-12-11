# Saved Properties production-readiness notes

Status: notes only. The shortlist is not live on Production until topic 2 merges.

## Same Hobby project

- Host: the existing Vercel Hobby project recorded for this course. `docs/vercel-hobby-setup.md` is not on disk; the same project and URL are already written in `docs/onboarding/team-orientation-notes.md` and `docs/ci/stakeholder-handoff.md`. Copy from `docs/vercel-hobby-setup.md` if that file is added later. Do not invent a second project name.
- Do not create a new Vercel project, a new GitHub repo, or a second CI workflow. The course has one free Hobby project, and Production must stay on the URL already recorded.
- Production deploys from `main` on that one project (the GitHub fork Vercel already watches). This course stays on the free Hobby plan: no cron jobs, no Fluid Compute, no long maxDuration, no paid add-ons.

## Stable Production URL

- Production URL: `https://prei-share-org-repo-omega.vercel.app` (copied from `docs/onboarding/team-orientation-notes.md` and `docs/ci/stakeholder-handoff.md`; see also `docs/vercel-hobby-setup.md` if that file exists).
- Use this stable Production URL for later checks. Do not use localhost, a Vercel dashboard URL, or a Preview URL (an address that includes a branch name or a long git hash).
- What I saw when I opened that URL today: the existing app rendered (HTTP 200, title PREIshare Investor Dashboard). `/search` and `/login` also returned 200. `/saved` returned 404, which is expected because the shortlist is still on the feature branch. This is not a 404-on-every-route failure.

## What “healthy Production” means

- Healthy means the Production URL returns HTTP 200 and the existing app renders.
- A 404 (NOT_FOUND), including a 404 on every route, is a failure. “Status below 500” is not success.
- Deployment logs for the Production deployment of `main` are where a later check confirms the publish. Logs that say the build succeeded do not override a live 404.

## Server adapter reminder

TanStack Start on Vercel needs the Nitro server adapter. In `vite.config.ts`, expect `import { nitro } from 'nitro/vite'` and `nitro()` in the plugins array immediately after `tanstackStart()`. The package is installed with `npm install nitro`.

This step only looks at `vite.config.ts`; it does not change it. The file already has that import and `nitro()` immediately after `tanstackStart()`. Keep it that way.

If that adapter is missing, the build can still succeed and every route can 404. Do not “fix” this by setting `outputDirectory` to `dist` (that treats the app as a static export and can hide the real problem).

## Feature branch is not the live shortlist

- Feature name: Saved Properties shortlist (see `docs/saved-properties/feature-brief.md`).
- Repo checks already recorded: `docs/saved-properties/verification-checklist.md`.
- Current branch: `feature/saved-properties`.
- This branch is not what Production serves. Topic 2 must open a pull request, wait for a green `pr-ci` check, and get a human review before anyone merges to `main`.
- A healthy Production URL today does **not** mean `/saved` is live. Opening Production and seeing the old app is a healthy site, not proof that the shortlist exists there.

## Secrets stay out of git

- Supabase and other environment variables stay in the Vercel project dashboard and in CI secrets, the same places Sprint 1 and Sprint 4 already used. A markdown file in git is visible to anyone with the repo.
- This file must not contain API keys, service-role keys, tokens, or `.env` values.
- Do not add a new env var to git to “make Saved Properties work.”

## Out of scope for this note

- Do not recreate `properties`, pgvector, or `match_properties`.
- Do not edit `.github/workflows/pr-ci.yml` and do not add a file under `.github/workflows`.
- Do not merge this branch from this document, do not deploy from this step, and do not change `vite.config.ts`.
