# Saved Properties production verification

Live proof on the existing Production site. Topic 1's local checklist is already completed. This file does not rebuild the feature.

## Result
- Result: FAIL
- Checked at: 2026-12-11, 12:48–12:49 America/Denver (MST); Logs view reopened 2026-12-11, 13:06–13:07 America/Denver (MST) after a repeat Production visit
- Checker: Ammon Swenson

## Production URL
- Copied from: docs/saved-properties/production-deploy-check.md
- URL used: https://prei-share-org-repo-omega.vercel.app
- Same existing Hobby project as Sprint 1: yes
- This address is a Preview URL, localhost, or the host dashboard: no

Rejected (not used as proof): unique deployment host from the latest GitHub Production status, `https://prei-share-org-repo-8t6xil0y4-ammonswenson.vercel.app`. That host has a long deploy code. localhost was not used. The Vercel dashboard was not used as the app address.

## HTTP status and screen
- How you checked: `curl -sS -D - -o /tmp/prod-home-body.html -w "http_code=%{http_code}\n" "https://prei-share-org-repo-omega.vercel.app"` then the same host with `-L`; `curl` on `/saved` without following redirects; `curl -L --max-redirs 5` on `/saved`; browser fetch of home, `/saved`, and `/login`; one headless Chrome screenshot of home.
- Home status code: 200
- Home screen: title PREIshare Investor Dashboard. Heading PREIshare. Kicker PREIshare · Sprint 3 scaffold. Body: Investor dashboard shell — starter home route. Nav: Home, About, Search, Docs. Not a Vercel 404 page.
- Host 404 or NOT_FOUND seen: no on the Production home URL and no on `/saved`. Path `/saved-properties` returned HTTP 404 and was not used as the Saved page.
- Signed-out /saved: HTTP 307, `location: /login`. After follow, HTTP 200 at `https://prei-share-org-repo-omega.vercel.app/login`. Screen: kicker Sponsor access, heading Sponsor sign in, line Sign in to manage PREIshare properties you are allowed to see., labels Email and Password, button Sign in, link New sponsor? Create an account. Not Saved properties. Not a host 404.
- Signed-in /saved: not observed. No test investor session on this host. The Production browser client throws `Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY` before sign-in can create a session.

## Investor A walkthrough
- Account label: none. No Production test investor. Sign-in was not submitted. No password recorded.
- Saved a property from: not observed. Signed-out `/dashboard/listings` returned HTTP 307 to `/login`. Search GET was HTTP 200 (semantic search form). Search POST `/api/properties/search` returned HTTP 503 with `Search is not configured (missing embedding or Supabase server env).` No Save click.
- /saved after save: not observed
- More Like This: not observed
- Removed one saved property: not observed

## Investor B privacy check
- Second account label: none. Second test investor was not available.
- Could B see A's saved property: not observed
- B's /saved screen: not observed. Privacy was not assumed.

## Deployment logs
- Project: existing Hobby project, not a new project
- Deployment: Production deployment named in the deploy-check doc (GitHub deployment 8481085629, commit `030c00080450f9262443d2afd233f075d8ada488`, target Production). Opened that deployment's host Deployment page (Logs tab visible). Did not open a Preview deployment. The visit at 12:48 MST was served by later Production on the same stable URL; that Production Deployment page was opened too.
- Log view label: Logs (tab on the Production deployment page; sidebar also lists Logs). The same page includes a Runtime Logs heading.
- Time window: visit 2026-12-11 12:48–12:49 America/Denver (MST); log view opened for a repeat visit 2026-12-11 13:06–13:07 America/Denver (MST) on the same Production URL (`/`, `/saved` 307 to `/login`, `/login`)
- What the logs showed: the opened log view was empty. No request rows. No path such as `/saved`. No status numbers. No error lines. The Deployment page showed unlabeled placeholders (Created, Status, Duration, Environment, Domains, Source) and a Runtime Logs skeleton with no entries. The dedicated Logs URL required Vercel sign-in, so it did not list rows either. No log lines were invented. Curl response headers were not used as log lines.
- Secret values pasted: no

## Comparison
- Local checklist docs/saved-properties/verification-checklist.md: already completed; this file does not reopen it as unfinished work
- Mismatches with that checklist: on Production, signed-in save, remove, signed-in `/saved`, and the two-investor RLS click were not observed. The signed-out `/saved` gate matched the checklist (redirect to existing `/login`). Missing Production env names recorded in docs/saved-properties/env-var-verification.md explain why sign-in could not start.
- Mismatches with docs/saved-properties/demo-script.md: demo beats 1 (completed sign-in), 2 (Save on a card), 3 (Save on search), 4 (signed-in Saved list), 5 (More like this), 6 (Remove), and 7 (Investor B) were not observed on Production. Signed-out open of Saved did send the visitor to Sponsor sign in, which matches the script's gate. Search on Production could not return listings (HTTP 503).
- Env name check docs/saved-properties/env-var-verification.md: already done; no secret values copied here. That file recorded `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` as missing on existing Vercel Production.

## Fail rules applied
- Proof address was Preview, localhost, or a dashboard URL: no
- A 404 was treated as success: no
- Overall Result matches the evidence above: yes

Result is FAIL because the signed-in shortlist actions were not observed and the second-investor privacy check was not observed. Home HTTP 200 and the signed-out login redirect are not enough for PASS.

## Out of scope
- No new hosting project
- No application code changes in this check
- No second properties table, embedding column, or CI workflow

## Raw notes

Date: 2026-12-11 12:48–12:49 America/Denver (MST). Checker: Ammon.

Copied Production URL from docs/saved-properties/production-deploy-check.md: https://prei-share-org-repo-omega.vercel.app
Rejected unique host: https://prei-share-org-repo-8t6xil0y4-ammonswenson.vercel.app
Did not use localhost. Did not use the hosting dashboard as the app.

curl home, no -L: HTTP/2 200, server Vercel, url_effective https://prei-share-org-repo-omega.vercel.app/
curl home -L: HTTP 200, same URL. Title: PREIshare Investor Dashboard. Heading PREIshare. Not NOT_FOUND.
Chrome screenshot of that home URL: PREIshare heading, Sprint 3 scaffold kicker, Open investor dashboard, About This Starter, Router Guide. Nav Home About Search Docs.

curl /saved no follow: HTTP/2 307, location /login, redirect_url https://prei-share-org-repo-omega.vercel.app/login
curl /saved -L: final HTTP 200 at /login. Heading Sponsor sign in. Line: Sign in to manage PREIshare properties you are allowed to see. Email, Password, Sign in, New sponsor?
Browser fetch of /saved showed the same login page, not Saved properties, not 404.

curl /login -L: HTTP 200, same Sponsor sign in copy.

curl /dashboard/listings: HTTP 307 to /login.
curl GET /search: HTTP 200, semantic search form.
curl POST /api/properties/search JSON query denver: HTTP 503, error Search is not configured (missing embedding or Supabase server env).

curl /saved-properties: HTTP 404. Not used as Saved.

Production client module supabase.client-D9y5epvW.js throws Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. No secret values were in that file.

No Investor A account. Did not type a password. Did not save, did not open a signed-in /saved list, did not see More Like This, did not remove a save.
No Investor B account. Privacy not observed. Not assumed.

Opened Logs on the existing Hobby Production deployment (Logs tab and Runtime Logs heading). Opened log view was empty: no `/saved` path, no statuses, no errors. Dedicated Logs URL showed Vercel sign-in, not rows. Did not invent log lines. Did not treat curl headers as logs.

Did not edit src/routes/saved.tsx. Did not create a hosting project. Did not copy env values.
