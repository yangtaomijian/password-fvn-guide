"""Publish the standalone bilingual cast reader, with spoiler-safe search records."""
from hashlib import sha256
from html import escape
import json
from pathlib import Path
import sys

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


def validate(data):
    people = data['profiles']
    edges = {(key, r['id']) for key, p in people.items() for r in p['links'] if r['id'] in people}
    if len(people) != 14 or len(edges) != 172 or any((b,a) not in edges for a,b in edges):
        raise ValueError('Incomplete character relationships')
    for key, p in people.items():
        if len(set(r['id'] for r in p['links'])) != len(p['links']):
            raise ValueError('Duplicate relationship in '+key)
        gates = p['extra'] + [g for r in p['links'] for g in r['more']]
        if any(not all(g.get(k) for k in ('label','day','title','ref','body')) for g in gates):
            raise ValueError('Incomplete spoiler in '+key)
    for name, size, count in [('homeTopics',3,4), ('manorTopics',3,4), ('crewTopics',3,4),
                              ('comparisons',2,8), ('duet',2,8), ('friends',2,8)]:
        if len(data[name]) != count:
            raise ValueError('Topic count changed in '+name)
        for label, heading, *cards in data[name]:
            if not label or not heading or len(cards) != size or len({bool(c.get('route')) for c in cards}) != 1:
                raise ValueError('Invalid comparison or mixed spoiler levels in '+name)
            if not all(c.get('text') and c.get('ref') and c.get('title') for c in cards):
                raise ValueError('Incomplete comparison in '+name)

    def shape(o):
        if isinstance(o, dict):
            return {k: v if k == 'id' else shape(v) for k,v in o.items() if k != 'height'}
        if isinstance(o, list):
            return [shape(v) for v in o]
        if o is not None and (not isinstance(o,str) or '<' in o or '>' in o):
            raise ValueError('Expected plain text')
        return type(o).__name__
    return shape(data)


def index(folder, people, english, url):
    # Never pass profile text, sources or route names to the search engine.
    search = folder / 'search.json'
    rows = [r for r in json.loads(search.read_text()) if r['href'].split('#')[0] != PAGE]
    title = 'Character Profiles' if english else '人物志'
    def add(fragment, section, text):
        href = PAGE + fragment
        rows.append(dict(objectID=href, href=href, title=title, section=section, text=text,
                         crumbs=[title]))
    add('', '', 'Cast and relationships' if english else '角色资料与人物关系')
    add('#circle-1', 'Side by Side' if english else '人物对读',
        'Compare perspectives' if english else '对照不同人物的看法')
    for key,p in people.items():
        add('#'+key, p['short'], '人物关系' if not english else 'Relationships')
        rows[-1]['names'] = list(dict.fromkeys((p['short'], p['name'], p['name'].split()[0])))
    search.write_text(json.dumps(rows, ensure_ascii=False, separators=(',',':')))
    path = folder / 'sitemap.xml'
    xml = path.read_text()
    if f'<loc>{url}</loc>' not in xml:
        if xml.count('</urlset>') != 1:
            raise ValueError('Missing sitemap')
        path.write_text(xml.replace('</urlset>',f'  <url><loc>{url}</loc></url>\n</urlset>'))


def main():
    ASSETS.mkdir(exist_ok=True)
    css = (HERE / 'profiles.css').read_text()
    for marker,stem in [('SPRITE','characters'),('FATHER','david')]:
        sprite, = (SITE / 'assets/reader').glob(stem+'.*.svg')
        css = css.replace(marker, sprite.name)
    style = asset('profiles.css', css)
    # Reuse the same local search and alias rules, without the Quarto shell.
    reader = HERE.parent / 'reader'
    adapter = (SITE.parent / 'assets/pw-search.html').read_text()
    if adapter != (SITE.parent / 'site-en/assets/pw-search.html').read_text():
        raise ValueError('Check both search adapters before packaging profiles')
    core = adapter[adapter.index('  const normalize ='):adapter.index('  // The same pure retrieval')]
    lookup = asset('profile-lookup.js', (reader / 'search.js').read_text() + """
;(() => {
""" + core + """
  const en = document.documentElement.lang === 'en';
  const url = new URL('../search.json',location.href);
  let pending;
  window.castLookup = async raw => {
    pending ??= window.guide7.json(url).then(rows => prepare(rows,en))
      .catch(error => { pending = null; throw error; });
    const [docs,term] = await Promise.all([pending,window.guide7.resolveTerm(raw)]);
    return window.guide7.preferAffection(search(term,docs,en,true),term);
  };
})();
""")
    script = asset('profiles.js', (HERE / 'profiles.js').read_text() + '\n' +
                   (reader / 'profile-search.js').read_text().replace('LOOKUP_URL',lookup))
    previews = json.loads((HERE.parent / 'share-previews.json').read_text())['pages']
    layout = None
    for lang, prefix in [('zh',''), ('en','en/')]:
        data = json.loads((HERE / (lang+'.json')).read_text())
        structure = validate(data)
        if layout and structure != layout:
            raise ValueError('Character or spoiler layout differs between languages')
        layout = structure
        js = 'window.pwProfiles='+json.dumps(data, ensure_ascii=False, separators=(',',':'))+';\n'
        source = asset('profiles-'+lang+'.js', js)
        rel = prefix+PAGE
        folder = SITE / prefix
        url = BASE+rel
        meta = previews[rel]
        title, desc = escape(meta['title']), escape(meta['description'])
        brand = title.split(' – ')[-1]
        image = 'password-guide-en-def4d9f2d793.png' if prefix else 'password-guide-zh-13d38127a467.png'
        body = (HERE / (lang+'.html')).read_text()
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
{body}</body></html>
"""
        (SITE / rel).write_text(transform('pw', rel, html))
        index(folder, data['profiles'], bool(prefix), url)


if __name__ == '__main__':
    main()
