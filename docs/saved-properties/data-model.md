# Saved properties data model

## Migration file

- Path: `supabase/migrations/20260415000000_saved_properties.sql`
- Creates: `public.saved_properties`, unique `(user_id, property_id)`, index on `user_id`, RLS, four policies
- Does not create: `properties`, `property_listings`, pgvector, an embedding column, or `match_properties`

## Columns (later steps must keep these names)

| Column | Type | Rule |
| --- | --- | --- |
| id | uuid | primary key, default `gen_random_uuid()` |
| user_id | uuid | not null, references `auth.users(id)` on delete cascade, compared to `auth.uid()` |
| property_id | uuid | not null, references the existing listings table `public.properties` on delete cascade |
| created_at | timestamptz | not null, default `now()` |

## Foreign key target

- Listings table used: `public.properties`
- Why this name: The feature brief records that semantic search and listing cards already use `properties`, created in `supabase/migrations/20250321000000_sponsors_properties_rls.sql`. `property_listings` also exists; this shortlist does not point at it and does not recreate it.
- This migration does not CREATE that table: yes

## Policies (plain language)

| Policy | Action | Who | Rule |
| --- | --- | --- | --- |
| saved_properties_select_own | SELECT | authenticated | USING `user_id = auth.uid()`. Investor A cannot see Investor B's notes. |
| saved_properties_insert_own | INSERT | authenticated | WITH CHECK `user_id = auth.uid()`. A signed-in person cannot insert a note that claims to belong to someone else. |
| saved_properties_update_own | UPDATE | authenticated | USING and WITH CHECK `user_id = auth.uid()`. They cannot edit someone else's note, and they cannot reassign their own note to another user. |
| saved_properties_delete_own | DELETE | authenticated | USING `user_id = auth.uid()`. They can remove only their own notes. |
| (none) | any | anon | no policy; privileges revoked |

## Second-pass review (read the SQL before apply)

- Reviewed SQL before apply: yes
- Reviewer: Ammon
- Date: 2026-12-03
- Problems sent back to the agent: none
- Checks: the file only creates `saved_properties`; every policy mentions `auth.uid()`; INSERT and UPDATE have `WITH CHECK`; there is no `USING (true)`; there is no `CREATE TABLE` for listings; no vector extension, embedding column, or `match_properties`; no secrets.

## Apply status

- Existing Supabase project label only (no URL with a key, no password): existing PREIshare listings project from earlier sprints
- Applied / Not applied yet: Not applied yet
- New Supabase project created: no

## Risks

- A hidden Save button is not isolation. These policies are.
- The service role bypasses RLS. That key is not in this repo.
