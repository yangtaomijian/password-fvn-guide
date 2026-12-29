---
title: "Vault Input and Password Checks"
description: "Vault input rules, day restrictions, failure results, and Route exceptions in Password b0.85"
toc: true
---

The same word can get different responses from the Vault on different days in *Password* b0.85. If you saw a warning and still reached a Bad Ending, check whose Route you’re on.

These rules apply to ordinary Vault visits, with separate rules for the final Path P password and the D1 coffee-cup name. For clues, see [Tiered Password Hints](../guide/password-hints.md).

::: {.pw-reading-summary}
**Three rules to start with**

- Ordinary Vault inputs ignore capitalization and surrounding spaces; internal spaces, punctuation, and spelling still matter.
- Check the story day and, on D4 or D6, make sure the word matches your partner’s Route.
- Giving up on D10 on Sal’s Route or D17 on Tyson’s still counts as a failed check even though you avoid the disaster.
:::

## How input is recognized

Here’s how the game reads an ordinary Vault entry.

- Capitalization makes no difference.
- The game trims spaces at either end.
- It keeps spaces and punctuation inside the entry, so you need to match the spelling exactly.

The Vault reads `example`, `EXAMPLE` and `Example` as the same word. Change a space or punctuation mark inside the word and it counts as a different answer.

## Day checks and failure results

Even a correctly spelled word has to match the day. Compare the response you got with the table below.

::: {.password-result-table .table-responsive .table-scroll-compact}

| Input | Result in game |
|---|---|
| Correct password for the current day | Shows the matching warning or vision, then returns to the story |
| Valid password for another day | Shows either a wrong-day hint or the ordinary error response, depending on the day |
| Empty input | Shows that day's empty-input response |
| Unrecognized input | Shows that day's wrong-password response |

:::

On D4, D6, D7, D10 and D17, you can retry a wrong or blank entry until you choose `Give up`. On D6, another character’s valid password triggers their warning and ends the visit. To enter your partner’s word instead, return to a point before the prompt. Your partner, later choices and who survives can all affect your Path. See [Lettered Path System](../guide/path-system.md) for details.

## Main input stages

The first of the four main checks falls on D4 or D6 depending on your Route.

::: {.password-check-stages-table .table-responsive .table-scroll-compact}

| Type | Day | What the player needs to know |
|---|---:|---|
| Hidden Easter input | D1 | Optional. Entering this hidden password resets ending records and closes the game |
| No accepted answer | D2 | Input is available, but nothing is correct on this day |
| Optional Easter input | D3 | A successful entry raises affection for all six characters |
| Main check, group 1 | D4 | Every Route visits the Vault. Only Roswell’s Route requires the D4 answer. After solving it, choose `Save Roswell.` |
| Main check, group 1 | D6 | On the other five Routes, choose `Visit the Vault.` in the morning and enter your partner’s word |
| Main check, group 2 | D7 | b0.85 accepts only the current answer |
| Main check, group 3 | D10 | Pass to reach A/B. If you give up, Sal’s Route still leads to A/B and the other five lead to C/D |
| Unusable legacy content | D11 | The story still mentions the word, but there is no normally playable password entry |
| Main check, group 4 | D17 | Only on A/B. Giving up leads to disaster on D19 on every Route except Tyson’s |
| Separate final input | Final Path P sequence | The clue appears immediately beforehand, and wrong answers automatically retry |

:::

You can skip the D1 and D3 Easter eggs and still finish the story. See [Easter Eggs and Hidden Inputs](../extras/easter-eggs.md) for their effects.

## D4 and D6: match the current Route

All six Routes visit the Vault on D4, but only Roswell’s Route requires a password then. On his Route, follow up by choosing `Save Roswell.` in the museum. On the other five Routes, choose `Visit the Vault.` on the morning of D6. Choosing `Stay in Bed.` skips the check and takes you to breakfast.

On D6 the Vault checks the word and day, so it can accept another character’s valid word.

If the warning shows someone else, your partner is still in danger and you’ll reach their failure scene later. Even with the right warning, you need to answer `No.` to `Follow Orlando?` on Orlando’s Route or choose `Stop Tyson.` → `Save Tyson.` on Tyson’s Route to avoid an early Bad Ending.

## Sal and Tyson: avoiding the consequence is not a pass

Giving up on D10 on Sal’s Route counts as a failure, but you avoid the D11 disaster and stay on Path A/B.

Solving the D10 password on any Route shows Sal’s rampage. To unlock the Vault CG that follows, you need to solve it on Sal’s own Route.

If you give up on the D17 password on Tyson’s Route, you still avoid the D19 disaster and stay out of Paths F and G.

In both cases you miss the warning and other scenes or dialogue that require a correct answer. See [Lettered Path System](../guide/path-system.md) for the full breakdown.

## D7: the current answer works normally

To get past D8, solve the D7 password first. Only one word works in b0.85, and it gives you the full warning scene.

The two other words accepted in b0.7 did not advance the main story and are no longer accepted in b0.85. See [Legacy Password Archive](../versions/legacy-passwords.md) for the version change.

## D11: no usable password in b0.85

The story still shows and explains an old word on D11 and refers to it again later, but in normal play b0.85 no longer lets you enter it at the Vault or see the scene for solving it.

See [Legacy Password Archive](../versions/legacy-passwords.md#d11-optional-vault) for its former entry and effect.

## Related guides

- [Tiered Password Hints](../guide/password-hints.md)
- [Lettered Path System](../guide/path-system.md)
