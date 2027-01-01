const FOLIO = (() => {
  const english = document.documentElement.lang === 'en';
  /* SEARCH_GUARD */

  async function guide() {
    const url = new URL('../search.json', location.href);
    const response = await fetch(url);
    if (!response.ok) throw Error('Guide index unavailable');
    const records = (await response.json()).filter(r => r.href.split('#')[0] !== 'guide/profiles.html');
    return prepare(records, english).map(r => ({
      href: new URL(r.href, url).href, title:r.title, section:r.section || '',
      text: r.protectedHint || r.protectedArchive ? r.date : r.text
    }));
  }

  // Preserve the pair selected in bookmarks from both earlier editions.
  const guests = ['dave','roswell','orlando','tyson','hoss','dean','sal'];
  const manor = ['oswin','benson','thanatos'];
  const crew = ['memphis','dominic','jack'];
  const pairs = (cast, peers) => [
    [cast[0],cast[1]],[cast[0],cast[2]],[cast[1],cast[2]],
    ...cast.flatMap(k => peers.map(peer => [k,peer]))
  ];
  const topics = {
    circle:['tyson','hoss','orlando','roswell','dean','sal'].map(k => ['dave',k]),
    duet:[['orlando','roswell']], friends:[['tyson','hoss']], pair:[['dean','sal']],
    manor:pairs(manor,guests), crew:pairs(crew,[...manor,...guests]), home:[['david','dave']]
  };
  function legacy(hash) {
    let [,who,peer] = /^(?:versus-)?([a-z]+)(?:-([a-z]+))?$/.exec(hash) || [];
    const [,group,n] = /^(circle|duet|friends|pair|manor|crew|home)-(\d+)$/.exec(hash) || [];
    if (group) {
      const index = Number(n) - (group==='manor' || group==='crew' ? 5 : 1);
      [who,peer] = topics[group][index] || topics[group][0];
    }
    if (!Object.hasOwn(DATA,who)) return hash;
    if (!peer) return hash;
    if (peer === 'carol' || peer === 'family') peer = who+'-f0';
    if (peer === 'hoyt') peer = who+'-f1';
    const row = DATA[who].find(r => r.other === peer);
    return row ? who+'/r'+row.id+'/'+peer : who;
  }
  const old = new URL(location.href);
  if (old.searchParams.has('with')) {
    old.hash = legacy(old.hash.slice(1)+'-'+old.searchParams.get('with'));
    old.searchParams.delete('with');
    history.replaceState(null,'',old);
  }
  return {site:'pw', home:'../index.html', lang:english?'en':'zh',
          other:english?'../../guide/profiles.html':'../en/guide/profiles.html', guide, legacy};
})();
