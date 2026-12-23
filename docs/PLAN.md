# Plan: 19 Jan to 15 Feb 2027

Provisional, for Last Statement. Core finished by the end of week 2. Last 4 days are for the README, video and submission only.

## Before 19 Jan (no project code)
- [ ] CoinStats support confirms the update to my hackathon account
- [ ] After that: API key created with my hackathon account; `npm run check` passes; MCP sign-in done
- [ ] Free Standard month: start date confirmed in the hackathon channel
- [ ] 5 wallets with known exchange history and 1-2 control wallets with none, all with the owners' permission
- [ ] Expected answers recorded before any run
- [ ] Throwaway trace test, outside this folder. **Go: right exchange for at least 4 of 5, and zero exchanges reported for the controls.** False matches reported separately. Otherwise change the idea.

**Main risk to test:** exchanges usually give each customer their own deposit address, which public label lists may not cover. Money sent *to* an exchange may only be recognisable one step later, when that address forwards it to a labelled exchange wallet. Withdrawals *from* an exchange usually come straight from a labelled wallet.

## Week 1: 19 to 25 Jan. Trace
- [ ] Create the public repo, first commit
- [ ] Wallet client: sync, wait for status, read all pages; handle 409, 429 and missing addresses
- [ ] Load and version the exchange label list
- [ ] Match direct transfers to and from labelled exchange addresses
- [ ] Follow unlabelled recipients one step, with a credit limit
- [ ] Tests for every tracing rule, including false matches

**Done when:** one command takes an address and lists possible exchange accounts with their source transactions.

## Week 2: 26 Jan to 1 Feb. Claim pack (core complete)
- [ ] Group matches by exchange: dates, assets, amounts, transaction links
- [ ] State the strength of the evidence and why; always "possible account"
- [ ] Generate one claim pack per exchange as a printable document
- [ ] Letter from a fixed template, so the tool works without AI
- [ ] Run end to end on the test wallets

**Done when:** address in, usable claim packs out, every figure linked to a transaction.

## Week 3: 2 to 8 Feb. Make it usable
- [ ] Simple interface for a non-technical executor
- [ ] AI drafts and explains using only figures the code produced; a check rejects any other number
- [ ] More chains, only if labels for them prove reliable
- [ ] Clear messages for no match, slow sync and low credits
- [ ] Ask someone outside the project to try it

## Week 4: 9 to 11 Feb. Fix and freeze
- [ ] Fix what the trial showed; no new features
- [ ] Code cleanup, secret scan, setup tested from a fresh clone
- [ ] **Feature freeze at the end of 11 Feb**

## Last 4 days: 12 to 15 Feb. Submit
- [ ] 12 Feb: README with setup steps, limits, and the "Built with CoinStats API" badge
- [ ] 13 Feb: record the demo video (3 minutes or less), using a wallet with permission to show it
- [ ] 14 Feb: final fresh-clone test with the key from my hackathon account, then submit
- [ ] 15 Feb: spare day. Closes 23:59 UTC (16 Feb 05:29 IST)

## If time runs short
Drop in this order: extra chains, AI drafting, interface polish. Never drop source links, the "possible account" wording or tests.
