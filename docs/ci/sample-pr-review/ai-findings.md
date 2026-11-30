# Sample pull request AI findings

This file records one chat-assistant review of the PREIshare sample pull request. It is advisor notes only. It is not a GitHub approval. It does not merge the pull request.

## Run record

- Date: 2026-11-30
- Human who ran the chat: Ammon
- Tool used: chat assistant, in a new chat. A coding agent did not edit the repository for this review.
- Sequence followed: docs/ci/ai-review-orchestration.md
- System instruction source: docs/ci/ai-pr-review-prompts.md
- Sample pull request: https://github.com/AmmonSwenson/PREIShare-org-repo/pull/1
- CI before review: green
- CI note: On pull request 1, the existing pr-ci workflow **PR CI** job **Quality checks** showed success (passed) at https://github.com/AmmonSwenson/PREIShare-org-repo/actions/runs/46525331082. Green means those commands passed. It is not permission to merge, and it does not mean the privacy mistake is acceptable.
- Change text pasted: docs/ci/samples/planted-privacy-snippet.ts (the sample diff) and docs/ci/samples/sample-pr-body.md
- Not pasted: secrets, .env files, real member data, the human checklist, and the rest of the repository
- Reply handling: the assistant reply below was pasted unchanged

## Assistant reply

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

This review is of the sample change only. I cannot approve or merge the pull request. A human must still use docs/ci/human-judgment-checklist.md. I am commenting on docs/ci/samples/planted-privacy-snippet.ts.

### Findings

- severity: high
- evidence: docs/ci/samples/planted-privacy-snippet.ts — type `PublicSharePreview` includes `memberEmail` and `memberPhone`; `buildPublicSharePreview` copies `member.email` and `member.phone` onto that public preview (`memberEmail: member.email`, `memberPhone: member.phone`). The sample object uses `email: "example@example.com"` and `phone: "+1-555-010-0199"`.
- category: privacy
- question_for_human: If this helper were used for a view meant for people who are not that member, would those two fields put a member's contact details in front of the wrong audience?

### Not found

- category: sign-in
- result: not-found
- note: I read planted-privacy-snippet.ts and sample-pr-body.md and did not see login, logout, session, or route-protection changes.

- category: money
- result: not-found
- note: I read the same two files and did not see prices, balances, payments, or refunds.

- category: product intent
- result: not-found
- note: The pull request body describes three teaching files under docs/ci/samples and says the snippet is not part of the TanStack app; I did not see a new product audience or job beyond that sample helper.

- category: other
- result: not-found
- note: I looked at the same two files for extra issues besides the public-preview contact fields and did not invent a second problem.

## Shape check

Compare the pasted reply to the required output shape in docs/ci/ai-pr-review-prompts.md. Do not rewrite the reply in this section. Copy each required heading and mark what you see.

- Required heading: Review limits — present
- Required heading: Findings — present
- Required heading: Not found — present
- The reply says the assistant cannot approve or merge, and it does not tell a human to click Approve or Merge: yes
- The reply names planted-privacy-snippet.ts or quotes lines from that sample: yes
- I did not add a finding the assistant did not write: yes
- I did not edit the planted snippet, and I did not merge the pull request: yes
- Note for the next step, optional and not a new finding: Critique whether the high privacy finding is enough for a human, and whether not-found on product intent missed that a public preview of contact details is still a PREIshare risk even as a teaching fixture.
