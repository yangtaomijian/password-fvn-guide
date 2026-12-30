// Both b0.85 layouts have four columns. Keep the original table and deep
// links usable without JS, and derive the extra slot from a single insertion.
(() => {
  'use strict';
  const root = document.querySelector('#pw-gallery-gaps');
  const grid = document.querySelector('#gallery-memories tbody');
  const dean = document.querySelector('#gallery-trigger-index a[href="#gallery-memories-r6-c2"]');
  if (!root || !grid || !dean) return;
  const en = document.documentElement.lang.startsWith('en');
  const cells = [...grid.querySelectorAll('tr > td:not(:first-child)')];
  const links = new Map([...document.querySelectorAll('#gallery-trigger-index a[href^="#gallery-memories-r"]')]
    .map(a => [a.hash.slice(1), a]));
  const id = i => 'gallery-memories-r'+(1+Math.floor(i/4))+'-c'+(1+i%4);
  const entries = cells.map((cell,i) => ({cell, link:links.get(id(i))}));
  entries.forEach(({cell},i)=>cell.dataset.scene=id(i));
  document.querySelectorAll("#gallery-trauma tbody tr > td:not(:first-child)").forEach((cell,i)=>cell.dataset.scene="trauma-"+i);
  if (entries.length !== 72 || entries.some(x=>!x.link)) return;

  const extra = document.createElement('td');
  extra.dataset.scene="deanlove";
  const name = en ? 'Dean’s D19 kiss' : 'D19 Dean 约会后的接吻';
  const stage = en ? 'No known unlock' : '解锁方式不明';
  extra.innerHTML = '<span class="gallery-scene-label"></span><br><small></small>';
  extra.firstChild.textContent = name;
  extra.lastChild.textContent = stage;
  const detail = document.createElement('tr');
  detail.innerHTML = '<td><a></a><br><small></small></td><td></td><td></td><td></td>';
  const link = detail.querySelector('a');
  link.textContent = name;
  detail.cells[1].textContent = en ? 'Yes' : '是';
  detail.cells[2].append(stage,document.createElement('br'),en
    ? 'There’s no known way to unlock this image in normal b0.85 play. Without it, the last Trauma slot stays locked.'
    : 'b0.85 普通剧情里还没找到这张图的解锁方法，缺了它也打不开 Trauma 最后一格。');
  detail.cells[3].textContent = '—';
  const last = document.createElement('tr');
  last.insertCell().textContent = '19';
  const control = document.createElement('div');
  control.className = 'pg-layout';
  control.setAttribute('role','group');
  const title = en ? 'Gallery total' : '画廊总数';
  control.setAttribute('aria-label',title);
  control.append(title);
  root.before(control);
  const url = new URL(location.href);
  // Links created before the selector existed always used the 100-slot order.
  const legacy = ['row','pick','cg'].some(k=>url.searchParams.has(k)) || /^#gallery-memories-r/.test(url.hash);
  function restoreFragments() {
    document.querySelectorAll('#gallery-trigger-index td:first-child a').forEach(a=>{
      if (!a.hash.startsWith('#gallery-')) return;
      a.classList.add('no-external');
      a.setAttribute('href',a.hash);
    });
  }
  window.addEventListener('load',restoreFragments,{once:true});
  function setLayout(total, initial=false) {
    if (root.dataset.total === total) return;
    const extended = total === '101';
    const order = entries.slice();
    if (extended) {
      order.splice(22,0,{cell:extra,link});
      grid.append(last);
      dean.closest('tr').after(detail);
    } else {
      last.remove();
      extra.remove();
      detail.remove();
    }
    order.forEach(({cell,link},i)=>{
      const row = 1+Math.floor(i/4), col = 1+i%4;
      grid.rows[row-1].append(cell);
      cell.id = id(i);
      link.setAttribute('href','#'+cell.id);
      link.parentElement.querySelector('small').textContent = en
        ? 'Memories · row '+row+', column '+col
        : 'Memories · 第 '+row+' 行第 '+col+' 列';
    });
    // Quarto may rewrite in-page fragments to absolute links after DOMContentLoaded.
    restoreFragments();
    root.dataset.total = total;
    for (const b of control.querySelectorAll('button')) b.setAttribute('aria-pressed',String(b.value===total));
    if (!initial) {
      const current = new URL(location.href);
      current.searchParams.set('slots',total);
      for (const key of ['tab','row','col','cg','pick','q']) current.searchParams.delete(key);
      current.hash = '';
      history.replaceState(history.state,'',current);
      root.dispatchEvent(new Event('gallery-layout'));
    }
  }
  for (const total of ['100','101']) {
    const b = document.createElement('button');
    b.type='button';
    b.textContent=b.value=total;
    b.addEventListener('click',()=>setLayout(total));
    control.append(b);
  }
  window.addEventListener('hashchange',()=>{
    if (!location.hash.startsWith('#gallery-memories-r')) return;
    const current = new URL(location.href);
    current.searchParams.set('slots',root.dataset.total);
    history.replaceState(history.state,'',current);
  });
  const value = url.searchParams.get('slots');
  const defaultTotal = en && !legacy ? '101' : '100';
  setLayout(['100','101'].includes(value) ? value : defaultTotal, true);
})();
