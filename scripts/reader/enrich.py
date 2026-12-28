"""Build supplementary section results without requesting five pages on each search."""
from html.parser import HTMLParser
from pathlib import Path
import json

class Element:
    def __init__(self, tag, attrs=None, parent=None):
        self.tag = tag
        self.attrs = dict(attrs or [])
        self.parent = parent
        self.children = []
        self.classes = (self.attrs.get('class') or '').split()
        self.id = self.attrs.get('id')

    def closest(self, test):
        p = self
        while p and not test(p):
            p = p.parent
        return p

    def elements(self):
        for node in self.children:
            if isinstance(node, Element):
                yield node
                yield from node.elements()

    def text(self, skip=()):
        return ''.join(n if isinstance(n, str) else n.text(skip)
                       for n in self.children if n not in skip)

class Document(HTMLParser):
    def __init__(self, filename):
        super().__init__()
        self.root = self.current = Element('document')
        self.feed(filename.read_text(encoding='utf8'))
        self.close()

    def handle_starttag(self, tag, attrs):
        element = Element(tag, attrs, self.current)
        self.current.children.append(element)
        if tag not in 'area base br col embed hr img input link meta param source track wbr'.split():
            self.current = element

    def handle_endtag(self, tag):
        node = self.current.closest(lambda el: el.tag == tag)
        if node:
            self.current = node.parent

    def handle_data(self, data):
        self.current.children.append(data)

def enrich(directory):
    target = directory / 'search.json'
    records = json.loads(target.read_text(encoding='utf8'))
    remove, add = set(), []
    for path in ('mechanics/affection.html', 'mechanics/affection-differences.html',
                 'collectibles/medals.html', 'collectibles/compendium.html', 'extras/easter-eggs.html'):
        rows = {r['href']:r for r in records if r['href'].split('#')[0] == path}
        page = list(Document(directory / path).root.elements())
        ids = {e.id:e for e in page if e.id}
        for pane in page:
            if 'tab-pane' not in pane.classes or 'tab-content' not in pane.parent.classes:
                continue
            group = pane.closest(lambda el:'panel-tabset' in el.classes)
            if not group or not pane.id:
                continue
            section = group.closest(lambda el:el.tag == 'section')
            original = rows.get(path + '#' + (section.id or '')) if section else None
            label = next((el for el in group.elements() if el.attrs.get('role') == 'tab' and
                          (el.attrs.get('data-bs-target') or el.attrs.get('href')) == '#' + pane.id), None)
            if original and label:
                remove.add(original['href'])
                add.append(dict(original, href=path+'#'+pane.id,
                                section=original['section']+' · '+label.text().strip(), text=pane.text()))
        if path.startswith('mechanics/'):
            continue
        for href, row in rows.items():
            section = ids.get(href.partition('#')[2])
            if not section:
                continue
            children = [el for el in section.elements() if
                        (el.tag == 'section' and 'level3' in el.classes) or
                        (el.tag == 'details' and (el.id or '').startswith('medal-'))]
            if not children:
                continue
            remove.add(href)
            add.append(dict(row, text=section.text(children)))
            for child in children:
                heading = next((el for el in child.elements() if el.tag in ('h3','summary')), None)
                if heading and child.id:
                    add.append(dict(row, href=path+'#'+child.id, section=heading.text().strip(), text=child.text()))
    result = [r for r in records if r['href'] not in remove] + add
    if not add:
        raise ValueError('Missing supplementary search sections')
    for row in result:
        if row['href'].split('#')[0] == 'guide/password-hints.html':
            row['text'] = ''
    target.write_text(json.dumps(result, ensure_ascii=False, separators=(',',':')), encoding='utf8')
