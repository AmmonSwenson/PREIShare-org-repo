# PREIshare review overlay brief

This note is the shared agreement on top of the live quality gate. It does not rebuild CI. It names the words later steps must reuse.

## Words we will use

- **Pull request:** A pull request is a proposal to change the shared PREIshare project on GitHub; the change is not part of the main copy until a person accepts it.
- **CI check:** A CI check is the automatic run of install, typecheck, build, lint, and test; a green check means those commands passed, and that is evidence, not permission to merge.
- **Merge:** A merge is when a person accepts the pull request so the change becomes part of the default branch, the main shared copy, often named `main`.
- **Review comment:** A review comment is a note left on the pull request; it is not an approval and it is not a merge.

## What topic 1 already finished

Topic 1 CI is done and working. Do not set it up again.

- Existing workflow (do not create another): `.github/workflows/pr-ci.yml` already runs the recipe on pull requests to `main`.
- What that check already runs: install (`npm ci`), lint (`npm run lint`), typecheck (`npm run typecheck`), test (`npm run test`), and build (`npm run build`).
- Branch-protection notes already written: `docs/ci/branch-protection-checklist.md` (this topic will later record which rules the plan actually saved; do not fill that in here).
- Prompt pack already drafted (refine this file later; do not invent a new name): `docs/ci/ai-pr-review-prompts.md`
- Verification log already written: `docs/ci/e2e-verification-log.md`
- Stakeholder handoff already written: `docs/ci/stakeholder-handoff.md`
- Hosting: keep the existing Production URL. Do not create a new hosting project.

A green CI check only means those commands passed. It does not mean a PREIshare change is safe to accept.

## What this topic adds

Name only these. Later steps will write them. This brief only names them.

1. Who may approve a pull request, and who may merge it
2. A constrained system instruction with a required output shape, edited later inside `docs/ci/ai-pr-review-prompts.md`
3. A human-judgment checklist
4. A practice review on a sample pull request
5. An honest record of which branch-protection rules the GitHub plan actually saved

## What this topic will not rebuild

- No second workflow file (do not add another file under `.github/workflows/`)
- No second CI design and no second dashboard inventory
- No second prompt-pack filename (keep `docs/ci/ai-pr-review-prompts.md`)
- No new hosting project
- No claim that a green CI check is permission to merge

## Risks a green check cannot decide

- **Sign-in:** Sign-in means who is allowed to be logged in, and whether a change breaks that; a passing test cannot decide session cookies, route protection, or who should see the dashboard.
- **Money:** Money means charges, payments, or money records; a passing build cannot decide whether a change would bill someone wrongly or show the wrong numbers as if they were live cash.
- **Privacy:** Privacy means member information, such as an email, staying with only the people who should see it; a green check cannot decide whether a change leaks an email or listing owner data.
- **Product intent:** Product intent means whether the change still matches what PREIshare is for; a change can pass every test and still be the wrong product decision.

## Who is allowed to decide

- The AI may suggest findings in a review comment.
- The AI may not approve a pull request.
- The AI may not merge a pull request.
- A person approves. A person merges.

## How we will direct the agent

We plan what the file must contain, then draft only `docs/ci/ai-review-overlay-brief.md`, then critique that one file. This step keeps only that brief in source control. Later steps will add roles, the system instruction inside the existing prompt pack, the human-judgment checklist, a practice review, and an honest branch-protection record—without touching the working workflow.
