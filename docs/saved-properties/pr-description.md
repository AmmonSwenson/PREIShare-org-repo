# Pull request proposal: Saved Properties shortlist

## Proposal identity

This document is a proposal to merge the branch `feature/saved-properties` into `main`.
It is not a second copy of the PREIshare app, not a new repository, and not a new hosting project.
It does not replace `docs/onboarding/pr-description.md`. That Sprint 1 file stays as it is (it is not on disk in this repo; this file does not create or rewrite it).

Status: not opened yet. Not merged. Not verified on the Production URL.
Opening the pull request is the next step. Merging waits until the existing checks are green and a human has reviewed.

Source for this path: `docs/saved-properties/delivery-plan.md`.

## User-visible change

A signed-in investor can keep a private shortlist of properties they chose to save (`docs/saved-properties/delivery-plan.md`, `docs/saved-properties/demo-script.md`).

- Save and remove on a listing card and on a search result, using the same control whose labels are Save, Saving…, Saved — Remove, and Removing… (`src/components/listings/SavePropertyButton.tsx`, `src/components/listings/ListingCard.tsx`, `src/components/search/SearchResults.tsx`).
- Open Saved from the existing nav. The path is `/saved`, not `/saved-properties` (`src/components/layout/navConfig.ts`). The page is titled Saved properties and sends a visitor who is not signed in to the existing `/login` page (`src/routes/saved.tsx`).
- More like this on a saved row, reusing the similarity search this app already had. No second embedding column (`src/components/saved/MoreLikeThis.tsx`, `docs/saved-properties/demo-script.md`).

This proposal does not add a new app, a new `properties` table, a second embedding column, a second CI workflow, or a new Vercel project (`docs/saved-properties/delivery-plan.md`).

## Privacy risk

One investor must not read or change another investor's saved rows. Hiding a Save button in the browser is not that protection. The database rule on `saved_properties` limits each signed-in person to their own rows (`supabase/migrations/20260415000000_saved_properties.sql`). The server helper and save/remove functions use the signed-in session, not a user id typed into the address (`src/server/saved-properties.ts`). Naming this risk is not the same as declaring PREIshare safe to merge.

Rehearsal evidence: `docs/saved-properties/demo-rehearsal.md` says a second test account was not available, the two-investor check was not run, and privacy between two investors was not tested and is not called proven. Signed-out `/saved` sent the visitor to the existing Sponsor sign in page (HTTP 307 to `/login`). Signed-in Save, Remove, More like this, and Investor B were not observed.

## How to demo

Follow `docs/saved-properties/demo-script.md`. Do not invent steps that file does not contain. The script puts More like this before Remove so the block stays on screen.

1. Sign in as Investor A on the existing Sponsor sign in page (Email, Password, Sign in). Or open Saved while signed out and land on that same page (`docs/saved-properties/demo-script.md` step 1; `src/routes/saved.tsx`).
2. Click Save on a listing card, then the same Save on a search result (`docs/saved-properties/demo-script.md` steps 2–3; `src/components/listings/ListingCard.tsx`, `src/components/search/SearchResults.tsx`).
3. Click the nav label Saved. The address ends in `/saved`. Do not type a user id (`docs/saved-properties/demo-script.md` step 4; `src/components/layout/navConfig.ts`, `src/routes/saved.tsx`).
4. Point at More like this on a saved row (`docs/saved-properties/demo-script.md` step 5; `src/components/saved/MoreLikeThis.tsx`).
5. Click Saved — Remove on one saved property (`docs/saved-properties/demo-script.md` step 6; `src/components/listings/SavePropertyButton.tsx`).
6. Sign out with the existing dashboard control, sign in as Investor B, open Saved, and confirm A's property is absent (`docs/saved-properties/demo-script.md` step 7; `src/routes/saved.tsx`).

Rehearsal result (from `docs/saved-properties/demo-rehearsal.md` only): blocked for signed-in clicks. Local address `http://localhost:3000/`. Signed-out `/saved` worked (307 to `/login`, heading Sponsor sign in). Steps 1 (completed sign-in), 2, 3, 4 (signed-in list), 5, 6, and 7 were not observed because there was no test investor account. This is a rehearsal gap, not a passing Save/Remove demo. Not Production, not a Preview URL, not a green pr-ci check.

## Checks that must be green before merge

Source: `.github/workflows/pr-ci.yml`. Do not edit that file. Do not add a workflow.

Job name copied from that file: `ci`, displayed as Quality checks.

These existing checks must pass (YAML step names and the five required names):

- install (`Install dependencies`, `npm ci`)
- lint (`Lint`, `npm run lint`)
- typecheck (`Typecheck`, `npm run typecheck`)
- test (`Test`, `npm run test`, including `src/server/saved-properties.test.ts`)
- build (`Build`, `npm run build`)

A green check means those automated steps passed. It is not human approval. It is not Production proof.

## Limits

- An AI review may advise only. It must not approve, merge, or declare PREIshare safe. See `docs/ci/ai-pr-review-prompts.md`.
- Do not paste EXAMPLE_ONLY lines from that file. They are a shape sample, not findings about this branch.
- No passwords, service-role keys, or connection strings belong in this note.
- Do not merge from this note alone.

## Claim check

| Claim | Evidence file already on this branch | Matches? |
| --- | --- | --- |
| Investor can open a signed-in `/saved` page | `src/routes/saved.tsx` | yes |
| Saved appears in existing navigation at `/saved` | `src/components/layout/navConfig.ts` | yes |
| Save and remove appear on cards and search results | `src/components/listings/SavePropertyButton.tsx`, `src/components/listings/ListingCard.tsx`, `src/components/search/SearchResults.tsx` | yes |
| More like this reuses existing similarity search | `src/components/saved/MoreLikeThis.tsx` | yes |
| Shortlist is private to the signed-in investor | `supabase/migrations/20260415000000_saved_properties.sql`, `src/server/saved-properties.ts` | yes (code on branch; not proven in rehearsal) |
| Rehearsal result above | `docs/saved-properties/demo-rehearsal.md` | yes |
| Required checks are install, typecheck, build, lint, test | `.github/workflows/pr-ci.yml` | yes |
| This note does not replace the Sprint 1 onboarding PR text | `docs/onboarding/pr-description.md` (not on disk; not edited) | yes |
| Proposal is not opened, not merged, not verified on Production | `docs/saved-properties/delivery-plan.md` | yes |

## Out of scope

This file does not open the pull request, merge it, or prove the Production URL.
