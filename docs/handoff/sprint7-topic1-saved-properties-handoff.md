# Saved Properties handoff (Sprint 7, topic 1)

Who this is for: the sponsor (plain language) and topic 2 (the person who will open the pull request).

## Sponsor story

A signed-in investor can keep a private shortlist of properties they chose to save. Other investors must not see or change that list. A visitor who is not signed in must not open it. Hiding a button in the browser is not the protection.

## What is on the branch (not on Production yet)

- Feature branch name: `feature/saved-properties`
- This note does not mean the public site already has Save, `/saved`, or More Like This. Production still serves `main`. A healthy current site is the old app, not proof the shortlist is live.
- More Like This reuses the existing similarity helper (`match_properties` through `src/lib/property-search.ts`). No second embedding column was added.
- The `properties` table, pgvector, and `match_properties` were not recreated.

## Privacy decision

Row Level Security on `saved_properties` limits each investor to their own rows (the signed-in user id).

Everyday sentence: the database itself refuses another investor's saves. Hiding the Save button in the browser is not enough, because a hidden button can still be called.

## Files this topic added or changed

Only paths that exist on this branch:

- `docs/saved-properties/feature-brief.md`
- `supabase/migrations/20260415000000_saved_properties.sql`
- `docs/saved-properties/data-model.md`
- `src/types/saved-property.ts`
- `src/types/index.ts`
- `src/server/saved-properties.ts`
- `src/components/listings/SavePropertyButton.tsx`
- `src/components/listings/ListingCard.tsx`
- `src/components/search/SearchResults.tsx`
- `src/components/saved/MoreLikeThis.tsx`
- `src/routes/saved.tsx`
- `src/components/layout/navConfig.ts`
- `src/server/saved-properties.test.ts`
- `docs/saved-properties/verification-checklist.md`
- `docs/saved-properties/production-readiness.md`

`.github/workflows/pr-ci.yml` already existed and was left unchanged. Do not add a second workflow.

## What topic 2 must do (in this order)

1. Open a pull request from `feature/saved-properties`. Do not merge from this note.
2. Wait until the existing pr-ci check in `.github/workflows/pr-ci.yml` is green. Do not add a second workflow and do not edit that file.
3. Human review using `docs/ci/human-judgment-checklist.md`, `docs/ci/ai-pr-review-prompts.md`, and `docs/ci/branch-protection-checklist.md`.
4. Merge only after the green check and the human review.
5. On the same Production URL (the one Vercel Hobby project from Sprint 1: `https://prei-share-org-repo-omega.vercel.app`; see `docs/saved-properties/production-readiness.md`; `docs/vercel-hobby-setup.md` is not on disk), check Save, Remove, `/saved`, and More Like This. Do not create a new hosting project.

## Open risks a sponsor can read

- Until topic 2 merges, the public website will not show this feature. Opening today's site and seeing the old dashboard is normal, not a failed launch.
- Two investors must never see each other's saves. The database rule is what enforces that, not a hidden button.
- The new shortlist table is written in the repo but has not been applied on the live database yet. If the website updates before that change is applied, Save can fail. Topic 2 confirms the apply with whoever manages Supabase. The key stays in the host dashboard, not in git.

## Notes this handoff is based on

- `docs/saved-properties/feature-brief.md`
- `docs/saved-properties/data-model.md`
- `docs/saved-properties/verification-checklist.md`
- `docs/saved-properties/production-readiness.md`

## What we did not do

No new app, no new `properties` table, no second embedding column, no second CI workflow, no new Vercel project, no secrets in this file. Topic 1 did not open a pull request, merge, or deploy.
