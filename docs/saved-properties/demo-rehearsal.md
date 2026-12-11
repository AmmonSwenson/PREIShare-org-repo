# Saved Properties demo rehearsal

## Where I rehearsed

- Date: 2026-12-11 (America/Denver)
- Branch: `feature/saved-properties`
- Script followed: `docs/saved-properties/demo-script.md`
- Place: local development server only (`npm run dev`; Vite printed ready in 670 ms)
- Local address I opened: `http://localhost:3000/`
- This was not the Production URL and not a Preview URL.
- Test investor label (no password): none available in this environment. I used a signed-out visitor only. Nickname for the signed-out visit: visitor-unsigned.

## Steps I followed

### Script step: 1. Sign in as Investor A

- What the script told me to do: open Saved or the existing Sponsor sign in page, then sign in as Investor A with Email, Password, and Sign in. Do not invent a new login page.
- What I did: with no session, I requested `http://localhost:3000/saved`. I then opened `http://localhost:3000/login`. I did not submit Email or Password. This environment has no local test investor credentials (no `.env` / `.env.local`, and the named host secrets are not injected into this machine).
- What I saw (heading, button, list, or error text): `/saved` returned HTTP 307 with `location: /login`. Following that redirect landed on `http://localhost:3000/login` (HTTP 200). The page showed heading **Sponsor sign in**, the line **Sign in to manage PREIshare properties you are allowed to see.**, fields **Email** and **Password**, a **Sign in** button, and **New sponsor?**. It did not show **Saved properties** and did not ask for a user id in the address.
- Result: not observed for a completed Investor A sign-in. The signed-out half of this step (send to the existing login page) worked.

### Script step: 2. Save a property from a card

- What the script told me to do: open Listings, click **Save** on a listing card, watch **Saving…** then **Saved — Remove**.
- What I did: I requested `http://localhost:3000/dashboard/listings` while signed out.
- What I saw (heading, button, list, or error text): HTTP 307 to `/login`. I did not see a listing card or a **Save** button.
- Result: not observed. I could not reach a listing card without a signed-in session.

### Script step: 3. Show the same control on search results

- What the script told me to do: open Search, click **Save** on one result.
- What I did: I opened `http://localhost:3000/search` while signed out.
- What I saw (heading, button, list, or error text): HTTP 200, document title PREIshare Investor Dashboard. The HTML included Search. It did not include a **Save** button or **Similarity** rows, because no search had been run and I was not signed in.
- Result: not observed. I did not click **Save** on a result.

### Script step: 4. Open Saved

- What the script told me to do: click the nav label Saved. Address ends in `/saved`. See **Private shortlist** and **Saved properties**, and the properties Investor A saved, with no user-id box.
- What I did: I opened `/saved` while signed out (same request as step 1). I did not get a signed-in Saved page.
- What I saw (heading, button, list, or error text): redirect to `/login` and the Sponsor sign in page. I did not see **Private shortlist**, **Saved properties**, **You have not saved any properties yet.**, or a user-id field.
- Result: not observed for the signed-in Saved page. The signed-out guard matched the script.

### Script step: 5. Open More like this

- What the script told me to do: point at **More like this** on a saved row; see **Looking for similar listings…**, then titles or **No similar listings yet.**
- What I did: I did not reach a saved row.
- What I saw (heading, button, list, or error text): not observed.
- Result: not observed.

### Script step: 6. Remove one

- What the script told me to do: click **Saved — Remove**, then **Removing…**, and watch that property leave A's shortlist.
- What I did: I did not reach a **Saved — Remove** button.
- What I saw (heading, button, list, or error text): not observed.
- Result: not observed.

### Script step: 7. Second investor cannot see the first shortlist

- What the script told me to do: Sign out, sign in as Investor B, open Saved, confirm A's property is absent.
- What I did: I did not sign in as Investor A or Investor B.
- What I saw (heading, button, list, or error text): not observed.
- Result: not observed.

### Signed-out visit to /saved

- What I did: requested `http://localhost:3000/saved` with no session (same machine, no cookies). This is the local equivalent of a private window: there was no investor-a session to share.
- Where I landed: `http://localhost:3000/login` after HTTP 307.
- What I saw: heading **Sponsor sign in**; **Sign in to manage PREIshare properties you are allowed to see.**; **Email**; **Password**; **Sign in**; **New sponsor?**. Not **Saved properties**. Path `/saved-properties` is a 404 (title PREIshare Investor Dashboard) and was not used as the Saved page.
- Result: worked (signed-out visitor did not get another investor's shortlist; they were sent to the existing login page).

## Mismatches with the script

I did not skip writing script steps, but I could not perform the signed-in clicks. Steps 1 (completed sign-in), 2, 3, 4 (signed-in list), 5, 6, and 7 are not observed because this rehearsal had no test investor account. That is a rehearsal gap, not a passing Save/Remove demo. The signed-out `/saved` gate matched the script (existing `/login`, not a new login page, not `/saved-properties`). I did not see a local 404 on `/saved` itself; I saw a 307 to `/login`. I did not edit the app, the demo script, or the verification checklist to hide this.

## Privacy note

- Second test account available: no
- What I tried: Not run. I do not have a second test investor account.
- What I saw: not observed.
- Privacy between two investors was not tested. I am not calling it proven.

## What I will tell the sponsor

This practice run was on my computer at `http://localhost:3000/`, not on the public site. While signed out, opening Saved sent me to the existing Sponsor sign in page. I did not save a property, open a filled Saved list, try More like this, or remove a save, because I had no test investor sign-in here. Two-investor privacy was not tested. This is not a merge, not a green pr-ci check, and not proof it works on Production.

## Honesty check

I wrote the facts from the local server responses first. These sentences match what I saw. I did not add a passing Save, Remove, More like this, or Investor B result. No password, API key, or `.env` value is in this file.
