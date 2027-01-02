"""Build the bilingual profile reader and its full-text site search records."""
from hashlib import sha256
from html import escape
import json
from pathlib import Path
import sys
from xml.etree import ElementTree as ET

HERE = Path(__file__).resolve().parent
SITE = HERE.parents[1] / '_site'
ASSETS = SITE / 'assets/profiles'
BASE = 'https://password.carambi.com/'
PAGE = 'guide/profiles.html'
sys.path.insert(0, str(HERE.parent))
from reader.share_cards import transform


def asset(name, data):
    content = data.encode('utf8')
    stem, ext = name.rsplit('.', 1)
    filename = f'{stem}.{sha256(content).hexdigest()[:12]}.{ext}'
    (ASSETS / filename).write_bytes(content)
    return '/assets/profiles/' + filename


def portraits():
    # Reuse the comment badges and their viewBoxes, preserving the pixel grid.
    sprite, = (SITE / 'assets/reader').glob('characters.*.svg')
    father, = (SITE / 'assets/reader').glob('david.*.svg')
    result = {'david': '/assets/reader/' + father.name}
    ET.register_namespace('', 'http://www.w3.org/2000/svg')
    for svg in ET.parse(sprite).getroot():
        key = svg.attrib.pop('id')
        for a in ('x', 'y', 'width', 'height'):
            svg.attrib.pop(a, None)
        svg.set('shape-rendering', 'crispEdges')
        result[key] = asset(key + '.svg', ET.tostring(svg, encoding='unicode'))
    return result


def validate(data, art, english):
    people = data['profiles']
    if len(people) != 14 or set(art) != set(people):
        raise ValueError('Incomplete cast or badges')
    edges, layout = set(), {}
    for key, person in people.items():
        head = person['head']
        if len(head) != 7 or not all(head[i] for i in (0,2,3,4,5)) or not data['names'][key]:
            raise ValueError('Incomplete card in '+key)
        layout[key] = []
        for i, row in enumerate(person['rows']):
            if row['id'] != i or not all(row[k] for k in ('title','body','src','sec')):
                raise ValueError('Incomplete passage in '+key)
            other = row.get('other')
            if bool(other) != (row['sec'] == ('Relationships' if english else '人际关系')):
                raise ValueError('Invalid relationship section in '+key)
            if other:
                if not data['names'].get(other):
                    raise ValueError('Missing name for '+other)
                if other in people:
                    edges.add((key,other))
            layout[key].append(other)
    if len(edges) != 172 or any((b,a) not in edges for a,b in edges):
        raise ValueError('Incomplete character relationships')
    if any(c in json.dumps(data,ensure_ascii=False) for c in '<>'):
        raise ValueError('Expected plain text')
    return layout


def index(folder, data, english, url):
    search = folder / 'search.json'
    rows = [r for r in json.loads(search.read_text()) if r['href'].split('#')[0] != PAGE]
    title = 'Character Profiles' if english else '人物志'
    def add(fragment, section, *text):
        href = PAGE + fragment
        rows.append(dict(objectID=href, href=href, title=title, section=section,
                         text=' '.join(filter(None, text)), crumbs=[title]))
    add('', '', 'Cast and relationships' if english else '角色资料与人物关系')
    for key, p in data['profiles'].items():
        short = data['names'][key]
        _, alias, lead, ref, facts, name, note = p['head']
        add('#'+key, name, lead, alias, ' '.join(' '.join(pair) for pair in facts), note, ref)
        rows[-1]['names'] = list(dict.fromkeys(filter(None, (short, name, alias, name.split()[0]))))
        for row in p['rows']:
            fragment = f"#{key}/r{row['id']}"
            if row.get('other'):
                fragment += '/' + row['other']
            section = ' · '.join([short, row['sec'], row['title']])
            add(fragment, section, row['opt'], row['body'], row['src'], name, alias)
    search.write_text(json.dumps(rows, ensure_ascii=False, separators=(',',':')))
    path = folder / 'sitemap.xml'
    xml = path.read_text()
    if f'<loc>{url}</loc>' not in xml:
        if xml.count('</urlset>') != 1:
            raise ValueError('Missing sitemap')
        path.write_text(xml.replace('</urlset>',f'  <url><loc>{url}</loc></url>\\n</urlset>'))


def js(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(',',':')).replace('<', r'\\u003c')


def main():
    ASSETS.mkdir(exist_ok=True)
    art = portraits()
    style = asset('profiles.css', (HERE / 'style.css').read_text()+'\n'+(HERE / 'profiles.css').read_text())
    adapter = (SITE.parent / 'assets/pw-search.html').read_text()
    if adapter != (SITE.parent / 'site-en/assets/pw-search.html').read_text():
        raise ValueError('Check both search adapters before packaging profiles')
    core = adapter[adapter.index('  const normalize ='):adapter.index('  // Only these explicitly reviewed')]
    bridge = (HERE / 'profiles.js').read_text().replace('/* SEARCH_GUARD */', core)
    script = asset('profiles.js', bridge+'\n'+(HERE / 'reader.js').read_text())
    previews = json.loads((HERE.parent / 'share-previews.json').read_text())['pages']
    layout = None
    for lang, prefix in [('zh',''), ('en','en/')]:
        data = json.loads((HERE / (lang+'.json')).read_text())
        structure = validate(data, art, bool(prefix))
        if layout and structure != layout:
            raise ValueError('Character or relationship layout differs between languages')
        layout = structure
        rows = {k:p['rows'] for k,p in data['profiles'].items()}
        head = {k:p['head'] for k,p in data['profiles'].items()}
        bundle = 'const [DATA,NAMES,HEAD]='+js([rows, data['names'], head])+';\n'
        bundle += 'const [SITE,VERSION,ART]='+js(['Password', data['version'], art])+';\n'
        source = asset('profiles-'+lang+'.js', bundle)
        rel = prefix+PAGE
        folder = SITE / prefix
        locale = SITE.parent / 'site-en' if prefix else SITE.parent
        analytics = (locale / 'assets/cloudflare-web-analytics.html').read_text().strip()
        url = BASE+rel
        meta = previews[rel]
        title, desc = escape(meta['title']), escape(meta['description'])
        brand = title.split(' – ')[-1]
        image = 'password-guide-en-def4d9f2d793.png' if prefix else 'password-guide-zh-13d38127a467.png'
        body = (HERE / 'layout.html').read_text().replace(
            '<div id="app"></div>', f'<div id="app"><h1>{title.split(" – ")[0]}</h1></div>')
        body += (HERE / (lang+'.html')).read_text()
        html = f"""<!doctype html>
<html lang="{'en' if prefix else 'zh-CN'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="zh-CN" href="{BASE}{PAGE}">
<link rel="alternate" hreflang="en" href="{BASE}en/{PAGE}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:site_name" content="{brand}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{BASE}{prefix}assets/social/{image}">
<meta name="twitter:image" content="{BASE}{prefix}assets/social/{image}">
<link rel="icon" href="../assets/favicon.svg">
<link rel="stylesheet" href="{style}">
<script defer src="{source}"></script>
<script defer src="{script}"></script>
</head>
<body>
{body}
<template id="pw-analytics">{analytics}</template>
<script>
if (location.origin === '{BASE.rstrip("/")}' && !document.querySelector('script[data-cf-beacon]')) {{
  const template = document.getElementById('pw-analytics');
  document.head.append(document.importNode(template.content, true));
}}
</script>
</body></html>
"""
        (SITE / rel).write_text(transform('pw', rel, html))
        index(folder, data, bool(prefix), url)


if __name__ == '__main__':
    main()
    import folio_feedback
    folio_feedback.install(SITE)
