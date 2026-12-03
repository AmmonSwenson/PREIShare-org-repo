# Saved Properties feature brief

Status: topic 1 draft. This topic builds the shortlist. It does not merge.
Branch: feature/saved-properties

## Actor

The only actor is the signed-in investor: the person who is logged in and chooses to save a property.

- That person may read and change only their own shortlist.
- Another investor must not see or edit those saved rows.
- A visitor who is not signed in must not open the shortlist.
- Login screens say "sponsor" (`src/routes/login.tsx` uses “New sponsor?”). That word still means one signed-in account. The shortlist key is that account's user id (`auth.uid()`), not a shared company list.

Hiding a Save button in the browser is not enough. The database must refuse other people's rows.

## What the investor needs

- Save a property that already exists in the listings table named in the inspection log (`properties`).
- Remove a property from their own shortlist.
- Open a `/saved` page that requires sign-in.
- From a saved property, see More like this by reusing the existing `match_properties` similarity search. Do not add a new embedding column or a new match function.

## Do not recreate

Leave these alone. They already exist in this repo:

- The TanStack Start app (`src/routes/__root.tsx`, `package.json`). Do not scaffold a new app.
- The existing listings table `properties`. Do not rename it and do not create a second listings table. A second listings-shaped table `property_listings` is already in the repo; do not recreate or replace that either.
- pgvector and the existing `properties.embedding` column. Do not enable pgvector again and do not add a second embedding column.
- The existing `match_properties` function and search page. Reuse them.
- `.github/workflows/pr-ci.yml`. Do not add a second continuous integration workflow and do not edit that file in topic 1.
- The one Vercel Hobby project. `docs/vercel-hobby-setup.md` is not on disk. Hosting notes already live in `docs/onboarding/team-orientation-notes.md` and `docs/ci/stakeholder-handoff.md`. Do not create a new hosting project. Do not paste secrets, passwords, or `.env` lines into this brief.

## Topic split

- Topic 1 (this work): inspect the repo and build the shortlist on branch `feature/saved-properties`. Stop before the merge pull request.
- Topic 2: demo, open a pull request, wait for a green pr-ci check, human review, merge, then confirm the same Production URL.

## Inspection log

Each path is a file opened on disk. Missing usual names are marked not found; no path was invented.

| Area | Path I opened | What it already does (one sentence) | Decision |
| --- | --- | --- | --- |
| App shell or routes | `src/routes/__root.tsx` (also `package.json`, `src/routes/index.tsx`) | TanStack Start root route wraps the existing PREIshare Investor Dashboard pages. | Extend, do not replace |
| Supabase server or browser client | `src/lib/supabase/server.ts` and `src/lib/supabase/client.ts` (also on disk: `src/lib/supabase.server.ts` and `src/lib/supabase.client.ts`) | Nested pair is the search helper’s server client plus a browser-safe public client; the dotted filenames are an older pair still present. | Reuse |
| Listings table and row rules | `supabase/migrations/20250321000000_sponsors_properties_rls.sql` (also `docs/data-model-and-rls-matrix.md`; `supabase/migrations/20250321000001_property_listings.sql` and `docs/data-model/rls-policy-review.md`) | Table name: `properties`. RLS already limits listing rows by `owner_id = auth.uid()`. `property_listings` is a second existing table with its own own-row policies. | Do not recreate this table |
| Search or match_properties | `supabase/migrations/20250315000001_match_properties_function.sql` plus `src/routes/search.tsx` and `src/lib/property-search.ts` (`src/lib/search/vector-search.ts` not found; pgvector enable is `supabase/migrations/20250315000000_enable_pgvector_properties.sql`) | `match_properties` ranks existing `properties` rows by embedding similarity; the `/search` page and `property-search` helper already call that function. | Reuse for More like this |
| CI workflow | `.github/workflows/pr-ci.yml` | Runs install, typecheck, build, lint, and test on pull requests | Do not add a second workflow |
| Hosting notes | `docs/vercel-hobby-setup.md` — not found. Equivalents opened: `docs/onboarding/team-orientation-notes.md` and `docs/ci/stakeholder-handoff.md` | One Hobby project and a Production URL already exist; this brief copies no keys from those notes. | Same project; no secrets copied here |

## Planned pieces (requirements only — no code in this file)

- A later `saved_properties` table, keyed to the signed-in user id, with row rules so each investor sees only their own rows.
- Save and remove controls on existing property cards and search results.
- A `/saved` route that requires sign-in.
- More like this that calls the existing similarity helper.

## Out of scope for topic 1

- Merging to main.
- A new Vercel project.
- New secrets in git.
- Rewriting listings, embeddings, or `pr-ci.yml`.

## Check before commit

- I opened every path in the inspection log.
- No API keys, passwords, or environment-variable values are in this file.
- This commit adds this brief only.
