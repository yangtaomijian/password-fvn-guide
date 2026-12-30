---
title: "旧版本机制档案"
description: "Password b0.7 中 Path A 的跨存档首次流程、D8 Oswin 自由问答，以及后来被移除或重组的机制"
toc: true
---

用旧攻略玩 *Password* 时，有些选项可能已经找不到了。以下互动在 b0.7 里可以遇到，到了 b0.85 有的被删去，有的改成了固定剧情。

在 b0.85 的后记里可以回放 Path A 的两段剧情，D8 的自由问答和 D11 的注射选择则只能在 b0.7 里体验。

- Path A 后段只在首次流程完整播放的两段剧情；
- b0.85 中对应的追加场景回放；
- b0.7 的 D8 Oswin 自由文字问答；
- b0.85 删除的 D11 实验室选择。

::: {.callout-warning}
## 残留内容不等于仍可游玩

即使 b0.85 的对白里还提到某个旧密码，原来的菜单或输入框也可能已经删掉。
:::

## Path A 首次流程

第一次走到 Path A 后段时，会依次看到 Dave 和 Roswell 的两段剧情。b0.7 和 b0.85 都会在两段结束后记下进度，以后正常走到这里就会跳过这两段。

这份记录由所有存档和角色线共用，换搭档也不会重新播放。

### 第一次正常流程

第一次到达这里时，剧情会这样继续：

```text
进入 Path A 后段
→ 播放第一段 Dave 剧情
→ 继续进入 Roswell 段落
→ 记录首次完成状态
→ 继续播放 Path A 后续剧情
```

**Dave's Demise** 和 **Roswell's Attempt** 是 b0.85 的追加场景菜单给这两段剧情起的名字。在 b0.7 中，两段随剧情连续播放，不能从菜单里单独选择。

### 之后的正常流程

后续再次进入符合条件的 Path A 后段时：

```text
播放共同开场
→ 游戏发现已记录首次完成状态
→ 跳过两段首次限定剧情
→ 继续播放 Path A 后续剧情
```

选择 **New Game（新游戏）** 也会沿用这份记录。清除全部跨存档数据虽能恢复首次游玩的状态，却会同时丢失其他共用进度。

### 读取旧存档

从 b0.7 升到 b0.85 或换设备前，先备份整个存档目录。桌面版除了普通存档，还要保留同一目录里的 `persistent` 文件，里面有各个存档共用的解锁记录。两版的存档目录同名，读入旧档后建议另选一个空位保存。

PrPr 整合版和 itch.io 原版都能沿用 b0.7 的跨存档记录。

- 如果你在 b0.7 已经看完了 Path A 的两段剧情，b0.85 读到这份记录后就会跳过它们，打开后记仍能回放 `Dave's Demise` 和 `Roswell's Attempt`。
- 如果只复制了普通存档，换设备后可能还能接着读剧情，后记里的两段回放却仍然锁着，画廊和奖牌进度也可能没跟过来。

新版未必能读出所有旧档，读档后也可能回到更早的剧情。比如 b0.85 删去了 [D11 的金库选项](legacy-passwords.md#b0.85-中的-d11-旧内容)，读入当时在金库里留的存档，可能会回到 Dave 去见 Oswin 之前。

如果没换版本，读回**这两段剧情中途的存档**就能接着看。读更早的存档时，游戏还会检查你是否看完过这两段，已有记录就会跳过。

## b0.85 的追加场景

b0.85 在后记的**追加场景**中加入了两个对应条目：

1. `Dave's Demise`
2. `Roswell's Attempt`

第一次看完这两段剧情，游戏就会同时解锁两个回放。要查它们在列表中的位置或排查解锁问题，见[后记解锁索引](../collectibles/compendium.md)。

### 回放只覆盖原剧情的一部分

每个回放只包含选中的那段剧情，不会一直播放到 Path A 结局。

`Dave's Demise` 从 Dave 的剧情开始，切换到 Roswell 之前结束。

`Roswell's Attempt` 从 Roswell 的剧情开始，在回到 Path A 后续剧情之前结束。

回放时看过的 CG 和触发的跨存档进度都会保留。即使看完了 `Dave's Demise`，要打开 Trauma 最后一格，仍须集齐 Memories 开头到 D19 Tyson 亲吻为止的图片。总数 100 时要集齐前 47 张，[总数 101 时](../collectibles/gallery.md)则要集齐前 48 张，其中一张 Dean 的图目前还没找到常规解锁方法。

## D8 Oswin 自由文字问答

在 b0.7 的 D8，可以自己打字向 Oswin 提问，每次听完回答都会回到菜单，可以继续问，也可以保持沉默。

```text
Question.
→ 输入问题
→ 按关键词匹配
→ 显示回应
→ 返回问题菜单

Stay Silent.
→ 退出问答
```

提问次数不限，空白输入单独处理。每累计三次没匹配到回应，游戏就会给出提示并重新计数，中间得到回答也不会提前清零。

### 这段问答会影响什么

游戏会在当前周目记下三件事。

::: {.oz-variable-table .table-responsive}
| 本周目状态 | 作用 |
|---|---|
| 家族历史话题 | 是否听过 Oswin 讲述相关家族往事 |
| 故事／兔子话题 | 是否已谈到会触发后续回应的故事或兔子话题 |
| 未匹配输入 | 累计第三次时显示帮助并重新计数 |
:::

问过家族历史、故事或兔子后，部分对白可能会变，但角色线、字母线、奖牌、主要结局和主金库密码的检定结果都不受影响。

## 旧版如何识别输入

大多数问题都可以换个说法，只要符合下面的关键词匹配规则。

1. 把输入转换为小写；
2. 删除一组固定 ASCII 标点；
3. 检查若干组必需关键词；
4. 接受同一组中的任意同义词；
5. 单个词必须完整出现；
6. 多词短语则要在输入中连在一起出现。

每组必需的关键词至少要出现一个，各组通常可以调换顺序，多加几个词一般也不影响结果。

### 输入限制

::: {.parser-boundary-table .table-responsive .table-scroll-compact}
| 输入特征 | 实际行为 |
|---|---|
| 大小写 | 会统一转为小写，因此不敏感 |
| 开头或结尾空格 | 不会自动去除，但许多输入仍可匹配 |
| 常见 ASCII 标点 | 固定列表内的标点会被移除 |
| 撇号和连字符 | 不在该删除列表中 |
| Unicode 标点 | 不会被统一处理 |
| 多个连续空格 | 可能破坏多词片段匹配 |
| 关键词组顺序 | 通常不作强制要求 |
:::

如果一句话同时符合几种问法，游戏可能先给出比较笼统的回答，后面更具体的回答就不会出现。

## 兔子回应的状态变化

先问兔子、野兔或故事，听到相关回答后再问一次兔子的事，Oswin 就可能换个说法。第二次提问不必一字不差地输入 `what rabbit`。

## 可以直接尝试的对话

下表里的问句可以直接试，也可以换个说法。

每次只输入一句，不必区分大小写，但要保留 `hidden camera` 等短语中的空格。

有些例句读起来不像完整的英语句子，保留这种简写更容易让旧版认出关键词。

<details>
<summary><strong>展开可尝试的对话表</strong></summary>

<div class="table-responsive table-scroll-wide oswin-dialogue-table">

| 话题 | 可以尝试的输入 | Oswin 可能谈到的内容 |
|---|---|---|
| Dave 与 Oswin | `who am i` · `who are you` | 两人的身份以及 Dave 当前的处境 |
| 家庭 | `can i call you dad` · `did you want a family` | Oswin 对家庭和父职的看法 |
| 友好互动 | `can i hug you` · `can i tickle you` · `can i thank you` | 较轻松或私人化的回应 |
| 小玩笑 | `boop snoot` · `am i a good boy` | 简短角色反应 |
| 故事 | `story` · `can you tell me a story` | Oswin 的故事及相关背景 |
| 兔子后续 | `rabbit` | 之后再次询问可能得到不同回应 |
| 偏好 | `tea or coffee which do you like better` | Oswin 对饮品的偏好 |
| 一般彩蛋 | `what is love` · `got any grapes` · `do you like waffles` · `buhi` | 玩笑和引用类回应 |
| 凶手 | `who want to kill us` · `who try to kill us` | 目前威胁众人的对象 |
| 毒药 | `poison` · `did you poison dean` · `you know how to poison` | 中毒事件及 Oswin 对毒物的了解 |
| 手枪 | `gun` · `where gun` · `who has gun` · `who hide gun` | 手枪的位置、持有者和藏匿情况 |
| 匕首 | `dagger` · `where did you get dagger` | 匕首及其来源 |
| 紧急方案 | `call police` · `what if we die` | 报警、死亡以及众人的处境 |
| 监控 | `hidden camera` · `is camera still working` · `soundproof` | 摄像头、盲区、记录与隔音 |
| 信任 | `can i trust hoss` · `can i trust dean` · `can i trust you` · `can you trust me` | Dave 或 Oswin 是否信任某人 |
| Oswin 的家人 | `are you roswell's father` · `who is your brother` · `what is your sister's name` | Oswin 的亲属以及他与 Roswell 的关系 |
| 科学与研究 | `why you become a doctor` · `what is morphic resonance` · `mycology` · `you know deathcaps` | 医学、真菌、实验和形态共振 |
| Benson | `benson` · `where is benson` · `benson old job` · `benson and vault` | Benson 的身份、经历、位置与金库关系 |
| 金库 | `vault` · `who used vault` · `can you open vault` | 金库的用途和使用者 |
| 森林 | `forest` · `someone else in woods` · `cabin in woods` · `what mushrooms in woods` | 宅邸周边森林、其他居民、木屋和蘑菇 |
| 隐藏区域 | `hidden room` · `hidden path` · `safest room` | 宅邸附近的秘密或安全地点 |
| 实验室 | `where lab` · `where study` · `how you program` | Oswin 的实验室和技术工作 |
| 奖牌 | `medals` · `where medals` · `how many medals are there` · `who hid medals` | 奖牌数量、位置和放置者 |
| Hoss 的记录 | `hoss list` · `marked` | Hoss 的清单和被标记的奖牌 |
| 其他角色 | `did you meet my friends` · `have you met hoss` · `what did tyson do` | Oswin 对 Dave 同伴的了解 |

</div>

同一个问题可能有不同的回答，有时还取决于之前问过什么。

</details>

## b0.85 如何替代这段机制

b0.85 里，D8 和 Oswin 的对话会按剧情自动进行。

- 固定对白复用了部分旧话题；
- 后续剧情仍会检查你是否问过家族往事、故事或兔子，但从 b0.85 新开游戏时，固定对白不会把这些话题记为问过；
- 不能再打开原来的菜单自行提问、查看旧回答。

角色档案、背景资料和追加场景中也没有提供这套完整问答库。

## D11 实验室选择

想在 b0.7 里自己决定给谁注射，不论走哪条角色线，D8 都要选 `Support Benson` 让 Benson 留在宅邸。除 Sal 线外，D10 还要通过密码检定。D11 傍晚 Dave 刚回卧室、还没赴约时存档。第一次和 Oswin 谈完、夜里回房休息后读回这个档，选 `Visit the Vault.`。只有**本轮答对**[D11 可选金库](legacy-passwords.md)的密码，Oswin 才会让你选。

::: {.legacy-d11-choice-table .table-responsive}
| b0.7 选择 | 注射结果与 Dave 的隐藏分数变化 |
|---|---|
| `Inject me.` | Oswin 给 Dave 注射，分数不变 |
| `Inject him.` | Oswin 给自己注射，+1 |
| `Don't inject.` | 两人都不注射，+2 |
:::

如果还没在任何存档里完成这次会面，赴约前就不会出现去金库的选项，Oswin 会先给 Dave 注射，随后问 `Do you feel safe?`。以后选 `Stay here.` 或在金库选 `Give up`，他也会在注射后问同一个问题。这时选 `Yes.` 加 1 点，选 `No.` 不变，选 `I don't know.` 加 2 点。两套选择加的都是同一项分数，算上此前的选择，累计达到 3 点，Dave 当晚就不会听父亲的语音留言。角色线、字母线、奖牌和结局都不受影响。

如果 D8 选了 `Reveal Oz`，Benson 就会离开，D11 走到实验室时 Oswin 已死，两套选择都不会出现。

到了 b0.85，如果 Oswin 还活着，他会直接从背后给 Dave 注射，稍后才告诉他打的是生理盐水。两套菜单都已取消。

## 相关页面

- [旧版本线路档案](legacy-routes.md)
- [b0.85 版本主要变化](b085-changes.md)
