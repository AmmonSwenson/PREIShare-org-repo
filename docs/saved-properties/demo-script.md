# Saved Properties sponsor demo script

Audience: a sponsor who does not write code.
Branch: `feature/saved-properties`
This file is the talk track only. It is not the rehearsal notes and not a pull request.

## Who this is for

We will click through the private Saved list in the PREIshare app you already have. We will not tour code, and we will not claim the public site already has this.

## What not to claim

Say these limits out loud if the sponsor asks "is this a new site?"

- This is not a new website and not a new hosting project. It is the same PREIshare app.
- We did not add a second embedding column, and we did not add a new similarity function. More like this reuses the search this app already had.
- This script is not proof the change is merged, and it is not proof it is already on the public Production URL.
- We will not show passwords, keys, or `.env` values.
- Hiding the Save button is not what keeps the list private.
- We will not open a new login page. Sign-in uses the existing Sponsor sign in page. We will not type a user id into the address bar, and we will not use a path of `/saved-properties`.
- We will not create a second listings table, a second CI workflow, or a new database for Investor B.

## People in the demo

- Investor A: the test account that saves a property. Do not write the password here.
- Investor B: a different test account you already have. Used only to show B cannot see A's shortlist. Do not create a new database.

Save two properties if you can (one from a card, one from search), so Remove does not erase the only row before More like this. If you only have one, open More like this before you remove it, and say that order out loud.

## Click map

Every beat below must appear in this table. Paths must be files that already exist.

| Beat | What you click | Words on screen | File this click maps to | Why this shows the list is private |
| --- | --- | --- | --- | --- |
| Sign in as Investor A | Existing Sign in button on the Sponsor sign in page. If you open Saved while signed out, the app sends you there. | Heading Sponsor sign in. Line: Sign in to manage PREIshare properties you are allowed to see. Button: Sign in (Signing in… while it waits). | `src/routes/saved.tsx` | The shortlist is not a public page. A person who is not signed in does not get this list. |
| Save from a property card | Save on a listing card | Save, then Saving…, then Saved — Remove. Card still shows title, city, region, price, type, and status. | `src/components/listings/ListingCard.tsx` and `src/components/listings/SavePropertyButton.tsx` | The save belongs to this signed-in account, not a shared company list. |
| Same control on search | Save on one search result | Same labels: Save, Saving…, Saved — Remove. The result still shows title, snippet, and similarity. | `src/components/search/SearchResults.tsx` and `src/components/listings/SavePropertyButton.tsx` | Search listings are shared. Only the shortlist row is private. |
| Open Saved | Nav label Saved | Path is `/saved`, not `/saved-properties`. Page kicker Private shortlist. Title Saved properties. Empty sentence if needed: You have not saved any properties yet. | `src/components/layout/navConfig.ts` and `src/routes/saved.tsx` | The page loads this account's rows. Do not type a user id in the address. |
| More like this | Point at the More like this block on a saved row | Waiting: Looking for similar listings… Empty: No similar listings yet. Heading when results appear: More like this. | `src/components/saved/MoreLikeThis.tsx` | Suggestions are similar listings, not another investor's private saves. No new embedding column. |
| Remove one | Saved — Remove on a saved property (Removing… while it waits) | Saved — Remove, then the button returns to Save if you see it on a card later. That property leaves A's shortlist. | `src/components/listings/SavePropertyButton.tsx` | This account removes its own row. The listing stays for everyone else. |
| Investor B | Sign out (existing dashboard control), then Sign in as B, then Saved | B does not see A's property. Title is still Saved properties. If B has no saves: You have not saved any properties yet. | `src/routes/saved.tsx` | Same app, different account. The database keeps each shortlist private. Hiding a button is not the proof. |

## Talk track

Say these sentences. Do not paste code. Order: sign in, save from a card, save on search, open Saved, More like this, remove one, then Investor B. If you only saved one property, open More like this before you remove it, and say why.

### 1. Sign in as Investor A

Say: We are using the same PREIshare app. I will sign in as Investor A so the shortlist knows whose list this is.

Click: open Saved from the nav, or go to the existing Sponsor sign in page. Use the Email field, the Password field, and the Sign in button this app already has. Do not invent a new login page. Do not read the password out loud.

You should see: after sign-in, the app remembers this person. You should not see Saved properties until you are signed in. If you tried Saved while signed out, the app sent you to login instead of showing someone else's list.

Privacy, in sponsor words: a person who is not signed in does not get this shortlist. This is not a public page.

### 2. Save a property from a card

Say: Here is a listing card with the facts this app already showed: title, place, price, type, and status. I will add this one to Investor A's shortlist.

Click: the Listings item in the nav, then Save on one card. While it waits the button says Saving…. When it works, the same button says Saved — Remove.

You should see: the card is still the same listing. Only the button changed. If something fails, the line under the button says: We could not update your shortlist. Nothing was changed. Please try again.

Privacy, in sponsor words: this save is for Investor A only. It is not a shared company list.

### 3. Show the same control on search results

Say: Search is the shared catalog. Saving here does not hide the listing from other people. It only adds a private row to this investor's shortlist. I am saving a second property so we can still open More like this after we remove one.

Click: open Search, then Save on one result. Same button: Save, then Saving…, then Saved — Remove.

Privacy, in sponsor words: we did not make the listing private. We added it to this investor's shortlist.

### 4. Open Saved

Say: Now I will open this account's private list. The address ends in `/saved`. I will not type a user id into the bar.

Click: the nav label Saved.

You should see: the kicker Private shortlist and the title Saved properties. You should see the properties Investor A just saved. You should not see a box that asks for a user id. If the list were empty, the page would say You have not saved any properties yet and offer Search properties.

Privacy, in sponsor words: this page is this account's list.

### 5. Open More like this

Say: Under a saved property, More like this shows similar listings using the search this app already had. We did not add a second fingerprint column or a new match tool.

Click or point: the More like this block on a saved row. Leave at least one saved property on the page while you do this.

You should see: Looking for similar listings… while it waits. Then either the heading More like this and up to a few titles, or No similar listings yet. If it cannot load, the line is: Similar listings could not be loaded. Try again later. Do not invent results.

Privacy, in sponsor words: these suggestions are not another investor's saved list. They come from the shared catalog.

### 6. Remove one

Say: I am taking one property off Investor A's list. I am not deleting the listing for everyone else.

Click: Saved — Remove. While it waits the button says Removing….

You should see: that property leave A's shortlist. The other saved row can stay so the page is not empty. The listing itself remains in search and on cards.

Privacy, in sponsor words: only this account's row changes.

### 7. Second investor cannot see the first shortlist

Say: Same app, different signed-in person. Investor B must not see what A saved.

Click: Sign out on the dashboard this app already has. Do not invent a new logout page. Sign in as Investor B with the same Sponsor sign in page. Open Saved again.

You should see: Investor A's property is absent. B may have their own saves. Those are not A's. If B has none, the page says You have not saved any properties yet.

Privacy, in sponsor words: this is the proof. Hiding a button would not be enough. Each shortlist belongs to the signed-in account.

## Read-aloud check

- I can say this without opening a code file.
- Every beat maps to a path in the click map.
- No password, key, or `.env` value is in this file.
- I did not claim a new website, a new hosting project, a second embedding column, or a finished Production deploy.
