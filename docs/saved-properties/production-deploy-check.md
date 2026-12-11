# Production deploy check — merge reached the existing Hobby project

Date: 2026-12-11 (America/Denver)
Checked after the merge to main: no. `docs/saved-properties/merge-record.md` says the Saved Properties pull request was not merged (Gate 2: privacy needs-info). This note still checks the existing Hobby Production site that publishes `main`. It does not invent a merge commit.

## Files I read

- docs/vercel-hobby-setup.md (not on disk; URL taken from the same Hobby record already copied in docs/saved-properties/production-readiness.md, docs/onboarding/team-orientation-notes.md, and docs/ci/stakeholder-handoff.md)
- docs/saved-properties/production-readiness.md
- docs/saved-properties/merge-record.md

## Same project

- Host: the existing Vercel Hobby project from docs/vercel-hobby-setup.md (same project already recorded; do not invent a second name)
- Plan: Hobby (free). No new Vercel project. No new GitHub repository.
- Production branch for this project: main
- Created a second hosting project for this check: no

## Stable Production URL

- Production URL: https://prei-share-org-repo-omega.vercel.app
- Copied from docs/vercel-hobby-setup.md: that file is not on disk; the URL is the stable Production URL already written in docs/saved-properties/production-readiness.md
- This address has no branch name and no long git hash: yes
- Used localhost as proof: no
- Used a Vercel dashboard URL as the site address: no

## URLs I did not accept

- Preview or git-hash URL I saw (or "none shown"): GitHub Production deployment status target_url `https://prei-share-org-repo-a5b97stxt-ammonswenson.vercel.app` (unique deployment host). Feature-branch Preview deployments also exist (for example GitHub deployment 8480684530 on `5edcad3`). Neither is the sponsor site.
- Accepted a Preview URL as proof: no
- Accepted a git-hash deployment URL as proof: no
- Why: only the stable Production URL is the sponsor's site.

## Deployment from the merge

- Merge commit from docs/saved-properties/merge-record.md: not merged
- Production deployment id or name: GitHub deployment 8180823069 (environment Production)
- Deployment git commit: ffe660485d1f4f74e71f63a642660014ae2a6ae2 (current GitHub `main`)
- Merge commit and deployment commit match: no. There is no merge commit. Production still publishes `main` at `ffe6604`, which is older than the unmerged feature branch. I did not wait for a merge that did not happen, and I did not create a new Vercel project.
- Deployment target: Production
- Source branch: main
- This deployment is a Preview deployment: no

## Live check

- Final HTTP status on the stable Production URL, after following redirects only on this same host: 200
- Wrote "below 500" or "not a 5xx" as success: no
- What rendered in the browser: title PREIshare Investor Dashboard; HTML length about 12k; not a host 404 page
- Saw the PREIshare app (not a host 404 / NOT_FOUND page): yes
- 404 or NOT_FOUND on the first check: no (home). `/saved` returned 404, which is expected because Saved Properties is not on `main`. This note does not claim `/saved` on Production.
- If a 404 happened: not used. Home was HTTP 200. `vite.config.ts` on the feature branch already has `import { nitro } from 'nitro/vite'` and `nitro()` immediately after `tanstackStart()`. I did not create a new Vercel project. I did not set outputDirectory to dist.
- If no 404 happened: not applicable for the homepage. First check of the stable Production URL was HTTP 200 and the app rendered. I did not create a new project and did not set outputDirectory to dist.
- A build log that says Ready does not override a live 404: acknowledged

## Secrets

- This file has no API keys, service-role keys, tokens, cookies, or .env values.

## Not claimed here

- Environment-variable names are not checked in this note.
- Saved Properties behavior on /saved is not checked in this note.
- This note does not claim the Saved Properties merge is the Production deployment. The merge did not happen. It shows the existing Hobby Production URL returns HTTP 200 and renders the current `main` app.
