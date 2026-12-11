# Saved Properties pr-ci run log

## What this log proves
This file records the existing PR CI run for the Saved Properties pull request.
It is not a merge record. It is not a Production deploy check.
No second workflow was added. The only workflow that counts is `.github/workflows/pr-ci.yml`.

## Pull request
- Branch: feature/saved-properties
- Base branch: main
- Pull request URL: https://github.com/AmmonSwenson/PREIShare-org-repo/pull/2
- Pull request title: Add Saved Properties shortlist
- Body source: docs/saved-properties/pr-description.md (pasted into the pull request; not rewritten here)

## Commit the green run tested
- Commit SHA tested by the green quality run: 0015cbe6942dd80453cc48c3609e0a839785db13
- Short SHA (first 7 characters): 0015cbe
- Commit message: Name the pr-ci job quality in the Saved Properties proposal
- This SHA is the snapshot PR CI actually ran, not only the branch name.

## Workflow
- Workflow file: .github/workflows/pr-ci.yml
- Workflow name on GitHub: PR CI
- Job name: quality
- Trigger that started the recorded run: opened
- Run URL (the Checks / Actions link for this run): https://github.com/AmmonSwenson/PREIShare-org-repo/actions/runs/48852781781
- Date and time you observed the result (include timezone): 2026-12-11 11:56 AM America/Denver

## Step results on that run
Record what the quality job showed. Use passed or failed. Overall must be passed before this log is done.

| Step | Result | Notes |
| --- | --- | --- |
| install | passed | YAML step Install dependencies (`npm ci`) |
| typecheck | passed | YAML step Typecheck (`npm run typecheck`) |
| build | passed | YAML step Build (`npm run build`) |
| lint | passed | YAML step Lint (`npm run lint`) |
| test | passed | YAML step Test (`npm run test`) |

- Overall pr-ci result: passed
- First run passed with no earlier failure: yes

## If an earlier run failed
No earlier failure.

## Log commit after the green feature run
Pushing this file starts another pr-ci run. Do not pretend this log commit is the feature SHA above.

- Log commit SHA: recorded in the follow-up commit on this path after this snapshot exists
- Newest quality run after the log push: recorded after that run finishes
- Newest quality result: pending the log push

## What this step did not do
- Did not add a second workflow file.
- Did not edit branch protection.
- Did not merge the pull request.
- Did not treat a Vercel Preview URL, localhost, or a 404 as the pr-ci result.
- Did not paste secrets, .env values, or service-role keys.
