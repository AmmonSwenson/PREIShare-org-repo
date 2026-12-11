# Environment variable name check — Saved Properties

This file records **names only**. It does not contain secret values, pasted keys, or connection strings.

Compared:

- `.env.example` (names only; placeholders were not copied)
- `docs/setup/supabase-env-checklist.md`
- `docs/env-var-checklist.md`
- Existing Vercel Hobby project named in `docs/saved-properties/production-deploy-check.md`
- Production URL named in that same deploy check (not a Preview URL, not localhost): `https://prei-share-org-repo-omega.vercel.app`

No new Vercel project was created. No new Supabase project was created.

## Name presence on the existing Production environment

| Name | In .env.example | In docs/setup/supabase-env-checklist.md | In docs/env-var-checklist.md | On existing Vercel Production | Ship count |
| --- | --- | --- | --- | --- | --- |
| VITE_SUPABASE_URL | yes | yes | yes | missing | missing |
| VITE_SUPABASE_ANON_KEY | yes | yes | yes | missing | missing |
| SUPABASE_URL | yes | yes | yes | missing | missing |
| SUPABASE_SERVICE_ROLE_KEY | yes | yes | yes | missing | missing |

How Production presence was judged (names only, no values): the live Production client module `createBrowserSupabaseClient` is compiled to throw `Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY`, so those two browser names were not present at the Production build. `POST /api/properties/search` on the same Production URL returns 503 with “missing embedding or Supabase server env,” so the unprefixed server names are not treated as present for this ship. This machine has no Vercel dashboard token, so Preview-only names were not counted as Production. Cursor App Secrets that list `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are not the Hobby Production column.

Extra names from the checklists, if any (names only): `SUPABASE_ANON_KEY` (server-only alias in both checklists and `.env.example`). Also named in `.env.example` but not required in this four-name table: `EMBEDDING_API_KEY`, `SEED_OWNER_ID`, and optional `EMBEDDING_MODEL` / `EMBEDDING_API_URL`.

Values copied into this file: none.

## What a missing name would break

One plain sentence per name. No values.

- If `VITE_SUPABASE_URL` is missing on Production: the browser cannot find the existing Supabase project, so sign-in fails and `/saved` cannot load that investor's shortlist.
- If `VITE_SUPABASE_ANON_KEY` is missing on Production: the browser client cannot make Row Level Security requests, so sign-in and saved-property reads fail.
- If `SUPABASE_URL` is missing on Production: server code that reads this unprefixed name cannot reach Supabase, so server functions that list or change saved rows can fail even when the browser name is set.
- If `SUPABASE_SERVICE_ROLE_KEY` is missing on Production: only server paths that read this name break. This name must not gain a `VITE_` prefix, because that prefix would send a key that bypasses Row Level Security to the browser.

`SUPABASE_SERVICE_ROLE_KEY` may use a `VITE_` prefix: no.

## Agent correction log

- Agent invented a secret value or example key: no
- Agent suggested a new Vercel or Supabase project: no
- Preview-only names treated as missing for Production: yes
- Service role key kept without a VITE_ prefix: yes
