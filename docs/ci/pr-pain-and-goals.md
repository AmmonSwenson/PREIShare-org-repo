# PREIshare PR pain points and Sprint 6 CI goals

## Client need (in my own words)

PREIshare is a TypeScript + TanStack Start + React dashboard (with Supabase for data). When a teammate opens a GitHub pull request today, GitHub does not run our install, typecheck, or build for them. People have to remember those steps on their laptops, so broken dashboard code can land on `main` before anyone notices. Sprint 6 should make one shared cloud check run on every PR. Humans still read the diff, judge risk, and choose whether to merge.

## Current PR pain points

- There is no `.github/workflows/` folder in this repo, so opening or updating a PR does not start any GitHub Actions job.
- `npm install` only happens if the author remembers to run it locally. A clean machine (or a reviewer) is not guaranteed to have `node_modules`.
- `npm run typecheck` (`tsc --noEmit`) and `npm run build` (TanStack Start / Vite) are easy to skip when someone is in a hurry. Nothing on the PR fails if they skip them.
- `package.json` has no `lint` script and no `test` script. Even a motivated teammate has no single agreed command for those checks, and CI cannot “just run lint/test” until those scripts exist and are named here.
- Reviewers spend time asking “did you typecheck?” or rebuilding locally instead of talking about listing UX, RLS, or search ranking.
- There is no written split between “the machine already proved install/typecheck/build” and “a human still has to approve and merge.” Without that line, later AI review prompts might look like they can replace the reviewer.

## Automated CI goals (machines should do these on every PR)

- Install npm dependencies in a clean cloud environment (`npm install` from the repo root).
- Run TypeScript typecheck (`npm run typecheck`).
- Build the TanStack Start / React dashboard (`npm run build`).
- Run lint **once a `lint` script exists in `package.json`** — do not invent a linter in this brief.
- Run tests **once a `test` script exists in `package.json`** — today there is none; do not fake a suite here.
- Fail the PR check in a way GitHub shows on the pull request if any required step fails, so nobody has to ping a teammate to “try it locally.”

## Human review stays in charge

- A person still **approves** or **requests changes** on the pull request. Green checks are not a merge button.
- A person still judges product and UX risk (dashboard nav, search results, listing copy) and security-sensitive work (auth cookies, RLS, service-role usage).
- A person still **decides to merge**. CI passing means “the known scripts succeeded,” not “this change is the right product decision.”
- Any AI review comments are a second pair of eyes. They do not approve the PR, do not merge, and do not override a human “request changes.”
- Secrets, Vercel production settings, and who can deploy stay with humans and host dashboards. This sprint’s PR automation must not ship or print those values.

## Out of scope for this sprint (do not solve in the goals brief)

- Full production deploy from the PR workflow (Vercel Hobby already deploys fork `main`; that is not a PR check).
- Replacing human reviewers with fully automated merge, including any “AI auto-merge.”
- Deep performance or load testing (no such script exists in `package.json`).
- Inventing new dashboard features, new npm scripts, or a GitHub Actions YAML file in this document.
- Storing or documenting secret **values** (API keys, tokens). Later CI may need **names** only, such as `SUPABASE_URL`, and that work is not this file.

## Success signals

- Opening or pushing a new commit to a pull request starts **one** visible GitHub check named for this quality workflow (you can see it on the PR without SSH’ing into anyone’s laptop).
- The required steps that already exist run in a sensible order: install → typecheck → build, then lint and test **if/when those scripts are added**.
- A failing typecheck or build shows as a red check on the PR with a log a teammate can open.
- A short AI-assisted review prompt pack exists for humans to paste or attach; using it is optional and never counted as approval.
- A later handoff doc can point back to this file to explain “machines prove install/typecheck/build; humans still merge.”
- This file stays the source of truth: later YAML and review prompts must match these goals, not invent deploy-from-PR or auto-merge.
