"""Install the reader bundles used by this edition, including lazy assets."""
from hashlib import sha256
from pathlib import Path
import json
import re


def bundles():
    folder = Path(__file__).resolve().parent / 'runtime'
    records = json.loads((folder / 'files.json').read_text(encoding='utf-8'))
    locations = sorted(name for name in records if name.startswith('locations.'))
    languages = ['zh'] if len(locations) == 1 else ['en', 'zh']
    version = sha256(b''.join((folder / n).read_bytes() for n in locations)).hexdigest()[:12]
    if locations != [f'locations.{version}.{lang}.json' for lang in languages]:
        raise ValueError('Reader locations do not match the edition')
    for filename, checksum in records.items():
        if not re.fullmatch(r'(?:(?:access|library(?:-home)?|shelf|feedback13|private13)\.[a-f0-9]{12}\.(?:js|css)|locations\.[a-f0-9]{12}\.(?:zh|en)\.json)', filename):
            raise ValueError(f'Invalid reader resource {filename}')
        data = (folder / filename).read_bytes()
        if sha256(data).hexdigest() != checksum or (
                not filename.startswith('locations.') and filename.split('.')[1] != checksum[:12]):
            raise ValueError(f'Rebuild reader resources for {filename}')
        yield filename, data


def install_assets(dest):
    urls = {}
    for filename, data in bundles():
        (dest / filename).write_bytes(data)
        stem, _, extension = filename.split('.', 2)
        urls[stem + '.' + extension] = '/assets/reader/' + filename
    for family in ('library', 'library-home'):
        if urls['shelf.js'] not in (dest / Path(urls[family + '.js']).name).read_text(encoding='utf-8'):
            raise ValueError('Missing bookmark manager reference')
    return urls


def theme(text):
    text, n = re.subn(r'^<link [^>]*class="quarto-color-scheme-extra"[^>]*>\n','',text,flags=re.M)
    if n != 2:
        raise ValueError('Check the generated theme stylesheets')
    text, n = re.subn(r"^ +document.querySelector\('link#[\w-]+\.quarto-color-scheme-extra'\).rel = 'disabled-stylesheet';\n",'',text,flags=re.M)
    if n != 2:
        raise ValueError('Check the generated theme stylesheets')
    # A disabled rel already has no effect. Reassigning it can cause a request.
    text = text.replace("stylesheet.rel = 'disabled-stylesheet';", "if (stylesheet.rel !== 'disabled-stylesheet') stylesheet.rel = 'disabled-stylesheet';")
    return text

def homepage(root, file, page):
    assets = Path(__file__).resolve().parent / 'home'
    dest = root / 'assets/home-fast'
    dest.mkdir(exist_ok=True)
    def resource(name, data):
        path = Path(name)
        filename = f'{path.stem}.{sha256(data).hexdigest()[:12]}{path.suffix}'
        (dest / filename).write_bytes(data)
        return filename

    # Both languages have identical CSS and fonts. Keep original styles and full
    # fonts on every non-home page. The OFL text stays beside the subset.
    for common in ('assets/pw-publication-v2a.css', 'assets/fonts/newsreader-latin-standard-normal.woff2',
                   'site_libs/bootstrap/bootstrap-icons.css', 'site_libs/bootstrap/bootstrap-icons.woff'):
        assert (root/common).read_bytes() == (root/'en'/common).read_bytes()
    icon_font = resource('icons.woff', (assets/'icons.woff').read_bytes())
    icon_css = resource('icons.css', (assets/'icons.css').read_text().replace('icons.woff', icon_font).encode())
    news = resource('newsreader.woff2', (assets/'newsreader.woff2').read_bytes())
    (dest / 'Newsreader-OFL.txt').write_bytes((assets / 'Newsreader-OFL.txt').read_bytes())
    pub = (root/'assets/pw-publication-v2a.css').read_text()
    assert pub.count('url(') == 1 and 'fonts/newsreader-latin-standard-normal.woff2' in pub
    pub_css = resource('publication.css', pub.replace('fonts/newsreader-latin-standard-normal.woff2',news).encode())

    assert (file.parent/'assets/home-scene/vault.webp').is_file()
    base = ('../' if file.parent.name == 'en' else '') + 'assets/home-fast/'
    for old, new in (('site_libs/bootstrap/bootstrap-icons.css', icon_css),
                     ('assets/pw-publication-v2a.css', pub_css)):
        assert page.count('href="'+old+'"') == 1
        page = page.replace('href="'+old+'"','href="'+base+new+'"')
    page, n = re.subn(r'(<link href="[^"]+" rel=")stylesheet(" [^>]*class="quarto-color-scheme quarto-color-alternate")',r'\1disabled-stylesheet\2',page)
    assert n == 2
    # Keep the light base. Bring in the alternate layer before paint only
    # for the same explicit/system dark preference as Quarto.
    marker = '<script id="quarto-search-options"'
    assert page.count(marker) == 1
    page = page.replace(marker,'''<link rel="preload" as="image" href="assets/home-scene/vault.webp" fetchpriority="high">
<script>
(() => {
  let pref = null;
  try { if (location.protocol !== 'file:') pref = localStorage.getItem('quarto-color-scheme'); } catch {}
  if (pref === 'alternate' || (pref === null && matchMedia('(prefers-color-scheme: dark)').matches)) {
    for (const link of document.querySelectorAll('link.quarto-color-alternate')) {
      link.setAttribute('blocking', 'render');
      link.rel = 'stylesheet';
    }
  }
})();
</script>
''' + marker)
    return theme(page)


def protect_return(text, is_home):
    marker="navigator.userAgent.indexOf('Safari') > 0 && navigator.userAgent.indexOf('Chrome') == -1"
    guard="document.readyState === 'complete' && window.scrollY === 0 && "
    if marker in text and guard not in text and 'window.scrollTo(0, 1);' in text:
        assert text.count(marker)==1
        text=text.replace(marker,guard+marker)
    return text


def paragraph_form(js):
    """Add paragraph drafts to the existing form without changing the report target."""
    def replace(source, before, after):
        if source.count(before) != 1:
            raise ValueError('Unexpected feedback form layout')
        return source.replace(before, after)

    attach = """  const place13=window.guideFeedback13?.({dialog,form,trigger,context,busy:()=>sending,
    open:info=>openDialog('feedback','',trigger,info)});
"""
    js = replace(js, '  function openDialog(mode, commentId, opener) {',
                 attach + '  function openDialog(mode, commentId, opener, info) {')
    js = replace(js, "    const key = mode === 'report' ? 'report:' + commentId : 'feedback';",
                 """    const key = mode === 'report' ? 'report:' + commentId : info ? 'paragraph:'+info.id : 'feedback';
    place13?.begin(info,mode==='report');""")
    js = replace(js, 'points(location.hash)', "points(active.mode==='report'?location.hash:place13?.hash()||'')")
    js = replace(js, 'pageHash: location.hash,', "pageHash: active.mode==='report'?location.hash:place13?.hash()||'',")
    js = replace(js, 'drafts.delete(active.key);', 'drafts.delete(active.key);place13?.clear();')
    return replace(js, '    dialog.showModal();', '    dialog.showModal();dialog.scrollTop=0;')
