---
title: "Legacy Route Archive"
description: "Removed route branches and route-related differences between Password b0.7 and b0.85"
toc: true
---

If you can’t find a choice from an older guide in b0.85, check whether it belonged to a b0.7 branch that’s since been removed.

This page covers choices that could end a run early or change what you saw on the way to a Bad Ending. The other archives cover passwords, replays, and broader story changes.

::: {.callout-warning}
## Historical reference only

For a b0.85 walkthrough, see [Route and Path Overview](../guide/route-overview.md) and [Lettered Path System](../guide/path-system.md).
:::

## Structure shared by both builds

In b0.7, choosing a partner on D4 set your **character Route**, while later events determined which of the **lettered Paths** you took. Most of the requirements for A–G and Path P carried over to b0.85.

When following an old guide, watch for choices that have disappeared and passwords that used to change what you saw after a failed check.

## D6 mansion departure branch

Near the end of D6 in b0.7, choose **Stay.** or **Leave.** while talking to Oz about staying at the mansion.

Choosing **Stay.** continued to D7, while **Leave.** led straight to `BAD END: OZ` and ended the run.

b0.85 drops the decision to leave the mansion and its Bad Ending. In both builds, Tyson’s Route still offers **Leave.** and **Stay.** in his bedroom. Choosing **Leave.** there just sends Dave back to his own room.

::: {.d6-result-table .table-responsive .table-scroll-compact}
| Build | D6 result |
|---|---|
| b0.7 | During the conversation with Oz about staying at the mansion, pick `Stay.` to continue or `Leave.` to reach `BAD END: OZ`. |
| b0.85 | You can no longer choose to leave the mansion while talking to Oz. The corresponding Bad Ending is gone. |
:::

## D7 alternatives and the D8 outcome

In b0.7, the Vault accepted two alternative answers on D7. Each showed a different warning, but both led to `BAD END: BENSON` on D8 without opening a new lettered Path.

For their warning scenes and hint structure, see [Legacy Password Archive](legacy-passwords.md).

::: {.callout-note}
## Two different “Reveal Oz” choices

In b0.7, either of the two alternative D7 passwords leads to an investigation into Benson’s death the next day, when you can choose **Reveal Oz**. If the Vault rejects your input, you won’t reach this investigation.

Revealing Oswin during the investigation only changes that Bad Ending. For the D8 decision to affect your Path, you need the D7 password that advances the main story.
:::

## Lettered Paths after D10 and Path P

The main branches work much the same way in b0.85 as they did in b0.7.

- After D10, the story splits into A/B and C/D.
- Who survives later on can still change your Path.
- More than one outcome where everyone dies falls under Path E.
- There’s another split between Path F and Path G later on.
- At the end of Path A, the game checks for all twelve medals before continuing to Path P.

You could already reach Path P in b0.7 by following the same steps that work in b0.85.

```text
Path A ending
→ check the cross-save collection records for the twelve medals
→ all twelve obtained
→ story continues into the final Path P sequence
```

Once you reach Path P, b0.85 adds a separate prompt and records the true ending across saves. See [Major Changes in b0.85](b085-changes.md).

The game never displays `PATH P: END` as a title or spells out what `P` stands for. The phrase “prime timeline” in the story suggests `P = Prime`, but that’s an interpretation.

## Older systems that do not change the Path

These mechanics change what happens along the way without changing which Path you’re on.

::: {.table-responsive .table-scroll-medium}
| Legacy system | Story effect | Primary archive |
|---|---|---|
| D8 Oswin free-text conversation | Changes later dialogue only; Route, Path, medals, and ending are unchanged | [Legacy Mechanics Archive](legacy-mechanics.md) |
| D11 optional Vault | Finish the lab meeting with Oswin once. To visit the Vault before the next meeting, you must have picked `Support Benson` on D8 of this run. Every Route except Sal’s also requires a pass on D10. Solving the D11 password changes the lab choices and some later dialogue. | [Legacy Password Archive](legacy-passwords.md) |
| Path A first-run scenes | Two special segments play only on the first profile-wide run; b0.85 later makes them replayable in Additional Scenes | [Legacy Mechanics Archive](legacy-mechanics.md) |
| D11 injection decision | When you meet Oswin, passing the optional Vault check on this run lets you decide who gets the injection, if anyone. Otherwise, Oswin asks if Dave feels safe after the injection. Neither menu changes your Route, Path, medals or ending. | [Legacy Mechanics Archive](legacy-mechanics.md) |
:::

Changes to Dean’s scenes and D19 relationships also leave the lettered Paths intact. See [Major Changes in b0.85](b085-changes.md) for details.
