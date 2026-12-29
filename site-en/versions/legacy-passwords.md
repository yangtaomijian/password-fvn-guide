---
title: "Legacy Password Archive"
description: "Accepted D7 alternatives and the retired D11 Vault sequence in Password b0.7"
toc: true
---

If you’re using a *Password* b0.7 guide, two Vault sequences have changed in b0.85.

- the three accepted D7 Vault inputs in b0.7;
- the optional D11 `METEMPSYCHOSIS` sequence.

::: {.callout-warning}
## Not usable in b0.85

`PEACEKEEPER` and `ARBITER` are not accepted D7 inputs in b0.85, and the optional D11 Vault can no longer be entered or completed during normal play.

For the current password checks, see [Tiered Password Hints](../guide/password-hints.md).
:::

## D7 accepted inputs in b0.7

On D7 in b0.7, the Vault accepted three words, each with a success response and a different warning. Only one let you continue the main story.

::: {.table-responsive .table-scroll-medium}
| D7 input | Story effect in b0.7 | Immediate warning | Main-story result |
|---|---|---|---|
| `PEACEKEEPER` | Accepted, but leads to a Bad Ending | Orlando being shot | Cannot continue past D8 |
| `ARBITER` | Accepted, but leads to a Bad Ending | Dean and Tyson fighting over the gun | Cannot continue past D8 |
| Current D7 answer | Advances the main story | Benson's death warning | Satisfies the requirement to continue past D8 |
:::

Both alternatives led to the Benson Bad Ending, so you needed the current answer to get past D8.

## How the old hint structure worked

If you followed the clues in b0.7, the D7 puzzle took an extra step.

An ordinary D7 failure gave you clues to both alternatives during the Bad Ending, so you could try either `PEACEKEEPER` or `ARBITER` next.

Whichever one you tried, the investigation after the warning gave you a clue to the answer that would get you past D8.

```text
ordinary D7 failure
→ clues for two accepted alternatives

either accepted alternative
→ shared investigation branch
→ clue for the answer that continues the story
```

Older guides may suggest an order for discovering the three words, but you can enter the correct password straight away if you already know it.

## Trauma images and Gallery unlocks

Each accepted D7 input immediately displays a different warning image:

::: {.trauma-warning-table .table-responsive}
| Input | Warning image shown |
|---|---|
| `PEACEKEEPER` | Orlando being shot |
| `ARBITER` | Dean and Tyson fighting over the gun |
| Current D7 answer | Benson's death warning |
:::

Once you see an image in the story, its Gallery slot unlocks.

To get both Trauma images in b0.7, enter either alternative first. At the D8 Bad Ending, choose `Yes` when asked `Resonate?` to return to the D7 Vault, then enter the other word. In b0.85 neither word works, but if you fail the D7 check, you can still see both images in the Bad Ending on D8.

For the current Gallery structure, see [CG Gallery Completion Index](../collectibles/gallery.md).

## D11 optional Vault

In b0.7, you can enter `METEMPSYCHOSIS` on D11. This check is optional, but you need to pass it on the current run to choose who gets the injection in the lab.

### When the option appeared

On every Route, pick `Support Benson` on D8 so Benson stays at the mansion. Choosing `Reveal Oz` locks you out of the optional Vault visit even if you’ve met Oswin before. You also need to pass the D10 password check to reach the A/B branch on D11, unless you’re on Sal’s Route.

If you’ve never finished the lab meeting with Oswin, make a save when Dave gets back to his bedroom before dinner on D11. Finish the meeting, wait until Dave is back in his room for the night and reload that save. You’ll now have two choices before the meeting. Pick `Visit the Vault.` to enter a password or `Stay here.` to go straight to the meeting.

The game remembers that meeting across save slots and character Routes. Even after starting a new game, you can revisit the Vault as long as you meet the D8 and D10 requirements again.

### Hint and successful input

The word appears in the earlier laboratory scene.

You need to get the D11 password right on the current run. If you enter the wrong word or leave it blank, choose `Try Again` to retry. Get it right and you can decide who gets the injection, if anyone. If you skip the visit or choose `Give up`, Oswin injects Dave before asking `Do you feel safe?` The lab scene and some later dialogue change, but your Route, Path, medals and ending stay the same.

## D11 legacy content in b0.85

The word `METEMPSYCHOSIS` still comes up in b0.85. Even if a b0.7 save from the D11 Vault loads successfully, you may resume at an earlier scene. Neither the old save nor a record of your meeting with Oswin will bring back the password prompt or injection menu.

On a fresh run in b0.85, any later dialogue that still checks the D11 password follows the branch for a missed entry.

## Path P password

The separate text prompt late in Path P was absent from b0.7. In b0.85, it’s mandatory and comes after you finish Path A, pass the twelve-medal check, and enter Path P.

See [Tiered Password Hints](../guide/password-hints.md) for clues and [Major Changes in b0.85](b085-changes.md) for the wider changes.
