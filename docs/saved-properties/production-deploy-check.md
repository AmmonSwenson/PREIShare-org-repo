# Production deploy check — merge reached the existing Hobby project

Date: 2026-12-11 (America/Denver)
Checked after the merge to main: yes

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

- Preview or git-hash URL I saw (or "none shown"): unique deployment host `https://prei-share-org-repo-lnfacs0w5-ammonswenson.vercel.app` from GitHub Production deployment status. Not used as proof.
- Accepted a Preview URL as proof: no
- Accepted a git-hash deployment URL as proof: no
- Why: only the stable Production URL is the sponsor's site.

## Deployment from the merge

- Merge commit from docs/saved-properties/merge-record.md: 030c00080450f9262443d2afd233f075d8ada488
- Production deployment id or name: GitHub deployment 8481085629
- Deployment git commit: 030c00080450f9262443d2afd233f075d8ada488
- Merge commit and deployment commit match: yes
- Deployment target: Production
- Source branch: main
- This deployment is a Preview deployment: no

## Live check

- Final HTTP status on the stable Production URL, after following redirects only on this same host: 200
- Wrote "below 500" or "not a 5xx" as success: no
- What rendered in the browser: title PREIshare Investor Dashboard
- Saw the PREIshare app (not a host 404 / NOT_FOUND page): yes
- 404 or NOT_FOUND on the first check: no
- If a 404 happened: not used. `vite.config.ts` already has `import { nitro } from 'nitro/vite'` and `nitro()` immediately after `tanstackStart()`. I did not create a new Vercel project. I did not set outputDirectory to dist.
- If no 404 happened: not applicable. First check was HTTP 200 and the app rendered. I did not create a new project and did not set outputDirectory to dist.
- A build log that says Ready does not override a live 404: acknowledged

## Secrets

- This file has no API keys, service-role keys, tokens, cookies, or .env values.

## Not claimed here

- Environment-variable names are not checked in this note.
- Saved Properties behavior on /saved is not checked in this note.
- This note only shows that the merge commit is the Production deployment on the existing Hobby project and that the stable URL returns HTTP 200 and renders the app.
