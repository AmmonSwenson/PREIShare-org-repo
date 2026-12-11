# Saved Properties portfolio handoff (Sprint 7, topic 2)

Who this is for: the PREIshare sponsor (plain language) and a future hiring manager (proof).

## What an investor can do on Monday

A signed-in investor can save a property from an existing listing card and from search results. They can take that property off their private shortlist later. They open the list at `/saved` from the navigation this app already had. On a saved property they can see More Like This, which reuses the similar-listings helper the app already had; we did not add a new matching tool.

The public address for this work is `https://prei-share-org-repo-omega.vercel.app`, recorded in [../saved-properties/production-verification.md](../saved-properties/production-verification.md). That is the same free hosting project from Sprint 1 (the older setup note `docs/vercel-hobby-setup.md` is not on disk; this URL is the one already written in the Production verification). A Preview URL, localhost (a page on your own computer), or a 404 (“not found”) page is not this proof.

The shortlist code is on that live address after the merge. A signed-in Save, Remove, and More Like This click on that live site was not recorded in the rehearsal or in the Production check, so this note does not claim those clicks were watched on Monday.

## Privacy a sponsor can repeat

Each investor can see and change only their own saves because the database returns only that person’s rows. Hiding the Save button is not the protection.

What the rehearsal actually showed: a visitor who was not signed in opened Saved and was sent to the existing Sponsor sign in page (heading **Sponsor sign in**; the page did not show Saved properties). A second test account was not available, so a two-investor privacy click is not recorded in the rehearsal.

## What changed since the topic 1 handoff

Earlier note: [sprint7-topic1-saved-properties-handoff.md](sprint7-topic1-saved-properties-handoff.md).

Topic 1’s shortlist is done and live. That earlier note said the feature was not on Production yet. That warning is outdated because this topic merged and verified the same Production URL.

Feature branch that was merged: `feature/saved-properties`.

## Delivery proof

- Demo script: [../saved-properties/demo-script.md](../saved-properties/demo-script.md)
- What the rehearsal showed: [../saved-properties/demo-rehearsal.md](../saved-properties/demo-rehearsal.md)
- Green merge (the existing automatic check in `.github/workflows/pr-ci.yml`, named Quality checks, was green; then a named human review; then merge; that workflow file was not replaced with a second workflow): [../saved-properties/merge-record.md](../saved-properties/merge-record.md)
- Environment-variable name check (names only; values stay in the host dashboard, not in git): [../saved-properties/env-var-verification.md](../saved-properties/env-var-verification.md). Names compared: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`. That note recorded each as missing on existing Production. No values are copied here.
- Production verification: [../saved-properties/production-verification.md](../saved-properties/production-verification.md). Home on the stable URL returned HTTP 200 and showed PREIshare. Signed-out `/saved` sent the visitor to login (not a host 404). Result of that live check: FAIL, because signed-in shortlist clicks and a second-investor check were not observed. Opened Logs / Runtime Logs on the existing Production deployment for that visit; the opened log view was empty.

## What a hiring manager can check

I directed a coding-agent to draft delivery notes, then judged each claim against the shortlist that already existed in this repo. I did not treat a Preview link as the live site, and I did not use a page on my own computer as Production proof. I did not paste secrets, passwords, or connection strings. Merge waited for a green existing pr-ci check (Quality checks in `.github/workflows/pr-ci.yml`) and a named human reviewer, then landed on `main` from `feature/saved-properties`. More Like This reused the existing similarity helper; no second embedding column.

## Honest next actions

- Ask the sponsor which extra shortlist detail they want next on this same site.
- Practice the one-sentence privacy explanation in an interview.
- On this same hosting project, add the missing setting names from the environment-variable note so a signed-in investor can use Save on the live site. Paste values only into the host dashboard, never into git.

## What we did not do

No new app. No recreated properties table. No second embedding column. No second CI workflow. No new Vercel project. No secrets in this file.

## Notes this handoff is based on

- [sprint7-topic1-saved-properties-handoff.md](sprint7-topic1-saved-properties-handoff.md)
- [../saved-properties/demo-script.md](../saved-properties/demo-script.md)
- [../saved-properties/demo-rehearsal.md](../saved-properties/demo-rehearsal.md)
- [../saved-properties/merge-record.md](../saved-properties/merge-record.md)
- [../saved-properties/env-var-verification.md](../saved-properties/env-var-verification.md)
- [../saved-properties/production-verification.md](../saved-properties/production-verification.md)
