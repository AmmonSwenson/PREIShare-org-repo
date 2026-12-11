# Human review record: Saved Properties

This file is the human gate for the open Saved Properties pull request. It does not merge the pull request. It does not replace `docs/ci/human-judgment-checklist.md`, `docs/ci/pr-approval-roles.md`, or `docs/ci/ai-pr-review-prompts.md`. Those files were read and not edited. Sprint 6 sample reviews were not edited.

## Pull request

- Title or link: Add Saved Properties shortlist — https://github.com/AmmonSwenson/PREIShare-org-repo/pull/2
- Branch: feature/saved-properties
- Date: 2026-12-11 (America/Denver)
- pr-ci result copied from `docs/saved-properties/pr-ci-run-log.md`: green (overall pr-ci result: passed)
- pr-ci run link or run id: https://github.com/AmmonSwenson/PREIShare-org-repo/actions/runs/48852781781 (feature SHA `0015cbe`); newest after the log push: https://github.com/AmmonSwenson/PREIShare-org-repo/actions/runs/48853036250
- Green check is permission to merge: no
- Merged in this step: no

## Roles (from docs/ci/pr-approval-roles.md)

- Author: Ammon Swenson
- Human reviewer: thortek (instructor)
- Maintainer: thortek (instructor)
- AI assistant: advisor only. Cannot approve. Cannot merge. Cannot declare PREIshare safe.
- Reviewer and maintainer are the same person: yes (`thortek` reviews as a human and merges as a human)
- Privacy is touched, so the author is not the only human on the privacy outcome: privacy is **needs-info** until `thortek` records a look. Ammon is the author and must not be the only human who marks privacy pass.

## AI suggested — not a decision

Advisor output for pull request https://github.com/AmmonSwenson/PREIShare-org-repo/pull/2 on branch `feature/saved-properties`. Categories checked: sign-in, money, privacy, product intent. Paths read from Files changed, including `src/routes/saved.tsx`, `src/server/saved-properties.ts`, `supabase/migrations/20260415000000_saved_properties.sql`, `src/components/listings/SavePropertyButton.tsx`, `.github/workflows/` (no new workflow file in the pull request), `docs/saved-properties/demo-rehearsal.md`, and `docs/saved-properties/data-model.md`. Do not approve. Do not merge. Do not say LGTM. Do not declare PREIshare safe.

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

### Findings

- severity: medium
- evidence: `docs/saved-properties/demo-rehearsal.md` — “Privacy between two investors was not tested. I am not calling it proven.” Signed-in Save, Remove, More like this, and Investor B were not observed.
- category: privacy
- question_for_human: Has a second named human confirmed that Investor B cannot see Investor A's shortlist on a signed-in session, or must privacy stay needs-info?

- severity: medium
- evidence: `docs/saved-properties/data-model.md` — Apply status: Not applied yet. The migration file is `supabase/migrations/20260415000000_saved_properties.sql` only.
- category: other
- question_for_human: Has whoever manages Supabase applied `saved_properties` on the live database before anyone expects Save to work after a later merge?

### Not found

- category: sign-in
- result: not-found
- note: Looked at `src/routes/saved.tsx`; unsigned visitors are redirected to the existing `/login` page. Did not see a new login system or a user-id field in the address.

- category: money
- result: not-found
- note: Looked at the pull request file list and `src/components/listings/ListingCard.tsx`; this change does not add payments, balances, refunds, or billing.

- category: product intent
- result: not-found
- note: Looked for a recreated `properties` table, a second file under `.github/workflows/`, and a new hosting project; the pull request does not add those.

## Human disposition of AI notes

The human, not the assistant, writes this section.

- Finding 1 (two-investor rehearsal not run): accepted — human reason: the rehearsal file is the evidence. Privacy stays needs-info until `thortek` looks. A green pr-ci check does not prove isolation.
- Finding 2 (migration not applied yet): accepted — human reason: the data-model note says not applied. That is a later apply/confirm risk, not a second table in this pull request. It does not make product intent fail.
- If there were no findings: I still walked the checklist myself. Reason: not applicable; there were two findings, and I still walked all four sections.

Do not copy EXAMPLE_ONLY lines from the prompt pack as findings about this pull request.

## Human outcomes

Marked by: Ammon Swenson (author), walking `docs/ci/human-judgment-checklist.md` against the Files changed tab. `thortek` has not recorded a review yet. Exactly one outcome per section: pass, fail, or needs-info.

### Sign-in

- Outcome: pass
- What I opened: `src/routes/saved.tsx` (beforeLoad `getSession`, redirect to `/login`), `src/server/saved-properties.ts` (session required for list/save/remove)
- Whose data a signed-in investor should see: only their own shortlist

### Money

- Outcome: pass
- What I opened: pull request file list, `src/components/listings/ListingCard.tsx`, `supabase/migrations/20260415000000_saved_properties.sql`
- Money words found: none as a billing or payment change. Listing cards still show an existing catalog price; this pull request does not charge anyone or move cash.

### Privacy

- Outcome: needs-info
- Human statement: another investor must not see this shortlist
- What I opened: `supabase/migrations/20260415000000_saved_properties.sql` (policies use `user_id = auth.uid()`), `src/routes/saved.tsx`, `src/components/listings/SavePropertyButton.tsx`, `src/server/saved-properties.ts`, `docs/saved-properties/demo-rehearsal.md`
- Who may see a row: the signed-in investor who owns it, not a different investor
- Second human who checked this, if outcome is pass: not applicable — outcome is needs-info. `thortek` has not recorded a look. Ammon is the author and must not mark privacy pass alone.
- AI "looks fine" used as evidence: no

### Product intent

- Outcome: pass
- This change is still the private Saved Properties shortlist, not a new product: yes. Compared with `docs/saved-properties/feature-brief.md`: a signed-in investor keeps a private shortlist; More like this reuses existing similarity search; the pull request does not scaffold a new app.

## Scope (human)

- Recreated the properties table: no
- Added a second CI workflow: no (only existing `.github/workflows/pr-ci.yml`; not in the Files changed list as a new workflow)
- Created a new hosting project: no
- Replaced an existing route or wrote a second pr-ci workflow: no. Added `/saved` and a Saved nav item. Did not replace the app shell or edit `pr-ci.yml`.

## Gate result

- Any section fail or needs-info: yes (privacy is needs-info)
- Ready for the later merge step: no — pr-ci is green, but privacy is needs-info until `thortek` records a second-human check. A green check is not approval.
- Merge clicked in this step: no
