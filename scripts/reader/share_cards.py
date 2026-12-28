from html import escape, unescape
from pathlib import Path
import re

META = re.compile(r'^<meta (?:name|property)="((?:twitter|og):[^"]+)" content="([^"]*)">\n?', re.M)
DW_IMAGE = ()
ALT = {'pw': ('《Password》非官方中文攻略。角色在金库门前托腮思考。', 'Unofficial Password guide. A character rests his chin on his hand in front of a vault door.')}
SUMMARIES = {('pw', 'extras/easter-eggs.html'): ('按场景查找《Password》b0.85 的彩蛋与可选输入。页面涉及隐藏内容。',
                                     'Find optional inputs and Easter eggs by '
                                     'scene in Password b0.85. This page '
                                     'covers hidden content.'),
 ('pw', 'guide/password-hints.html'): ('按进度查找密码提示，逐级展开线索，想自己解谜时可以随时停下。',
                                       'Find the password check you are on and '
                                       'reveal hints one step at a time. Stop '
                                       'as soon as you have enough to solve '
                                       'it.'),
 ('pw', 'index.html'): ('《Password》b0.85 非官方中文攻略。查找角色路线、密码提示、奖牌、画廊和版本差异。',
                        'An unofficial guide to Password b0.85 with character '
                        'routes, tiered password hints, medals, gallery '
                        'entries and version differences.'),
 ('pw', 'mechanics/affection-differences.html'): ('按角色查看好感度相关的前置选择、剧情差分和关系走向。',
                                                  'Compare choices, story '
                                                  'variations and relationship '
                                                  'outcomes across the six '
                                                  'character routes.'),
 ('pw', 'mechanics/medal-persistence.html'): ('查阅奖牌进度的保存方式、后记更新规则和最终检定条件。',
                                              'Check how medals are saved, how '
                                              'the Compendium updates and when '
                                              'the final medal check takes '
                                              'place.'),
 ('pw', 'versions/legacy-mechanics.html'): ('对照 b0.7 与 b0.85，查看旧版流程和输入机制的变化。',
                                            'Compare progression and input '
                                            'mechanics in b0.7 and b0.85.'),
 ('pw', 'versions/legacy-passwords.html'): ('查看 b0.7 旧版金库的输入规则，以及 b0.85 '
                                            '中已移除的内容。',
                                            'Check Vault input rules in b0.7 '
                                            'and see which checks were removed '
                                            'in b0.85.')}
SHORT_KT = {}

def copy_for(k, page, en, title, desc):
    if (k,page) in SUMMARIES:
        desc = SUMMARIES[k,page][en]
    if page == 'discussions.html':
        desc = ('Browse player discussions and reply on the original guide page. Comments may contain spoilers.'
                if en else '浏览玩家讨论，回到对应攻略页阅读和回复。留言可能涉及后续剧情。')
    if page == 'index.html':
        return title, desc
    if k == 'pw':
        topic = title.split(' – Password ')[0]
        title = topic + ' – Password b0.85'
    return title, desc


def transform(k, rel, html):
    """Return HTML with only the share tags replaced. Keep excluded pages byte-identical."""
    head, sep, rest = html.partition('</head>')
    if not sep or 'property="og:title"' not in head or 'noindex' in head.lower():
        return html
    fields = META.findall(head)
    old = {key:unescape(value) for key,value in fields}
    assert len(old)==len(fields), (k,rel,'duplicate social field')
    en = rel.startswith('en/')
    page = rel.removeprefix('en/')
    title, desc = copy_for(k,page,en,old['og:title'],old['og:description'])
    image = DW_IMAGE[en] if k=='dw' else old['og:image']
    if 'og:image' in old:
        assert old['og:image']==old['twitter:image']==image
    alt = ALT[k][en] if k in ALT else old['og:image:alt']
    values = {
        'og:type':'website', 'og:url':old['og:url'],
        'og:site_name':old.get('og:site_name') or ('My Time at Etheria · Official FINAL' if en else '我的艾瑟瑞尔时光 · 全汉化版'),
        'og:locale':'en_US' if en else 'zh_CN',
        'og:title':title, 'og:description':desc, 'og:image':image,
        'og:image:type':'image/png', 'og:image:width':'1200', 'og:image:height':'630', 'og:image:alt':alt,
        'twitter:card':'summary_large_image', 'twitter:title':title, 'twitter:description':desc,
        'twitter:image':image, 'twitter:image:alt':alt,
    }
    for name in sorted(old.keys()-values.keys()):
        assert name in ('og:locale:alternate','twitter:image-width','twitter:image-height')
        values[name] = old[name]
    block = []
    for key,value in values.items():
        attr = 'property' if key.startswith('og:') else 'name'
        block.append(f'<meta {attr}="{key}" content="{escape(value,quote=True)}">\n')
    at = META.search(head).start()
    return head[:at] + ''.join(block) + META.sub('',head[at:]) + sep + rest
