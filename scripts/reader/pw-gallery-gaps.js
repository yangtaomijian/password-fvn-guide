(() => {
  'use strict';
  const root = document.getElementById('pw-gallery-gaps');
  if (!root) return;
  root.addEventListener('gallery-layout', render);
  render();
  function render(){
  const extended=root.dataset.total==='101';
  const rows=extended ? 19 : 18;
  const chosen=new Set([...root.querySelectorAll('.pg-cell[aria-pressed="true"]')].map(b=>b.dataset.scene));
  const revealed=root.querySelector('.pg-toggle')?.checked || false;
  const trauma=root.querySelector('[data-gap-tab="trauma"]')?.getAttribute('aria-pressed')==='true';
  root.hidden=true;
  root.replaceChildren();
  const tab = document.getElementById('gallery-locator-tab');
  const row = document.getElementById('gallery-locator-row');
  const col = document.getElementById('gallery-locator-column');
  const go = document.getElementById('gallery-locator-go');
  const output = document.querySelector('#gallery-locator-root .gallery-location-output');
  const detail = output?.querySelector('.gallery-location-detail');
  if (!root || !root.hidden || !tab || !row || !col || !go || !detail) return;
  const en = document.documentElement.lang.startsWith('en');
  const t = (zh, english) => en ? english : zh;
  const tabs = [['memories','Memories',rows],['trauma','Trauma',7]];
  const dates = new Map();
  // The locator has already matched these cells to the full trigger index.
  // Read the existing trigger table only once. Do not keep a parallel list of conditions.
  const clues = new Map();
  for (const link of document.querySelectorAll('#gallery-trigger-index .gallery-trigger-group td:first-child a[href^="#gallery-"]')) {
    const id=link.getAttribute('href').slice(1);
    if (clues.has(id)) return;
    const field=link.closest('tr').cells[2].cloneNode(true);
    field.querySelectorAll('br').forEach(br=>br.replaceWith(' · '));
    clues.set(id,field.textContent.replace(/\s+/g,' ').trim());
  }
  for (const cell of document.querySelectorAll('.gallery-grid td[data-gallery-row]')) {
    const m = /^gallery-((memories|trauma)-r([1-9]\d*)-c([1-4]))$/.exec(cell.id);
    const stage = cell.querySelector('small')?.textContent.trim();
    const day = /^D([1-9]\d?)(?:\s*([A-GP])(?:\/[A-G])?(?: Redux)?|\s*\/\s*(D\d+))?$/.exec(stage);
    if (extended && cell.id === 'gallery-memories-r6-c3') {
      dates.set(m[1], {label:'—', post:false, scene:cell.querySelector('.gallery-scene-label').textContent,
        unlock:clues.get(cell.id), sort:999});
      continue;
    }
    if (!m || !day || dates.has(m[1]) || Number(m[3]) > (m[2] === 'memories' ? rows : 7)) return;
    // The six post-ending slots restart at D1. Keep them after the regular days.
    const post = day[2] === 'P';
    const label = 'D'+day[1]+(day[3] ? '/'+day[3] : '')+(post ? '*' : '');
    const scene=cell.querySelector('.gallery-scene-label')?.textContent.trim();
    const clue=clues.get(cell.id);
    if (!scene || !clue || (clue!==stage && !clue.startsWith(stage+' · '))) return;
    const route=stage.match(/^D\d+\s*([A-GP](?:\/[A-G])?(?: Redux)?)$/)?.[1];
    const unlock=[route && 'Path '+route,clue.slice(stage.length).replace(/^ · /,'')].filter(Boolean).join(' · ');
    dates.set(m[1], {label, post, scene, unlock, sort:Number(day[1]) + (post ? 100 : 0)});
  }
  if(dates.size !== (extended?101:100)) return;
  const el = (tag,cls,text) => {
    const e = document.createElement(tag);
    e.className = 'pg-'+cls;
    if (text) e.textContent=text;
    return e;
  };
  const btn = (cls,text,fn) => {
    const b=el('button',cls,text);
    b.type='button';
    b.addEventListener('click',fn);
    return b;
  };
  const press=(b,v)=>b.setAttribute('aria-pressed',String(v));
  const summary=el('summary','title',t('查找缺少的 CG','Find missing CGs'));
  const sub=el('span','count');
  summary.append(sub);
  root.append(summary);
  const selected=new Map(), items=[], groups=[];
  const panel=el('div','panel'), left=el('div','left'), right=el('div','right');
  const intro=el('div','intro',t('记不清空格的位置时，可以显示场景名，搜索旁边已解锁的画面。','If you’re unsure where a gap is, show scene names and search for an image next to it.'));
  const reveal=el('label','show');
  const toggle=el('input','toggle');
  toggle.type='checkbox';
  toggle.autocomplete='off';
  reveal.append(toggle,t('显示场景名和获取条件（含剧透）','Show scene names and unlock requirements (spoilers)'));
  const finder=el('div','finder');
  const query=el('input','query');
  query.type='search';
  query.autocomplete='off';
  query.placeholder=t('搜索角色或场景，如「泳池」','Search this tab, e.g. pool');
  query.setAttribute('aria-label',query.placeholder);
  const hit=el('span','hit');
  hit.setAttribute('role','status');
  let current=0;
  const next=btn('next',t('下一处','Next'),()=>findScene(current+1));
  finder.append(query,hit,next);
  finder.hidden=true;
  function findScene(index=0){
    const board=groups.find(g=>!g.board.hidden).board;
    const terms=query.value.toLowerCase().trim().split(/\s+/);
    const matches=items.filter(x=>!finder.hidden && terms[0] && board.contains(x.button) &&
      terms.every(term=>x.day.scene.toLowerCase().includes(term)));
    current=index%Math.max(1,matches.length);
    const active=matches[current]?.button;
    for (const x of items) x.button.classList.toggle('pg-match',x.button===active);
    hit.textContent=!terms[0]?'':active?(current+1)+'/'+matches.length:t('未找到','No match');
    next.hidden=matches.length<2;
    if (active) {
      const box=active.getBoundingClientRect();
      board.scrollTop+=box.top+box.height/2-board.getBoundingClientRect().top-board.clientHeight/2;
    }
  }
  query.addEventListener('input',()=>findScene());
  query.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.isComposing){e.preventDefault();findScene(current+1);}
  });
  toggle.addEventListener('change',()=>{
    finder.hidden=!toggle.checked;
    if (finder.hidden) query.value='';
    for(const x of items)x.expanded=false;
    paint();
    findScene();
  });
  const switches=el('div','switches');
  const toolbar=el('div','toolbar');
  const status=el('strong','status');
  status.setAttribute('aria-live','polite');
  const result=el('div','results');
  const empty=el('div','empty',t('按剧情日期排列','In story order'));
  const clear=btn('clear',t('全部清空','Clear all'),()=>{
    selected.clear();
    for(const x of items)x.expanded=false;
    paint();
    groups.find(g=>!g.board.hidden).button.focus();
  });
  const tip=el('div','tip',t('同一天的场景可能分属不同路线，行列链接中的对白含剧透。','Scenes on the same day may require different routes. The dialogue linked from each slot contains spoilers.'));
  const postNote=el('div','tip',t('* 这条路线在结局后重新从 D1 计日。','* On this route, the day count restarts at D1 after an ending.'));
  const lastNote=el('div','tip',extended
    ? t('Trauma 最后一格还需要 Memories 前 48 张，包括目前没有常规解锁方法的 Dean 额外画面。','The final Trauma slot requires the first 48 Memories images, including the extra Dean image with no known story unlock.')
    : t('解锁 Trauma 最后一格还需集齐 Memories 前 47 张。','The last Trauma slot also requires the first 47 images in Memories.'));
  const position=item=>t('第 '+item.r+' 行第 '+item.c+' 列','Row '+item.r+', column '+item.c);
  for(const [key,name,rows] of tabs) {
    const board=el('div','board');
    board.setAttribute('role','group');
    board.setAttribute('aria-label',name);
    const button=btn('switch',name,()=>{
      for(const g of groups) {
        g.board.hidden=g.board!==board;
        press(g.button,g.board===board);
      }
      findScene();
    });
    button.dataset.gapTab=key;
    board.hidden=key!==(trauma?'trauma':'memories');
    press(button,!board.hidden);
    switches.append(button);
    groups.push({button,board,key,name});
    const head=el('div','line');
    head.classList.add('pg-head');
    head.append(...[t('行','Row'),1,2,3,4].map(x=>el('span','axis',String(x))));
    board.append(head);
    for(let r=1;r<=rows;r++){
      const line=el('div','line');
      line.append(el('span','axis',String(r)));
      for(let c=1;c<=4;c++){
        const id=key+'-r'+r+'-c'+c;
        if (key==='memories' && r===19 && c>1) continue;
        const item={id,key,name,r,c,day:dates.get(id),order:items.length};
        const button=btn('cell','',()=>{
          item.expanded=false;
          if(!selected.delete(id))selected.set(id,item);
          paint();
        });
        button.dataset.gap=id;
        button.dataset.scene=document.getElementById('gallery-'+id).dataset.scene;
        if (chosen.has(button.dataset.scene)) selected.set(id,item);
        button.setAttribute('aria-label',name+' · '+position(item));
        item.button=button;
        items.push(item);
        line.append(button);
      }
      board.append(line);
    }
    left.append(board);
  }
  left.prepend(switches,finder);
  toolbar.append(status,clear);
  right.append(toolbar,empty,result,postNote,lastNote,tip);
  panel.append(left,right);
  root.append(intro,reveal,panel);
  function choose(item,link,event){
    if(event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
    event.preventDefault();
    tab.value=item.name;
    tab.dispatchEvent(new Event('change',{bubbles:true}));
    row.value=String(item.r);
    col.value=String(item.c);
    go.click();
    const back=btn('back',t('返回所选 CG','Back to selected slots'),()=>{
      root.open=true;
      const dest=link.isConnected?link:summary;
      dest.focus({preventScroll:true});
      dest.scrollIntoView({block:'center'});
    });
    detail.append(back);
    output.tabIndex=-1;
    output.focus({preventScroll:true});
    output.scrollIntoView({block:'center'});
  }
  function paint(){
    sub.textContent=selected.size?' · '+selected.size:'';
    status.textContent=t('已选 '+selected.size+' 格',selected.size+' selected');
    for(const g of groups){
      const count=[...selected.values()].filter(x=>x.key===g.key).length;
      g.button.textContent=g.name+(count?' ('+count+')':'');
    }
    for(const x of items){
      const caption=toggle.checked?x.day.scene.replace(/^D\d+ /,''):x.day.label;
      const text=(selected.has(x.id)?'✓ ':'')+caption;
      if (x.button.textContent!==text) x.button.textContent=text;
      x.button.setAttribute('aria-label',x.name+' · '+position(x)+' · '+caption);
      press(x.button,selected.has(x.id));
    }
    empty.hidden=!!selected.size;
    clear.hidden=tip.hidden=!selected.size;
    const list=[...selected.values()].sort((a,b)=>a.day.sort-b.day.sort||a.order-b.order);
    postNote.hidden=!list.some(item=>item.day.post);
    lastNote.hidden=!selected.has('trauma-r7-c4');
    result.replaceChildren(...list.map((item,index)=>{
      const line=el('div','entry');
      const info=el('div','info');
      const header=el('div','header');
      const link=el('a','link');
      link.href='?slots='+(extended?101:100)+'&tab='+item.key+'&row='+item.r+'&col='+item.c+'#gallery-locator-root';
      const label=item.name+' · '+position(item);
      link.setAttribute('aria-label',item.day.label+' · '+label+t('，查看详情（含剧透）',', view details (spoilers)'));
      link.textContent=item.name+' · '+t(item.r+' 行 '+item.c+' 列','R'+item.r+' C'+item.c);
      header.append(el('span','day',item.day.label),link);
      const notes=el('div','notes');
      const condition=el('div','condition',item.day.unlock ||
        t('索引里只有日期，附近的对白见行列链接。','Only the day is listed here. The slot links to the surrounding dialogue.'));
      notes.append(el('strong','scene',item.day.scene),condition);
      const show=btn('single',t('查看条件（含剧透）','Show requirements (spoilers)'),()=>{
        item.expanded=!item.expanded;
        renderNotes();
      });
      function renderNotes(){
        notes.hidden=!toggle.checked&&!item.expanded;
        show.hidden=toggle.checked;
        show.setAttribute('aria-expanded',String(!notes.hidden));
        show.textContent=notes.hidden?t('查看条件（含剧透）','Show requirements (spoilers)'):t('收起条件','Hide requirements');
      }
      renderNotes();
      info.append(header,show,notes);
      link.addEventListener('click',e=>choose(item,link,e));
      const remove=btn('remove','×',()=>{
        selected.delete(item.id);
        paint();
        (result.children[Math.min(index,result.children.length-1)]?.querySelector('.pg-remove') || groups.find(g=>!g.board.hidden).button).focus();
      });
      remove.setAttribute('aria-label',t('移除 ','Remove ')+label);
      line.append(info,remove);
      return line;
    }));
  }
  toggle.checked=revealed;
  finder.hidden=!revealed;
  query.value='';
  paint();
  root.hidden=false;
  }
})();
