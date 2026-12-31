---
title: "后记解锁索引"
description: "Password b0.85 全部角色档案、追加场景与背景资料的解锁条件和排错方法"
toc: true
---

《Password》b0.85 的后记固定分为三个部分：

::: {.compendium-summary-table .table-responsive}

| 部分 | 数量 | 内容 |
|---|---:|---|
| 角色档案 | 16 | 角色资料 |
| 追加场景 | 9 | 可重复播放的剧情场景 |
| 背景资料 | 12 | 十二枚星座奖牌条目 |
| **合计** | **37** | — |

:::

后记入口在**主菜单**，游戏中途的菜单里找不到。走完 Path A，或看到 `BAD END` 字样的坏结局（例如 D5 的 Roswell、D21 的 Dominic），就能打开后记。单独走完 Path B 到 G 的常规结局不会解锁这个入口。

走 Path A 时，看到 `PATH A: END` 后先读完盘点奖牌的对话，过早返回主菜单可能会暂时看不到后记按钮。

未解锁的条目会在原来的位置显示 `?????`，按它所在的分区和顺序查表，就能知道缺的是哪一项。

::: {.callout-important}
## 解锁会持久保存，但界面可能延迟刷新

角色档案、追加场景和背景资料的解锁记录都能跨存档保留。即使游戏已经记下新条目，后记里也可能仍显示 `?????`，关掉后记再打开未必会刷新。

如果条目仍显示 `?????`，先退出并重启游戏，再核对解锁条件。
:::

## 角色档案

人物的身世与交情另见[人物志](../guide/profiles.html)和[人物对读](../guide/profiles.html#circle-1)。

### 解锁索引

::: {.compendium-cast-table .table-responsive .table-scroll-medium}

| 顺序 | 角色档案 | 主要解锁途径 |
|---:|---|---|
| 1 | Dave | D14 A/B，关于 Dave 父亲的回忆 |
| 2 | Tyson | Tyson 线，D15 A/B |
| 3 | Roswell | Roswell 线，D18 A/B |
| 4 | Orlando | D15 会议：Oswin 存活时仅限 Orlando 线，已死亡时不限角色线 |
| 5 | Hoss | D3 给 Hoss 发消息即可提前解锁，错过后会在 D8 的图书馆剧情中自动补上 |
| 6 | Sal | 仅限 Sal 线：D10 通过密码检定即可解锁，未通过则在 D15 与 Sal 交谈时补上 |
| 7 | Dean | Dean 线，D11 A/B |
| 8 | Benson | Path A 后期流程 |
| 9 | Thanatos | Path A 后期时间循环流程 |
| 10 | Thanatos - Part 2 | 走完 Path P |
| 11 | Memphis | Path C 的 D13 会议上，Oswin 提到 Memphis 后，继续读到 Orlando 说那是他父亲 |
| 12 | Dominic | Path A 后期会面 |
| 13 | Jack | Path A 后期与 Dominic 和 Jack 会面 |
| 14 | Florencia | Path D、G、A 或 B 的结局场景 |
| 15 | David | 与 Dave 相同的 D14 A/B 回忆 |
| 16 | Hoyt | 与 Dave、David 相同的 D14 A/B 回忆 |

:::

### Dave、David 与 Hoyt

D14 A/B 回忆 Dave 父亲时，先解锁 Hoyt 的档案，接着解锁 Dave 和 David 的档案，不限角色线，也没有好感度要求。

### Orlando

在 D15 的会议上能否解锁 Orlando 的档案，取决于 Oswin 是否还活着。

::: {.oswin-state-table .table-responsive}

| Oswin 状态 | 解锁条件 |
|---|---|
| Oswin 存活 | 要求当前为 Orlando 线 |
| Oswin 已死亡 | 任意角色线都会在公共会议中解锁 |

:::

游戏里的提示只提到 Orlando 线，但如果 Oswin 已经死亡，其他角色线也能在会议上解锁这份档案。

### Hoss

最早在 D3 选择 `Message...? → Hoss` 就能解锁 Hoss 的档案，D4 选搭档时仍然可以选其他人。

即使 D3 没给 Hoss 发消息，推进到 D8 的隐藏图书馆剧情时也会自动解锁他的档案，选谁当搭档都可以。

### Sal

要解锁这份档案，**D4 必须选 Sal 当搭档**。走 Sal 线时，D10 通过密码检定后就能在接下来的对话中解锁。

即使 D10 没通过检定也不用读档重来，继续到 D15 和 Sal 交谈就能补上。

### Thanatos 与 Thanatos - Part 2

第一份 Thanatos 档案会在 Path A 后期的时间循环中解锁，最终检定时没集齐十二枚奖牌也能补上。如果后记里已经有了 `Roswell's Attempt`，可以直接回放这段剧情，退出并重启游戏后再查档案，不用特意留一枚奖牌不拿。

Path P 出现 `THE END` 字样时，游戏就已记下 `Thanatos - Part 2`。之后还有 Dave 和 Orlando 的对话，想补 Memories 最后一张图，记得继续往下看。

### Dominic 与 Jack

在 Path A 后期与 Dominic 和 Jack 会面时，两人的档案会一起解锁。

### Florencia

以下任一结局都能解锁 Florencia 的档案：

- D14 的 Path D 结局；
- Path G 结局；
- Path A 结局流程；
- Path B 结局流程。

最早可以在 Path D 结局拿到这份档案，Path C、E 和 F 都无法解锁。

<details id="oswin-为什么不在-cast-files-中">
<summary><strong>为什么列表中没有 Oswin？</strong></summary>

b0.85 共收录 16 份角色档案，其中没有 Oswin。
</details>

## 追加场景

### 追加场景在菜单里的顺序 {#固定顺序与解锁条件}

下表按 **PrPr 汉化整合版（2025 年 1 月 27 日）** 列出解锁条件。itch.io 原版的后日谈要[按顺序看](#后日谈的固定依赖链)。

::: {.additional-scenes-table .table-responsive .table-scroll-compact}

| 顺序 | 追加场景 | 解锁条件 |
|---:|---|---|
| 1 | Dave's Demise | 首次走 Path A，读完 Roswell 视角后的短对话，和 `Roswell's Attempt` 一起解锁 |
| 2 | Roswell's Attempt | 首次走 Path A，读完 Roswell 视角后的短对话，和 `Dave's Demise` 一起解锁 |
| 3 | Tyson Epilogue（后日谈） | 完成 Path P，并解锁 Tyson 的角色档案 |
| 4 | Dean Epilogue（后日谈） | 完成 Path P，并解锁 Dean 的角色档案 |
| 5 | Orlando Epilogue（后日谈） | 完成 Path P，并解锁 Orlando 的角色档案 |
| 6 | Sal Epilogue（后日谈） | 完成 Path P，并解锁 Sal 的角色档案 |
| 7 | Hoss Epilogue（后日谈） | 完成 Path P，并解锁 Hoss 的角色档案 |
| 8 | Dave Epilogue（后日谈） | 完成 Path P |
| 9 | Roswell Epilogue（后日谈） | 完成 Path P |

:::

### Dave's Demise 与 Roswell's Attempt

首次走 Path A 时，Roswell 视角的剧情结束后还有一段短对话，读到下一次日期切换才会同时解锁这两个场景。如果此时主菜单还没有后记入口，继续走完 Path A 即可。

如果在 b0.7 看完了这两段，换到 b0.85 后却都锁着，先确认[跨存档记录](../versions/legacy-mechanics.md#读取旧存档)有没有一起转过来。

在 PrPr 整合版里回放 `Dave's Demise`，D24 林中父子俩走散后还能听到后续对话。itch.io 原版的回放只保留了走散前的对话。想重看自己当时走出的分支，可以读回首次走 Path A 时进树林前的存档。

### 后日谈要按顺序看吗？ {#后日谈的固定依赖链}

**PrPr 整合版**通关 Path P 后可以跳着看。即使没拿到 Tyson 的角色档案，也能先看 Dave 或 Roswell 的后日谈。

**itch.io 原版**要先通关 Path P 并拿到 Tyson 的角色档案，再按下面的顺序看完每一段。前五段还需要各自的角色档案。

Tyson → Dean → Orlando → Sal → Hoss → Dave → Roswell

### 为什么下一段还显示 `?????`？ {#每段后日谈都必须接近播放完毕}

刚通关或刚拿到角色档案时，退出游戏再启动，后记才会刷新。重启后如果只有个别角色的后日谈还锁着，对照上表查一下他们的档案。

itch.io 原版要到每段后日谈接近结尾时才会记下进度，早期汉化版也可能沿用这个规则。如果提前按了 **End Replay（结束回放）**，重新播放上一段，等回放自行结束后再重启游戏。

在 D1 重置结局记录后，`Thanatos - Part 2` 和 Tyson 后日谈会重新锁定，已经看完的后日谈仍算完成。如果换过设备，还要确认跨存档记录有没有一起转过去。

## 背景资料

背景资料部分包含十二个星座条目，按照传统黄道顺序排列：

::: {.pw-lore-index}

1. 白羊座
2. 金牛座
3. 双子座
4. 巨蟹座
5. 狮子座
6. 处女座
7. 天秤座
8. 天蝎座
9. 射手座
10. 摩羯座
11. 水瓶座
12. 双鱼座

:::

每枚奖牌和对应的背景资料共用一份记录，Path A 结局后的检定也会读取这份记录。因此，刚拿到的奖牌即使还没显示在后记里，也可能已经计入总数。如果重启后对应的条目依然锁着，通常说明游戏还没记下这枚奖牌。

奖牌位置与推荐收集顺序见[十二枚奖牌收集指南](medals.md)；奖牌如何保存及刷新见[奖牌持久化与最终检定](../mechanics/medal-persistence.md)。
