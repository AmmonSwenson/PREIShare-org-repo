# Saved Properties verification checklist

## How to run the checks that already exist

- From the project folder, run the typecheck script named in `package.json`: `npm run typecheck`.
- Then run the test script named in `package.json`: `npm test` (`vitest run`).
- Those scripts are already what `.github/workflows/pr-ci.yml` runs (lint, typecheck, test, build).
- Do not add a second GitHub Actions workflow. Do not add a file under `.github/workflows`. Do not edit `pr-ci.yml` for this feature.
- Automated ownership cases live in `src/server/saved-properties.test.ts` and call `savedRowBelongsToUser` from `src/server/saved-properties.ts`.

## Two-investor thought experiment (Row Level Security)

- Investor A saves a property. The row's `user_id` is A's id, the same id `auth.uid()` would return for A.
- Investor B signs in. B's shortlist query must not return A's row.
- If B tries to remove A's row, the database must refuse because the row does not belong to B (`user_id = auth.uid()` on SELECT, UPDATE, and DELETE; INSERT `WITH CHECK` the same).
- Hiding Save or Remove in the browser is not the protection. Row Level Security is the lock. `savedRowBelongsToUser` must agree with that rule; it does not replace it.

## /saved sign-in gate

- While signed out, open `/saved` (`src/routes/saved.tsx`).
- Expect the app's existing signed-out behavior: `beforeLoad` uses `getSession` and redirects to `/login`, the same login path as the dashboard.
- A signed-out visitor must not see another investor's shortlist. The list function must not run for that visitor.
- Do not build a new auth system for this check.

## Save and remove

- On a listing card (`src/components/listings/ListingCard.tsx`), Save adds the property for the signed-in investor only. The control then offers Remove. Remove drops that investor's row only.
- The same shared control, `src/components/listings/SavePropertyButton.tsx`, appears on search results (`src/components/search/SearchResults.tsx`). Do not build a second button.
- The button sends a property id only. The owner comes from the server session inside `saveProperty` and `removeSavedProperty`.

## More Like This

- More Like This (`src/components/saved/MoreLikeThis.tsx`) reuses the existing similarity helper `searchPropertiesByText` in `src/lib/property-search.ts`, which already calls `match_properties`.
- It does not add a second embedding column, a new pgvector migration, or a recreated `properties` table.
- Similar listings come from the shared property catalog, not from other investors' `saved_properties` rows.

## Secrets

- No service role key, anon key, password, or live project URL belongs in the test or in this checklist.
