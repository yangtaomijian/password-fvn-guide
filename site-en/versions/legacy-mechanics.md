---
title: "Legacy Mechanics Archive"
description: "The cross-save Path A first-run sequence, the retired D8 Oswin input system, and other mechanics changed between Password b0.7 and b0.85"
toc: true
---

Some choices you could make in *Password* b0.7 have changed or disappeared in b0.85.

You can replay both Path A scenes in the b0.85 Compendium, but you’ll need b0.7 to try the D8 questions and the D11 injection choices.

- the two late Path A scenes limited to the first profile-wide run;
- the two related Additional Scenes in b0.85;
- the retired D8 free-text conversation with Oswin;
- the removed D11 laboratory decision.

::: {.callout-warning}
## Leftover content does not mean an interaction is playable

You may still come across an old password in b0.85 dialogue even though the menu or prompt that let you use it is gone.
:::

## Path A first-run sequence

Both b0.7 and b0.85 play Dave’s scene followed by Roswell’s the first time you reach this part of Path A. Once you’ve finished both, the game skips them on later visits.

All your Routes and save slots share that record, so changing partners won’t bring the scenes back.

### First visit {#first-normal-traversal}

On the first visit, the story continues as follows:

```text
enter the late Path A sequence
→ play the first Dave segment
→ continue into the Roswell segment
→ record the first completion
→ continue with the later Path A story
```

**Dave's Demise** and **Roswell's Attempt** are the titles you’ll see in Additional Scenes in b0.85. In b0.7 the scenes played back to back without a menu.

### Later visits {#later-normal-traversals}

When you reach this part again:

```text
common opening material
→ the first completion is already recorded
→ skip the two first-visit segments
→ continue with the later Path A story
```

Starting a new game keeps that record. Clearing all cross-save data restores the first-run sequence, but you’ll lose your other shared progress too.

### Loading an old save

Before moving to a new device or updating from b0.7 to b0.85, back up the entire save folder. On desktop, keep the `persistent` file alongside your regular saves. It holds the unlocks you share across save slots. Both builds use the same folder name, so save in an empty slot after loading an old save.

Both the itch.io release and PrPr’s Chinese release can read your shared progress from b0.7.

- If you finished both Path A scenes in b0.7 and the record carries over, b0.85 skips them during the story. You can still watch `Dave's Demise` and `Roswell's Attempt` in the Compendium.
- If you copied only your regular saves, the story may resume with both replays still locked. You may also be missing Gallery images and Medals.

An old save might not load in a newer build. Even if it loads, you may find yourself earlier in the story. For example, b0.85 removed the [optional D11 Vault visit](legacy-passwords.md#d11-legacy-content-in-b0.85). A save from that scene may take you back to before the meeting with Oswin.

Within the same build, a save made **during either Path A scene** lets you resume it. If you load a save from before the game checks your shared progress, it may skip both scenes when you reach that point.

## Additional Scenes in b0.85

b0.85 adds the two segments as the first entries under **Additional Scenes** in **Compendium**:

1. `Dave's Demise`
2. `Roswell's Attempt`

Both entries unlock together the first time you finish the pair of scenes.

For their current list positions and troubleshooting, see [Compendium Unlock Index](../collectibles/compendium.md).

### Replays cover only part of the original story

Each replay covers just one part of Path A.

`Dave's Demise` follows Dave and ends before Roswell’s scene begins.

`Roswell's Attempt` picks up with Roswell and ends before the rest of Path A resumes.

Replay CGs and cross-save progress carry over. Even after watching `Dave's Demise`, the last Trauma slot also requires every Memories image through the D19 Tyson kiss. That’s 47 images in the 100-slot layout or 48 in the [101-slot layout](../collectibles/gallery.md), which includes a Dean image with no known story unlock.

## D8 Oswin free-text conversation

In b0.7 you could type questions for Oswin on D8. After each response the menu returned, letting you ask another question or stay silent.

```text
Question.
→ type a question
→ match keywords
→ show a response
→ return to the question menu

Stay Silent.
→ leave the interaction
```

You can ask as many questions as you like. Blank entries get a separate response. Every third unmatched question brings up a hint and resets the count, even if Oswin answered other questions in between.

### What the interaction affected

The game keeps track of three things during this playthrough.

::: {.oz-variable-table .table-responsive}
| Current-run state | Role |
|---|---|
| Family-history topic | Whether you’ve heard about the family’s past |
| Story/rabbit topic | Whether you’ve heard a response that opens up a follow-up question |
| Unmatched inputs | Every third miss brings up a hint and resets the count |
:::

Asking about family history, stories, or rabbits can change later dialogue without affecting your Route, Path, medals, main ending, or the result of the main Vault check.

## How b0.7 recognized input

You can phrase most questions in several ways. Here’s how the game reads your question.

1. converts the input to lowercase;
2. removes a fixed set of ASCII punctuation;
3. checks required keyword groups;
4. accepts any listed synonym inside a group;
5. looks for single keywords as whole words;
6. looks for the exact sequence of words and spaces in a phrase.

Include at least one keyword from each required group. The groups can usually appear in any order, and extra words are generally fine.

### Input limits

::: {.parser-boundary-table .table-responsive .table-scroll-compact}
| Input feature | Actual behavior |
|---|---|
| Letter case | Ignored because input is lowercased |
| Leading or trailing spaces | Not deliberately trimmed, although many matches still work |
| Common ASCII punctuation | Removed from a fixed list |
| Apostrophes and hyphens | Not removed by that list |
| Unicode punctuation | Not normalized |
| Repeated internal spaces | Can break a multiword substring |
| Word order | Generally not enforced across keyword groups |
:::

If a question fits more than one topic, a general reply can take precedence over the specific answer you wanted.

## State-dependent rabbit response

After getting a reply about a rabbit, a hare, or a story, try asking about rabbits again. You may get a different answer, and your second question needn’t be exactly `what rabbit`.

## Conversation prompts to try

These prompts work in b0.7, but normal b0.85 play offers nowhere to type them.

Some examples sound clipped because those shorter phrases reliably match the keywords in the old game.

<details>
<summary><strong>Expand the prompt table</strong></summary>

The input box matched groups of keywords, allowing different wording for the same topic.

You can ignore capitalization, but type one question at a time and keep the spaces in phrases such as `hidden camera`.

<div class="table-responsive table-scroll-wide oswin-dialogue-table">

| Topic | Prompts to try | What Oswin may discuss |
|---|---|---|
| Dave and Oswin | `who am i` · `who are you` | Their identities and Dave's situation |
| Family | `can i call you dad` · `did you want a family` | Oswin's feelings about family and parenthood |
| Friendly interaction | `can i hug you` · `can i tickle you` · `can i thank you` | Optional personal or humorous responses |
| Small jokes | `boop snoot` · `am i a good boy` | Short character reactions |
| Stories | `story` · `can you tell me a story` | Oswin's stories and related background |
| Rabbit follow-up | `rabbit` | Asking about rabbits again later can produce a different response |
| Preferences | `tea or coffee which do you like better` | Oswin's drink preference |
| General Easter eggs | `what is love` · `got any grapes` · `do you like waffles` · `buhi` | Joke and reference responses |
| The killer | `who want to kill us` · `who try to kill us` | The threat facing the group |
| Poison | `poison` · `did you poison dean` · `you know how to poison` | Poisoning and Oswin's knowledge |
| The gun | `gun` · `where gun` · `who has gun` · `who hide gun` | The firearm and who may possess it |
| The dagger | `dagger` · `where did you get dagger` | The dagger and its origin |
| Emergency plans | `call police` · `what if we die` | Police, death, and the group's situation |
| Surveillance | `hidden camera` · `is camera still working` · `soundproof` | Cameras, blind spots, recordings, and soundproofing |
| Trust | `can i trust hoss` · `can i trust dean` · `can i trust you` · `can you trust me` | Whether Dave or Oswin trusts particular people |
| Oswin's family | `are you roswell's father` · `who is your brother` · `what is your sister's name` | Oswin's relatives and his connection to Roswell |
| Science and research | `why you become a doctor` · `what is morphic resonance` · `mycology` · `you know deathcaps` | Medicine, fungi, experiments, and morphic resonance |
| Benson | `benson` · `where is benson` · `benson old job` · `benson and vault` | Benson's identity, history, location, and connection to the Vault |
| The Vault | `vault` · `who used vault` · `can you open vault` | The Vault's purpose and users |
| The forest | `forest` · `someone else in woods` · `cabin in woods` · `what mushrooms in woods` | The surrounding woods, their inhabitants, and the cabin |
| Hidden areas | `hidden room` · `hidden path` · `safest room` | Secret or protected locations around the mansion |
| The laboratory | `where lab` · `where study` · `how you program` | Oswin's laboratory and technical work |
| Medals | `medals` · `where medals` · `how many medals are there` · `who hid medals` | The medal collection and who placed it |
| Hoss's notes | `hoss list` · `marked` | Hoss's list and the marked medals |
| Other characters | `did you meet my friends` · `have you met hoss` · `what did tyson do` | Oswin's knowledge of Dave's companions |

</div>

Oswin may give several answers to the same question, sometimes depending on what you’ve asked before. Other phrasings can work too.

</details>

## b0.85 replacement

In b0.85, the D8 conversation plays out automatically.

- Oswin still discusses some of the old topics.
- Later scenes still check whether you asked about Oswin’s family history, stories or rabbits. On a fresh run in b0.85, the scripted conversation leaves those topics marked as unasked.
- You can no longer open the question menu or type your own questions to get the old replies.

Cast Files, Lore, and Additional Scenes do not contain the complete old question library either.

## D11 laboratory decision

To choose who gets the injection in b0.7, pick `Support Benson` on D8 so Benson stays at the mansion. Pass the D10 password check unless you’re on Sal’s Route. Save when Dave first gets back to his bedroom before dinner on D11. Once you’ve finished the meeting with Oswin and Dave is back in his room for the night, reload that save. Pick `Visit the Vault.` and pass the [optional D11 Vault check](legacy-passwords.md) **on this run** to get the following choices.

::: {.legacy-d11-choice-table .table-responsive}
| b0.7 choice | Who gets the injection and how Dave’s hidden score changes |
|---|---|
| `Inject me.` | Oswin injects Dave. No change. |
| `Inject him.` | Oswin injects himself. +1 point. |
| `Don't inject.` | Neither gets the injection. +2 points. |
:::

If you’ve never finished the lab meeting on any save, the Vault option won’t appear. Oswin injects Dave before asking `Do you feel safe?` You get the same question on later visits if you choose `Stay here.` or select `Give up` at the Vault. Pick `Yes.` for 1 point, `No.` for no change or `I don't know.` for 2 points. Both menus affect the same score. If Dave has at least 3 points including earlier choices, he won’t listen to his father’s voicemail that night. Neither menu changes your Route, Path, medals or ending.

If you chose `Reveal Oz` on D8, Benson leaves and Oswin is dead by the time you reach the lab on D11. Neither menu appears.

In b0.85, if Oswin is alive, he injects Dave from behind and later tells him it was saline. Both menus are gone.

## Related pages

- [Legacy Route Archive](legacy-routes.md)
- [Major Changes in b0.85](b085-changes.md)
