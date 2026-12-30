---
title: "Major Changes in b0.85"
description: "Feature, story-interaction, password, Gallery, and CG changes between Password b0.7 and b0.85"
toc: true
---

## Which b0.85 release do I have? {#b085-editions}

The English guide follows the **itch.io release** for PC, Mac, Linux and Android. The Chinese guide follows **PrPr’s January 27, 2025 release**. If you installed a translation patch separately, your game may still use the original rules.

::: {.table-responsive}
| Feature | itch.io | PrPr, January 27, 2025 |
|---|---|---|
| [Gallery](../collectibles/gallery.md) | 101 images. Dean is in Memories row 6, column 3, followed by Hoss at the pool in column 4. | 100 images. Hoss is in row 6, column 3. |
| [Seven Epilogues](../collectibles/compendium.md#epilogue-dependency-chain) | Finish Path P, then watch them in order, starting with Tyson. | Watch them in any order after Path P. |
| `Dave's Demise` replay | The D24 conversation in the woods ends when Dave loses sight of his father. | You can hear more of their conversation after they lose sight of each other. |
:::

Both releases require the matching Cast File for each of the first five Epilogues. Some 100-image builds still unlock Epilogues in order, so the Gallery total alone won’t tell you which rules apply.

<span id="comparison-scope"></span>

The tables below compare b0.7 with b0.85. Earlier builds may have different scenes, choices, passwords and unlock requirements.

## Changes at a glance

::: {.table-responsive .changes-at-a-glance-table}
| Area | Main b0.85 change |
|---|---|
| Compendium | Adds Cast Files, Additional Scenes, and Lore |
| Additional content | Adds seven Epilogues, which unlock in order on itch.io |
| Legacy branches | Removes the D6 mansion-departure Bad Ending |
| Password systems | Drops two D7 alternatives and the optional D11 Vault visit |
| D8 interaction | Replaces Oswin's free-text question system with scripted dialogue |
| Dean-related scenes | Converts several choice-driven scenes into fixed sequences |
| Dean relationship | Removes the accept/reject romance menu after the D19 date |
| Path P | Adds a required final input and tracks the true ending across saves |
| Gallery | 104 slots in b0.7, 100 or 101 in b0.85 |
| CGs | Redraws two Tyson CGs and stops showing four older Dean adult CGs in the story |
:::

## Compendium in b0.85

In b0.85, finishing Path A or reaching certain Bad Endings unlocks the Compendium on the main menu. The regular endings for Paths B through G don’t unlock it on their own. The Compendium has three sections.

- **CAST FILES**
- **ADDITIONAL SCENES**
- **LORE**

There’s no equivalent on the main menu during normal b0.7 play.

### Lore and medal tracking

Before attempting Path P, check Lore to see which medals you’re missing. The twelve zodiac entries share their unlock records with the medals, but you may need to restart the game to see the latest additions.

For the exact unlock conditions, see [Compendium Unlock Index](../collectibles/compendium.md) and [Twelve-Medal Collection Guide](../collectibles/medals.md).

### Additional Scenes

In b0.85 you can replay two scenes from your first run through Path A.

- `Dave's Demise`
- `Roswell's Attempt`

Both scenes were already in the story. If b0.85 picks up the record that you finished them in b0.7, the story skips both scenes and you can replay each one once you have access to the Compendium. Keep your original saves when switching builds, as you may not be able to resume them in the new one.

See [Legacy Mechanics Archive](legacy-mechanics.md) for where each replay starts and ends.

## Seven Epilogues

In the itch.io release, finish Path P and unlock Tyson’s Cast File to open his Epilogue under Additional Scenes in the Compendium. Watch each Epilogue to the end to unlock the next. You’ll need the matching Cast Files through Hoss. Dave and Roswell don’t need one.

In PrPr’s January 2025 release, you can go straight to Dave or Roswell after Path P. See the [Compendium Unlock Index](../collectibles/compendium.md) for the full list.

## Removed or replaced legacy systems

### D6 mansion departure

Near the end of D6 in b0.7, you could pick `Stay.` or `Leave.` when talking to Oz about staying at the mansion.

Choosing `Leave.` led straight to `BAD END: OZ` and ended the run.

b0.85 removes that decision and its Bad Ending. Both builds still offer the same choices in Tyson’s bedroom. Picking `Leave.` there just sends Dave back to his room. See [Legacy Route Archive](legacy-routes.md).

### D7 accepted alternatives

On D7 in b0.7, the Vault also accepted `PEACEKEEPER` and `ARBITER`. Chinese players often call these “fake passwords” because each showed a different warning but neither got you past D8. In b0.85, the Vault accepts only the D7 answer that advances the story.

See [Legacy Password Archive](legacy-passwords.md).

### D8 Oswin questions

In b0.7, you could type a question for Oswin, get a reply based on the keywords you used, then ask another question.

In b0.85, Oswin’s conversation plays out automatically. Later scenes still check whether you asked about family history, stories or rabbits. On a fresh run in b0.85, the game treats those topics as unasked.

See [Legacy Mechanics Archive](legacy-mechanics.md).

### D11 optional Vault

In b0.7, whichever Route you’re on, pick `Support Benson` on D8 to keep the D11 Vault visit available. You also need to pass the D10 password check unless you’re on Sal’s Route. Save when Dave gets back to his room before dinner on D11. Finish the meeting with Oswin, wait until Dave is back in his room for the night and reload that save. You can now choose `Visit the Vault.` or `Stay here.` The game remembers the meeting across saves, but you still need to meet the D8 and D10 requirements on each run.

Entering `METEMPSYCHOSIS` correctly lets you decide who gets the injection, if anyone. It changes the lab scene and some later dialogue without affecting your Route, Path or ending.

b0.85 removes the normal entrance and the scene that followed a successful input. Only the old word and some related dialogue remain.

See [Legacy Password Archive](legacy-passwords.md).

### D11 injection decision

When you meet Oswin in b0.7, you can decide who gets the injection only if you passed the optional D11 Vault check on this run. At your first meeting, Oswin injects Dave before asking `Do you feel safe?` He does the same on later visits if you skip the Vault or give up on the password. Both menus can affect later dialogue. Neither changes your Route, Path, medals or ending.

In b0.85, if Oswin is alive, he injects Dave from behind and later tells him it was saline. Both menus are gone.

See [Legacy Mechanics Archive](legacy-mechanics.md) for the original choices.

## Dean and early-story interaction rewrite

In b0.7, you could often choose what to say or do around Dean. In b0.85, many of the same scenes play out automatically.

### D3 Dean or Tyson breakfast choice

In b0.7, you could sit beside `Dean` or `Tyson` at breakfast before choosing your character Route on D4.

If you picked Tyson, you could explore the mansion with him in a long scene of its own.

In b0.85 the menu and Tyson’s branch are gone, so you go straight to Dean’s tour of the mansion.

### D4–D10 Dean interactions

Examples include:

- **D4:** the Dean/Sal confrontation and Dean Route first-aid menus are removed;
- **D5:** the first-meeting flashback is rewritten from several small choices into a linear memory;
- **D6:** the mushroom quiz and the stay/search decision in the forest are removed;
- **D9:** the kiss/change-subject menu is removed;
- **D10:** On Dean’s Route in b0.7, choosing `Roswell?` ends the questioning. To hear about all four suspects, ask about Sal, Hoss and Tyson before Roswell. In b0.85 the conversation plays out automatically.

You have fewer chances to learn about Dean or steer how he and Dave grow closer, but the A–G branches still work the same way.

### D19 relationship resolution

Whether you can choose to date Dean at the end of the scene depends on your build.

::: {.d19-result-table .table-responsive .table-scroll-compact}
| Build | D19 result |
|---|---|
| b0.7 | You can accept or turn Dean down only on his Route and only if his affection is in the middle range. At higher levels they start dating automatically, and at lower levels Dave turns him down. They don’t start dating on other Routes. |
| b0.85 | On Dean’s Route, they start dating automatically if Dean’s affection is high enough. Otherwise Dave feels no spark. Neither outcome gives you a choice. On other Routes, they stay friends after the date. |
:::

In b0.85, Dave may start dating Dean at a point where the older build would have let you decide. To see Dean’s friendship outcome, change your choices before the date as shown in the [character choice guide](../mechanics/affection.md#tabset-1-2).

## Path P additions

You could already reach Path P in b0.7 by following these steps.

```text
PATH A: END
→ check all twelve cross-save medal records
→ all twelve collected
→ enter the final Path P sequence
```

The same steps work in b0.85, with the new content coming later in Path P.

### Mandatory final input

Late in Path P, b0.85 asks you to type an answer defined in the preceding dialogue. If you get it wrong, the prompt returns so you can try again.

b0.7 has no equivalent input at this point in the sequence.

For clues, see [Tiered Password Hints](../guide/password-hints.md).

### Keypad interaction

In b0.7, Florencia operates the keypad before Oswin opens the Vault further.

In b0.85, Dave enters the new password and operates the keypad himself to open the Vault.

### True-ending record

Near the end of Path P, b0.85 records the true ending across saves. You need this record to unlock Compendium entries, including the first Epilogue once you have the required Cast File. Finishing the older build alone won’t satisfy that requirement.

The game never displays `PATH P: END` as a heading or spells out what `P` stands for. The phrase “prime timeline” suggests `P = Prime`, but that’s an interpretation.

## Gallery slots in b0.85 {#gallery-slots-104-to-100}

The b0.7 Gallery had 104 images because Dave’s three D24 flashlight pictures appeared under both Dave and Misc. In b0.85 they appear only under Misc, bringing the itch.io total to 101.

PrPr’s January 2025 release also omits the kiss after Dean’s D19 date, leaving 100 images. The itch.io release still has a slot for it in Memories at row 6, column 3, but there’s no known way to unlock it in normal play in b0.85. Check the total in your [Gallery](../collectibles/gallery.md) before looking up a slot.

## CG changes

### Tyson CG redraws

The Tyson driving and Tyson movie-time CGs were fully redrawn between b0.7 and b0.85.

Both scenes have new compositions, character positions, framing, backgrounds, line work, and coloring.

You can see the driving CG in the aftermath of several D5/D6 Bad Endings and the movie CG on the Tyson Route on D6.

### Four older Dean adult CGs

Four older Dean adult CGs appeared in the D7 and D9 scenes in b0.7. Those scenes no longer show them in b0.85.

Neither build counted these images toward the Gallery total, so they don’t account for the change in slot count.

## Save interface

b0.7 already used Route-specific save-slot colors and character portraits.

In b0.85, individual pixel icons replace the generic status boxes to show which characters are alive.

The portrait still corresponds to the character chosen on D4.

## Other changes

### Tyson's `Stripes` nickname

In b0.85, Tyson more often calls Dave `Stripes`, a nickname inspired by Dave’s stripes.

### D1 `THE END` input

The D1 Easter egg `THE END` quits the game in both builds.

Skip this Easter egg if you want to keep your endings in b0.85, as the game clears the following records before quitting.

- the true-ending completion record;
- the cross-save Path A–G ending completion records.

In b0.7, the game quits without clearing those completion records first.

See [Easter Eggs and Hidden Inputs](../extras/easter-eggs.md) for the full instructions.

## Recognizing an older guide

If a guide mentions any of the following, it probably covers b0.7 and won’t match b0.85.

- choose Dean or Tyson at D3 breakfast;
- leave the mansion on D6;
- enter `PEACEKEEPER` or `ARBITER` on D7;
- type free-form questions for Oswin on D8;
- revisit the Vault on D11 for `METEMPSYCHOSIS`;
- choose who gets the D11 injection after passing the optional Vault check;
- accept or reject Dean through a menu after the D19 date;
- unlock a 104-slot Gallery.

Use the current b0.85 guides for route, password, Compendium, and collection requirements.

## Related pages

- [Route and Path Overview](../guide/route-overview.md)
- [Legacy Mechanics Archive](legacy-mechanics.md)
