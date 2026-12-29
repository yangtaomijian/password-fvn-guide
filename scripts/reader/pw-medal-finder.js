(() => {
  'use strict';
  const box = document.getElementById('pw-medal-finder');
  if (!box || box.children.length) return;
  const en = document.documentElement.lang.startsWith('en');
  const tr = (zh, english) => en ? english : zh;
  const list = [
    ['Aries','白羊座','A','D23'],
    ['Taurus','金牛座','AB','D16'],
    ['Gemini','双子座','B','D25'],
    ['Cancer','巨蟹座','Roswell','D9'],
    ['Leo','狮子座','AB','D22'],
    ['Virgo','处女座','A','end'],
    ['Libra','天秤座','Hoss','D16'],
    ['Scorpio','天蝎座','A','D24'],
    ['Sagittarius','射手座','B','end'],
    ['Capricorn','摩羯座','Sal','D9'],
    ['Aquarius','水瓶座','AB','D16'],
    ['Pisces','双鱼座','Dean','D9']
  ];
  const anchors = list.map(([name]) => document.getElementById('medal-' + name.toLowerCase()));
  if (!anchors.every(d => d?.matches('details') && d.querySelector('summary'))) return;
  const node = (tag,cls,text) => {
    const e = document.createElement(tag);
    if (cls) e.className = 'pm-' + cls;
    if (text) e.textContent = text;
    return e;
  };
  const link = (title,url) => {
    const a = node('a','link',title);
    a.href = url;
    return a;
  };
  const line = node('div','line');
  const label = node('strong','title',tr('奖牌查漏','Missing medals'));
  const button = (style,text) => {
    const el=node('button',style,text);
    el.type='button';
    return el;
  };
  const picker = button('picker');
  const panel = node('div','panel');
  panel.id='pw-medal-options';
  picker.setAttribute('aria-controls',panel.id);
  const grid=node('div','grid');
  grid.setAttribute('role','group');
  grid.setAttribute('aria-label',tr('缺少的奖牌，可多选','Missing medals, select all that apply'));
  const number=i=>String(i+1).padStart(2,'0');
  const title=i=>tr(list[i][1],list[i][0]);
  const boxes=list.map((row,i)=>{
    const item=node('label','slot');
    const input=node('input');
    input.type='checkbox';
    input.autocomplete='off';
    input.addEventListener('change',render);
    item.append(input,node('span','number',number(i)),node('span','name',title(i)));
    grid.append(item);
    return input;
  });
  const controls=node('div','controls');
  const clear=button('clear',tr('清空选择','Clear selection'));
  const done=button('done',tr('查看回档建议','View save tips'));
  controls.append(clear,done);
  panel.append(grid,controls);
  const help = node('details','help');
  const hint = node('div','hint',tr(
    '从主菜单「后记」里的背景资料（LORE）第一项往下数，已解锁的也算在内。刚拿到的奖牌若仍显示问号，先保存并重启游戏。',
    'In the main menu’s Compendium → LORE list, count from the top, including unlocked entries. If a new medal still shows question marks, save and restart the game.'));
  hint.append(link(tr('后记解锁条件','Compendium unlock requirements'),'compendium.html'));
  help.append(node('summary','',tr('格位怎么看？','How to count slots')),hint);
  const answer = node('div','answer');
  answer.id = 'pw-medal-answer';
  line.append(label,picker);
  const selected=()=>boxes.flatMap((el,i)=>el.checked?[i]:[]);
  function show(open){
    panel.hidden=!open;
    picker.setAttribute('aria-expanded',String(open));
    if(open) help.open=false;
    updateLabel();
  }
  function updateLabel(){
    const n=selected().length;
    clear.disabled=done.disabled=!n;
    picker.textContent=panel.hidden
      ? (n ? tr('已选 '+n+' 枚 · 修改',n+' selected · Edit') : tr('选择奖牌（可多选）','Select one or more'))
      : tr('收起选项','Hide options');
    done.textContent=n?tr('查看建议（'+n+' 枚）','View tips ('+n+')'):tr('查看建议','View tips');
  }
  picker.addEventListener('click',()=>show(panel.hidden));
  panel.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();show(false);picker.focus()}
  });
  clear.addEventListener('click',()=>{
    boxes.forEach(el=>el.checked=false);
    render();
    boxes[0].focus();
  });
  done.addEventListener('click',()=>{
    show(false);
    render();
    picker.focus({preventScroll:true});
    box.scrollIntoView({block:'start',behavior:'instant'});
  });
  function scene(i){
    const target=anchors[i];
    const jump=link(tr(title(i)+'场景（含剧透）',title(i)+' scene (spoilers)'),'#'+target.id);
    jump.className+=' noZensmooth';
    jump.addEventListener('click',event=>{
      if(event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
      target.open=true;
      target.querySelector('summary').focus({preventScroll:true});
    });
    return jump;
  }
  function plan(indices){
    const index=indices[0];
    const [name,zh,route,day] = list[index];
    const pair = route === 'AB';
    const character = !['A','B','AB'].includes(route);
    const hoss = route === 'Hoss';
    const ending = day === 'end';
    const where = character ? route + tr(' 线',' route') + (hoss ? tr(' · Path A 或 B',' · Path A or B') : '')
      : pair ? tr('Path A 或 B','Path A or B') : 'Path '+route;
    const when = ending ? tr('结局','Ending') : day;
    const record = node('strong','result',tr(zh+' · '+where+' · '+when+' 记录', name+' · '+where+' · '+when));
    let save;
    if (name==='Aries') {
      save = tr('第一次走 Path A 时，读 D23 奖牌场景前的存档。若重走时跳过了这段剧情，可从后记回放对应场景，重启游戏后再查。','On your first run through Path A, load a save before the D23 medal scene. If the game skips it on a later run, replay the scene in the Compendium and restart the game.');
    } else if (character) {
      save = tr('读 '+route+' 线 '+day+' 奖牌场景前的存档。若没有合适的存档，可回到 D4 选 '+route+' 当搭档。',
        'Use a save on this route before the '+day+' medal scene. Otherwise, go back to the D4 partner choice and pick '+route+'.');
    } else if (ending) {
      save = tr('读 Path '+route+' 结局场景前的存档，把结局走完。任一角色的结局都能拿到这枚。','Load a save before the Path '+route+' ending and finish it. Any partner works.');
    } else if (pair && day==='D16') {
      save = tr('读 D16 盘点奖牌前的存档，继续到盘点结束。','Load a save before the D16 medal review and finish that scene.');
    } else {
      save = tr('读 '+day+' 奖牌场景前的存档，继续到场景结束。','Use your latest save on this route before the '+day+' medal scene and keep playing.');
    }
    let tip = '';
    if (pair && day==='D16') {
      const seen = name==='Aquarius' ? 'D4' : 'D7';
      tip = tr(seen+' 只是首次发现，不用重跑那一天。水瓶座和金牛座会在同一次盘点中记录。',seen+' is when it first appears. No need to replay that day. The D16 review records both Aquarius and Taurus.');
    } else if (day==='D9') {
      tip = tr('同一角色线的 D16 A/B 盘点也能补记，不必重走 D9。','It counts on D9. A save on the same route before the D16 medal review on Path A or B also works.');

    } else if (name==='Gemini') {
      tip = tr('只见过半枚时不会记入后记，要等到 D25 两半自动合成才算拿到，不必重走 Tyson 线。','The medal counts once the two halves join automatically on D25, regardless of your partner.');
    } else if (name==='Scorpio') {
      tip = tr('即使当场没说出星座名称，也已经记录。','It counts even though the sign is not named in that scene.');
    } else if (ending) {
      tip = tr('游戏在 Path A 结局后检查十二枚奖牌是否齐全，若最后一枚是在别处补的，就得再走一次 Path A 结局。','The game checks for all twelve medals after the Path A ending, so if you finish the set elsewhere, play through that ending again.');
    }
    if(indices.length===2){
      record.textContent=tr('金牛座、水瓶座 · Path A 或 B · D16','Taurus & Aquarius · Path A or B · D16');
      save=tr('读 D16 盘点前的存档，看完这段剧情就能记下两枚奖牌。','Load a save before the D16 medal review and finish the scene to register both medals.');
      tip=tr('D4 和 D7 是发现日，不用分别重跑。','D4 and D7 are just the discovery dates, so you can skip replaying those days.');
    }
    const group=node('div','group');
    const actions=node('div','actions');
    actions.append(...indices.map(scene));
    group.append(record,node('div','save',save),...(tip?[node('div','note',tip)]:[]),actions);
    return group;
  }
  function render(){
    updateLabel();
    const ids=selected();
    answer.classList.remove('pm-folded');
    answer.replaceChildren();
    if(!ids.length)return;
    // Only group unconditional writes at the very same review. Same day alone is insufficient.
    const pair=ids.filter(i=>list[i][2]==='AB' && list[i][3]==='D16');
    const roles=ids.filter(i=>!['A','B','AB'].includes(list[i][2]));
    if(roles.length>1){
      answer.append(node('div','note',tr('所选角色线互斥。已有对应存档就分开读，否则从 D4 选搭档前分线。','These partners have separate routes. Use their individual saves or branch before choosing a partner on D4.')));
    }
    if(pair.length && roles.length){
      const hoss=roles.some(i=>list[i][2]==='Hoss');
      const hint=hoss
        ? tr('走 Hoss 线时，可以先在 D16 盘点奖牌，再继续到当天的天秤座场景。','On Hoss’s route, finish the D16 medal review and continue to the Libra scene later that day.')
        : tr('在所选角色线中任选一条，沿 Path A 或 B 走到 D16 盘点奖牌，就能同时补齐金牛座和水瓶座。','On any of the selected routes, reach the D16 review on Path A or B to collect both Taurus and Aquarius.');
      answer.append(node('div','note',hint));
    }
    const groups=[];
    for(const i of ids){
      if(pair.includes(i) && i!==pair[0]) continue;
      groups.push(pair.includes(i)?pair:[i]);
    }
    const order=i=>list[i][3]==='end'?(list[i][2]==='A'?101:100):Number(list[i][3].slice(1));
    groups.sort((a,b)=>order(a[0])-order(b[0]));
    for(const group of groups)answer.append(plan(group));
    const foot=node('div','actions');
    const close=button('close',tr('收起建议','Hide tips'));
    close.setAttribute('aria-expanded','true');
    close.addEventListener('click',()=>{
      const folded=answer.classList.toggle('pm-folded');
      close.setAttribute('aria-expanded',String(!folded));
      close.textContent=folded?tr('展开建议','Show tips'):tr('收起建议','Hide tips');
    });
    foot.append(link(tr('查看路线分流','Path guide'),'../guide/path-system.html'),close);
    answer.append(foot);
  }
  box.append(line,panel,answer,help);
  show(false);
  box.hidden=false;
})();
