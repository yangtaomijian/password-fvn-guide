---
title: "字母线系统"
description: "Password b0.85 中 Path A—G 与 Path P 的基本分支关系"
toc: true
---

D4 比赛开始前，Dave 要从 Dean、Tyson、Roswell、Orlando、Hoss 和 Sal 中选一名搭档，一起寻找奖牌。确认搭档后就选定了相应的**角色线**，之后会看到这名角色的专属剧情。

即使选了同一名搭档，也可能进入不同的**字母线**。D8 的选择和 D10 的密码检定都会影响后半段的剧情走向，部分路线还会在 D17 再次检查密码。角色线与字母线的关系见[剧情线路总览](route-overview.md)。

::: {.callout-warning}
## 路线剧透

下文会直接说明 Path A—G 和 Path P 的主要分流，但不会公开密码答案。
更早、只与特定角色线或前置条件有关的坏结局不在这里逐一展开。
:::

如果在 D7 金库放弃输入密码，D8 就会触发 `BAD END: BENSON`。这个坏结局出现在 Path A—D 分歧之前，独立于各条字母线。

## 基础分流：Path A—D

D8 选 **Support Benson** 还是 **Reveal Oz**，关系到 Oswin 是否早死，而 D10 的密码检定通常决定接下来走 Path A/B 还是 Path C/D。

除 Sal 线外，可以用下表对照所选分支和检定结果。

::: {.path-base-split-table .table-responsive}

| D8 选择 | 含义 | D10 检定 | 基础字母线 |
|---|---|---|---|
| **Support Benson** | 继续隐瞒 Oswin | 成功 | Path A |
| **Reveal Oz** | 向众人揭露 Oswin | 成功 | Path B |
| **Support Benson** | 继续隐瞒 Oswin | 失败 | Path C |
| **Reveal Oz** | 向众人揭露 Oswin | 失败 | Path D |

:::

D8 的选择不会立即改变画面和存档里的字母线，要等相关事件发生后，才能看到这次选择的结果。

### Sal 线的特殊情况

在 Sal 线，D10 无论答对还是放弃输入，接下来的字母线都由 D8 的选择决定。选了 **Support Benson** 就走 Path A，选了 **Reveal Oz** 就走 Path B。

想收齐画廊，仍要在 Sal 线答对 D10 的密码。六条角色线答对后都能看到 Sal 失控的画面，只有 Sal 线会接着出现他的金库 CG。

## 后续分流：Path E—G

走 Path C/D 都会遇到 D14 的磨坊救援。只有 Sal 活着抵达磨坊，才需要在 **Save Benson.** 和 **Save Sal.** 之间选择。

从 Path C 出发，可能走到 C、D 或 E 结局。如果从 Path D 出发，Oswin 已经死亡，后续只能走向 D 或 E，无法回到 C。

如果 D11 在泳池边连续两次选了 **Kill Sal.**，D14 就不会出现救援菜单，Path C 和 Path D 都会走向 Path E 结局。下表仅适用于 Sal 还活着的情况。

::: {.d14-result-table .table-responsive}

| 起始方向 | D14 选择 | 最终结果 |
|---|---|---|
| Path C 一侧 | **Save Benson.** | 保持 Path C |
| Path C 一侧 | **Save Sal.** | 剧情转入 Path D |
| Path D 一侧 | **Save Sal.** | 保持 Path D |
| Path D 一侧 | **Save Benson.** | 触发 Path E 结局 |

:::

在 Path C 救下 Sal，Benson 就会死，随后 Oswin 自尽，剧情转入 Path D。

同样是选 **Save Benson.**，Oswin 还活着时可以留在 Path C，Oswin 已死时则会走向全员死亡的 Path E 结局。

Path C 和 D 结局的 **Resonate?** 可以回到 D10 金库。Path E 的三种结局都没有这个选项。如果在 D11 杀了 Sal，要读回泳池边动手前的存档。如果是从 Path D 在磨坊救下 Benson，读回救援前改选 **Save Sal.** 就能留在 D。

Path A 和 Path B 则会继续推进到 D17 的密码检定。

::: {.d17-path-table .table-responsive}

| 当前字母线 | D17 检定成功 | D17 检定失败（非 Tyson 线） |
|---|---|---|
| Path A | 保持 Path A | D19 发生灾难，D20 进入 Path F |
| Path B | 保持 Path B | D19 发生灾难，D20 进入 Path G |

:::

除 Tyson 线外，D17 检定失败会在 D19 引发灾难，D20 再根据 Oswin 的生死分流。他还活着就进入 Path F，已经死亡则进入 Path G。

### Path F/G 内的提前坏结局

D19 的灾难会让剧情在 D20 转入 Path F 或 Path G，之后到 D21 就要在 **Stay.** 和 **Leave.** 之间选择。

选 **Leave.**，Dave 会独自离开队伍，触发 `BAD END: DOMINIC`。想回到 D17 重试密码，要选 **Stay.** 并走完 Path F 或 G，结局才会出现 **Resonate?**。

### Tyson 线的特殊情况

Tyson 线即使在 D17 放弃输入密码，也会留在原来的 Path A 或 Path B。

D18 会揭示高频声音的来源，Tyson 随后改在 Dave 的房间睡觉，从而避免 D19 的灾难。

走 Tyson 线时，无须额外提高好感度、建立恋爱关系、保住特定角色或再做选择，就能避开 D17 失败引发的灾难。不过，如果更早在 D10 检定失败，仍可能转入 Path C/D。

<details>
<summary><strong>Sal 线与 Tyson 线的豁免有何不同？</strong></summary>

::: {.path-exception-comparison-table .table-responsive .table-scroll-wide}

| | Sal 线的 D10 检定 | Tyson 线的 D17 检定 |
|---|---|---|
| 豁免生效时点 | 选择 **Give up** 后立即进入 Sal 专属失败分支；D11 会再次确认 Dave 是否避开灾难 | 不在 D17 失败场景中生效；保护到 D19 末尾才体现 |
| 是否视为密码成功 | 否 | 否 |
| 失败场景 | Sal 会进入角色线专属的金库场景 | 与其他角色线使用同一个 D17 失败场景 |
| 被阻止的灾难 | D11 灾难及常规 Path C/D 分流 | D19 灾难及后续 Path F/G 分流 |
| 字母线显示 | 存档可能显示 `Path C`。走 B 线时，D11 晚上发现尸体后改为 B。走 A 线时，直到 D15 与 Oswin 会面才改回 A | 存档仍显示原来的 `Path A` 或 `Path B` |
| 可能错过的成功限定内容 | 成功预警场景及相关画廊内容 | 成功预警及相关密码专属对白 |
| 之后无法进入的剧情 | 真正的 Path C/D/E 剧情与结局 | Path F/G 剧情与结局 |
| 是否仍可能进入其他字母线分流 | 之后 D17 检定失败时，Sal 线仍可进入 Path F/G | 更早的 D10 检定失败时，Tyson 线仍可进入 Path C/D |

:::

</details>

## Path P

能否进入 Path P，要看 Path A 结束时游戏已经记录了几枚奖牌。

按下面三步核对进度。

1. 一直保持在 Path A；
2. 完成 Path A 主结局，并在 `PATH A: END` 之后到达最终奖牌检定；
3. 游戏中已经记录全部十二枚奖牌。

如果奖牌还没收齐，剧情就停在普通 Path A 结局，去其他路线补齐后还要再走一次 Path A 结局才能进入 Path P。

具体收集方法见[十二枚奖牌收集指南](../collectibles/medals.md)。

## 各字母线简表

::: {.path-summary-table .table-responsive}

| 字母线 | 进入方式 |
|---|---|
| **Path A** | D8 选 **Support Benson** 保住 Oswin，D10 通过检定即可进入（Sal 线可放弃）。想留在 Path A，除 Tyson 线外还须通过 D17 检定 |
| **Path B** | D8 选 **Reveal Oz**，Oswin 会早死。D10 通过检定即可进入 B（Sal 线可放弃）。想留在 Path B，除 Tyson 线外还须通过 D17 检定 |
| **Path C** | 除 Sal 线外，D8 选 **Support Benson** 并在 D10 放弃输入即可进入。想留在 Path C，要让 Sal 活到 D14，再在磨坊选 **Save Benson.** |
| **Path D** | 除 Sal 线外，D8 选 **Reveal Oz** 并在 D10 放弃输入可直接进入 D。若已在 Path C，D14 在磨坊选 **Save Sal.** 也能转入 D |
| **Path E** | 走 Path C 或 D，D11 在泳池边连续两次选 **Kill Sal.**，D14 就会全员死亡。若 Sal 活到磨坊，只有在 Path D 选 **Save Benson.** 才会进入 E 结局 |
| **Path F** | 在 Tyson 以外的角色线上走 Path A，D17 放弃输入后会在 D19 遇到灾难，D20 转入 F。想看常规结局，D21 选 **Stay.** |
| **Path G** | 在 Tyson 以外的角色线上走 Path B，D17 放弃输入后会在 D19 遇到灾难，D20 转入 G。想看常规结局，D21 选 **Stay.** |
| **Path P** | 走完 Path A 主结局，游戏在最终检定时已记录全部十二枚奖牌 |

:::

## 相关页面

- [密码分级提示](password-hints.md)
- [十二枚奖牌收集指南](../collectibles/medals.md)
