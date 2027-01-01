(() => {
'use strict'
const en = document.documentElement.lang === 'en'
const pageTitle = document.title
const t = (zh, eng) => en ? eng : zh
const {profiles, crewTopics, manorTopics, comparisons, duet, friends, homeTopics} = window.pwProfiles
const crewCast=['memphis','dominic','jack'], manorCast=['oswin','benson','thanatos'], homeCast=['david','dave','tyson']
const edition=t('PrPr 汉化版 b0.85','Official b0.85')
const and=t(' 与 ',' &amp; ')
const $=s=>document.querySelector(s),main=$('main'),root=document.documentElement
const glyph={
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 pair:'M3 6h7v14H3zM14 4h7v14h-7z',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2',
 unlock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0m-4 8v2',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
 home:'M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7',
 down:'m5 9 7 7 7-7',right:'M4 12h16m-6-6 6 6-6 6',minus:'M5 12h14',swap:'M3 8h17l-4-4M21 16H4l4 4'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyph[k]+'"/></svg>'
const face=id=>id==='david'?'<span class="face father" aria-hidden="true"></span>':['family','abi','carol','hoyt'].includes(id)?icon('home'):'<span aria-hidden="true" class="face" style="background-position:'+(['tyson','sal','dean','roswell','hoss','orlando','dave','oswin','benson','memphis','thanatos','dominic','jack'].indexOf(id)*100/12)+'% 0"></span>'
const name=id=>profiles[id]?.short || (id==='family'?t('家人','Family'):id[0].toUpperCase()+id.slice(1))
const art='<svg viewBox="0 0 240 240" aria-hidden="true" fill="none" stroke="currentColor"><circle cx="120" cy="120" r="95" opacity=".45"/><circle cx="120" cy="120" r="104" stroke-width="5" stroke-dasharray="1 12.61"/><circle cx="120" cy="120" r="86" fill="currentColor" opacity=".10"/><path fill="currentColor" d="M120 7l3 9-3 9-3-9zM120 215l3 9-3 9-3-9zM7 120l9-3 9 3-9 3zM215 120l9-3 9 3-9 3z"/></svg>'
const para=o=>o.body.map(v=>'<p>'+v+'</p>').join('')
const cite=o=>!o.ref?'':'<details class="source"><summary class="chev">'+t('出处','Sources')+' '+icon('down')+'</summary><div>'+o.ref.split('｜').join('<br>')+'</div></details>'
const on=b=>b?' class="on" aria-current="page"':''
const circleKeys=profiles.dave.links.map(r=>r.id).filter(id=>id!=="david"&&profiles[id]&&!manorCast.includes(id)&&!crewCast.includes(id))
const guests=['dave','roswell','orlando','tyson','hoss','dean','sal']
const manorPairs=[['oswin','benson'],['oswin','thanatos'],['benson','thanatos'],...manorCast.flatMap(k=>guests.map(id=>[k,id]))]
const prior=[...manorCast,...guests]
const crewPairs=[['memphis','dominic'],['memphis','jack'],['dominic','jack'],...crewCast.flatMap(k=>prior.map(id=>[k,id]))]
const groups={crew:{cast:crewCast,items:crewTopics,pairs:crewPairs,others:prior,title:t('山中来客','The Visitors')},manor:{cast:manorCast,items:manorTopics,pairs:manorPairs,others:guests,title:t('宅邸三人','At the Mansion')},circle:{cast:['dave'],items:[],title:t('Dave 与六位朋友','Dave & Friends')},duet:{cast:['orlando','roswell'],items:duet,title:t('Orlando 与 Roswell','Orlando & Roswell')},friends:{cast:['tyson','hoss'],items:friends,title:t('Tyson 与 Hoss','Tyson & Hoss')},pair:{cast:['dean','sal'],items:comparisons,title:t('Dean 与 Sal','Dean & Sal')},home:{cast:homeCast,items:homeTopics,title:t('David、Dave 与 Tyson','David, Dave & Tyson')}}
const cast=[...guests,"david",...manorCast,...crewCast]
const order=['circle','duet','friends','pair','manor','crew','home']
let direct=null
const groupFor=k=>Object.keys(groups).find(g=>groups[g].cast.includes(k))
const palette={david:'#ef9eb7',memphis:"#c7353d",jack:"#0b0b0c",dominic:"#fff",benson:'#a870c6',dave:'#4185df',orlando:'#fff',roswell:'#db4242',tyson:'#ee913e',hoss:'#171717',dean:'#70b67d',sal:'#faafba'}
let focus='dave',dual=false,all=false,seen=new Set(),links={david:'dave',memphis:'orlando',dominic:'jack',jack:'dominic',oswin:'benson',benson:'oswin',thanatos:'oswin',dave:circleKeys[0],orlando:'roswell',roswell:'orlando',dean:'sal',sal:'dean',tyson:'hoss',hoss:'tyson'},reverse=false
const defaults={...links}
let group='circle',positions={home:0,crew:0,manor:0,circle:0,duet:0,friends:0,pair:0}
const route=g=>'#'+g+'-'+(positions[g]+1)
const qid=(g,i,j)=>g+'-'+i+'-'+j
const unlocked=k=>all!==seen.has(k)
const gate=(k,o)=>'<div class="gate"><button data-key="'+k+'" aria-expanded="'+unlocked(k)+'"><span><strong>'+o.label+'</strong><small>'+o.day+'</small></span>'+icon(unlocked(k)?'minus':'lock')+'</button>'+(unlocked(k)?'<h3>'+o.title+'</h3>'+para(o)+cite(o):'')+'</div>'
const pairHash=(id,i)=>'#'+id+'-'+(i+1+groups[id].items.length)
function relatedRoute(){
 for(const id of ['crew','manor']){
  const idx=groups[id].pairs.findIndex(ids=>ids.includes(focus)&&ids.includes(links[focus]))
  if(idx>=0)return pairHash(id,idx)
 }
 const other=focus==='dave'?links.dave:links[focus]==='dave'?focus:null
 if(circleKeys.includes(other))return '#circle-'+(circleKeys.indexOf(other)+1)
 const k=links[focus]
 if(cast.includes(k)&&groupFor(k)!==groupFor(focus))return '#versus-'+focus+'-'+k
 return route(groupFor(focus))
}
// Mode tabs return to the same reading context. Inline links follow the selected pair.
let lastTopic='', lastProfile=''
const personHash=(who,peer)=>'#'+who+(peer?'-'+peer:'')
const tabRoute=()=>lastTopic||relatedRoute()
const duoLink=()=>'<a class="inline" href="'+relatedRoute()+'">'+icon('pair')+t('人物对读','Side by Side')+icon('right')+'</a>'
const getLink=(who,key)=>profiles[who].links.find(l=>l.id===key)
function detail(){
 const key=links[focus],r=getLink(focus,key),back=profiles[key]&&getLink(key,focus)
 return '<div class="row"><h3>'+name(key)+'<small>'+r.title+'</small></h3></div>'+para(r)+cite(r)+
 (back?'<button class="view" aria-expanded="'+reverse+'">'+icon(reverse?'minus':'swap')+t('从 '+name(key)+' 这边看',name(key)+'’s perspective')+'</button>'+(reverse?'<div class="reverse '+key+'Tone">'+para(back)+cite(back)+back.more.map((o,i)=>gate(key+'-'+focus+'-'+i,o)).join('')+'<a class="inline" href="'+personHash(key,focus)+'">'+t('阅读 '+name(key)+' 的人物资料',name(key)+'’s profile')+icon('right')+'</a></div>':''):'')+
 r.more.map((o,i)=>gate(focus+'-'+key+'-'+i,o)).join('')
}
function profile(){
 const o=profiles[focus],notesTitle=crewCast.includes(focus)?t('日常与习惯','Everyday life'):t('日常与爱好','Life and interests')
 return '<nav class="cast" aria-label="'+t('人物','Characters')+'">'+cast.map(k=>'<a href="#'+k+'"'+on(focus===k)+'>'+face(k)+name(k)+'</a>').join('')+'<small>'+edition+'</small></nav>'+
 '<div class="layout"><aside><div class="portrait"><div class="art">'+art+face(focus)+'</div><dl>'+o.facts.map((v,i)=>'<div><dt>'+(o.labels||t(['种族','年龄','身高','喜欢的颜色'],['Species','Age','Height','Favorite color']))[i]+'</dt><dd>'+(i===3&&palette[focus]?'<i class="dot" style="--color:'+palette[focus]+'"></i>':'')+v+'</dd></div>').join('')+'</dl></div>'+(o.height?'<small>英文原版身高为 '+o.height+'。</small>':'')+'<nav class="shortcuts" aria-label="'+t('本页目录','On this page')+'"><button data-to="links">'+t('人物关系','Relationships')+'</button><button data-to="notes">'+t(notesTitle,'Daily life')+'</button><button data-to="extra">'+t('个人经历','Past')+'</button></nav></aside>'+
 '<article><div class="tag">Password<span>'+edition+'</span></div><h1>'+o.name+'</h1>'+para(o.intro)+cite(o.intro)+
 '<section id="links"><div class="row"><h2>'+t('人物关系','Relationships')+'</h2>'+duoLink()+'</div><div class="chips">'+o.links.slice().sort((a,b)=>Number(!profiles[a.id])-Number(!profiles[b.id])).map(r=>'<button class="chip" data-link="'+r.id+'" aria-pressed="'+(r.id===links[focus])+'">'+face(r.id)+name(r.id)+'</button>').join('')+'</div><div class="box" aria-live="polite">'+detail()+'</div>'+(homeCast.includes(focus)?'<a class="family-topic" href="'+route('home')+'">'+icon('pair')+t('三人对读 · David、Dave 与 Tyson','David, Dave & Tyson')+icon('right')+'</a>':'')+'</section>'+
 '<section id="notes"><h2>'+notesTitle+'</h2>'+o.notes.map(n=>'<div class="note"><h3>'+n.title+'</h3>'+para(n)+cite(n)+'</div>').join('')+'</section>'+
 '<section id="extra"><h2>'+t('个人经历','Background')+'</h2>'+o.extra.map((v,i)=>gate(focus+'-'+i,v)).join('')+'</section></article></div>'
}
function renderPair(ids,menu,style){
 return '<div class="compare '+style+'"><h1>'+ids.map(name).join(and)+'</h1>'+menu+'<div class="duo" aria-live="polite">'+ids.map((k,j)=>{
 const other=ids[1-j],r=getLink(k,other)
 return card(k,'<h3>'+r.title+'</h3>'+para(r)+cite(r)+r.more.map((o,i)=>gate(k+'-'+other+'-'+i,o)).join(''))
 }).join('')+'</div></div>'
}
function card(k,body){
 return '<article class="'+k+'Tone"><div class="row"><a class="author" href="'+profileRoute(k)+'">'+face(k)+name(k)+'</a><a class="inline" href="'+profileRoute(k)+'">'+t('人物资料','Profile')+icon('right')+'</a></div>'+body+'</article>'
}
function trioMenu(idx){
 const {items,pairs,cast,others,title}=groups[group],n=idx-items.length
 const choice=group==='crew'?t('与其他人物对读','Other pairings'):t('与七位客人对读','With the guests')
 const featured=group==='crew'?pairs.findIndex(([k,g])=>k==='memphis'&&g==='orlando'):-1
 const shortcut=i=>'<a href="'+pairHash(group,i)+'"'+on(i===n)+'>'+pairs[i].map(name).join(and)+'</a>'
 return '<nav class="choices '+group+'" aria-label="'+title+t('对读',' comparisons')+'"><a href="#'+group+'-1"'+on(n<0)+'>'+t('三人对读','All three')+'</a>'+
 [0,1,2].map(shortcut).join('')+(featured>=0?shortcut(featured):'')+
 '<select aria-label="'+choice+'" id="visitors"><option value="">'+choice+'</option>'+cast.map((k,i)=>'<optgroup label="'+name(k)+'">'+others.map((g,j)=>{
 const pos=3+i*others.length+j
 if(pos===featured)return ""
 return '<option value="'+pairHash(group,pos)+'"'+(n===pos?' selected':'')+'>'+name(k)+and+name(g)+'</option>'
 }).join('')+'</optgroup>').join('')+'</select></nav>'
}
let revealComparison=false
main.addEventListener('change',e=>{
 if(e.target.id==='visitors'&&e.target.value){
  revealComparison=true
  location.hash=e.target.value
 }
})
function compare(){
 const idx=positions[group],entry=groups[group],list=entry.items
 const bar='<nav class="cast duolist" aria-label="'+t('对读组合','Groups')+'">'+order.map(id=>[id,groups[id]]).map(([id,x])=>'<a href="'+route(id)+'"'+on(!direct&&id===group)+'>'+'<span class="portraits">'+x.cast.map(face).join('')+'</span><span>'+(id==='home'?t('David 与孩子们','David & the Boys'):x.title)+'</span>'+'</a>').join('')+'<small>'+edition+'</small></nav>'
 if(direct)return bar+renderPair(direct,'','visits')
 if(group==='circle'){
  const friend=circleKeys[idx]
  const topics=circleKeys.map((k,i)=>'<button class="chip" data-topic="'+i+'" aria-pressed="'+(idx===i)+'">'+face(k)+name(k)+'</button>').join('')
  return bar+renderPair(['dave',friend],'<div class="chips">'+topics+'</div>','circle')
 }
 const manor=!!entry.pairs, menu=manor?trioMenu(idx):''
 if(manor&&idx>=list.length)return bar+menu+renderPair(entry.pairs[idx-list.length],'','visits')
 const [,title,...cards]=list[idx]
 return bar+menu+'<div class="compare '+(entry.cast.length===3?'triple':'')+'"><h1>'+(entry.cast.length===3?entry.cast.slice(0,2).map(name).join(t('、',', '))+and+name(entry.cast[2]):entry.title)+'</h1><div class="chips">'+list.map(([label,,a],i)=>'<button class="chip" data-topic="'+i+'" aria-pressed="'+(idx===i)+'">'+(a.route?icon(entry.cast.every((_,j)=>unlocked(qid(group,i,j)))?'unlock':'lock'):'')+label+'</button>').join('')+'</div>'+
 '<div aria-live="polite"><h2>'+title+'</h2>'+'<div class="duo">'+cards.map((c,i)=>{
 const k=entry.cast[i],key=qid(group,idx,i)
 return '<article class="'+k+'Tone"><div class="row"><a class="author" href="'+profileRoute(k)+'">'+face(k)+name(k)+'</a><a class="inline" href="'+profileRoute(k)+'">'+t('人物资料','Profile')+icon('right')+'</a></div>'+
 (c.route?gate(key,{label:unlocked(key)?t('收起本段','Hide passage'):t('展开本段','Read passage'),day:c.route,title:c.title,ref:c.ref,body:[c.text]}):'<h3>'+c.title+'</h3><p>'+c.text+'</p>'+cite(c))+'</article>'
 }).join('')+'</div></div></div>'
}
function progress(){
 const f=root.scrollHeight-innerHeight
 root.classList.toggle('down',scrollY>110)
 $('#progress').hidden=!$('#showProgress').checked||f<innerHeight*.45
 $('#progress').setAttribute('aria-valuenow',Math.round(100*Math.min(1,Math.max(0,scrollY/Math.max(1,f)))))
 if(!dual){
 const active=scrollY>=f-2?$('#extra'):[...main.querySelectorAll('section')].filter(el=>el.getBoundingClientRect().top<innerHeight*.36).pop()
 for(const b of main.querySelectorAll('[data-to]'))b.classList.toggle('current',b.dataset.to===active?.id)
 }
 $('#progress').style.transform='scaleX('+(f>4?Math.max(0,Math.min(scrollY/f,1)):0)+')'
}
function updatePageMetadata(){
 const caption=direct?direct.map(name).join(t(' 与 ',' & ')):groups[group].title
 document.title=location.hash
  ? (dual?caption:profiles[focus].name)+t(' · Password 人物志',' · Password Character Profiles')
  : pageTitle
 const language=new URL($('#language').href)
 language.hash=dual ? (direct ? location.hash : route(group)) : location.hash
 $('#language').href=language.href
}
function paint(){
 syncPrivacy()
 updatePageMetadata()

 document.body.className=dual?'pair':focus
 $('#picker').innerHTML=(dual?t('人物对读','Side by Side'):face(focus)+name(focus))+icon('down')
 $('.tabs').innerHTML='<a href="'+(dual?lastProfile:personHash(focus,links[focus]))+'"'+on(!dual)+'>'+icon('book')+t('人物资料','Profiles')+'</a><a href="'+(dual?(direct?location.hash:route(group)):tabRoute())+'"'+on(dual)+'>'+icon('pair')+t('人物对读','Side by Side')+'</a>'
 $('#privacy').setAttribute('aria-checked',String(all))
 main.innerHTML=dual?compare():profile()
 if(!dual)$('#links .inline').hidden=!profiles[links[focus]]
 progress()
}
function profileRoute(who){
 const participants=activePair()
 const peer=participants.includes(links[who])?links[who]:participants.find(k=>k!==who)
 return personHash(who,getLink(who,peer)?peer:links[who])
}
function activePair(){
 if(group==='circle'&&!direct)return ['dave',circleKeys[positions.circle]]
 if(direct)return direct
 const {pairs,cast,items}=groups[group];return pairs?.[positions[group]-items.length]||cast
}
// Accept older language links, then use fragment-only routes for in-page navigation.
const firstURL=new URL(location.href)
if(firstURL.searchParams.has('with')){
 const person=firstURL.hash.slice(1),peer=firstURL.searchParams.get('with')
 if(cast.includes(person)&&getLink(person,peer))firstURL.hash=personHash(person,peer)
 firstURL.searchParams.delete('with')
 history.replaceState(null,'',firstURL)
}
function go(){
 const s=location.hash.slice(1),wasDual=dual
 const [,a,b]=/^versus-([a-z]+)-([a-z]+)$/.exec(s)||[]
 direct=cast.includes(a)&&cast.includes(b)&&a!==b&&getLink(a,b)?[a,b]:null
 const match=/^(pair|friends|duet|circle|manor|crew|home)-([1-9][0-9]?)$/.exec(s)
 dual=!!direct||!!match&&Number(match[2])<=(match[1]==='circle'?circleKeys.length:groups[match[1]].items.length+(groups[match[1]].pairs?.length||0))
 if(dual){
  if(direct)group=groupFor(a)
  else {group=match[1];positions[group]=Number(match[2])-1}
  const participants=activePair()
  if(!participants.includes(focus))focus=participants[0]
  if(wasDual||!lastProfile.startsWith('#'+focus+'-'))lastProfile=profileRoute(focus)
  lastTopic=location.hash
 }else{
  const [,who,peer]=/^([a-z]+)(?:-([a-z]+))?$/.exec(s)||[]
  focus=cast.includes(who)?who:'dave'
  group=groupFor(focus)
  if(who===focus&&peer&&getLink(focus,peer))links[focus]=peer
  if(!wasDual&&lastProfile!==personHash(focus,links[focus]))lastTopic=''
  if(who===focus&&!peer&&links[focus]!==defaults[focus])history.replaceState(null,'',personHash(focus,links[focus]))
  lastProfile=personHash(focus,links[focus])
 }
 reverse=false
 paint()
 if(!dual&&'#'+s===lastProfile)$('#links').scrollIntoView()
 else scrollTo(0,0)
 if(dual&&revealComparison)showResult($('.compare'))
 revealComparison=false
}
function showResult(el){
 if(!narrow.matches||!el)return
 const r=el.getBoundingClientRect(),top=$('header').getBoundingClientRect().bottom+12
 if(r.top<top||r.top>innerHeight-160)scrollBy(0,r.top-top)
}
function keepPosition(render,button){
 const top=$('header').offsetHeight
 const anchor=button||[...main.querySelectorAll('h1,h2,h3,p,[data-key]')].find(el=>el.getBoundingClientRect().bottom>top)
 const path=el=>{
  if(el.dataset.key)return '[data-key="'+el.dataset.key+'"]'
  if(el.classList.contains('view'))return '.view'
  const parts=[]
  while(el!==main){
   parts.unshift(el.tagName+':nth-of-type('+([...el.parentElement.children].filter(c=>c.tagName===el.tagName).indexOf(el)+1)+')')
   el=el.parentElement
  }
  return 'main > '+parts.join(' > ')
 }
 const open=[...main.querySelectorAll('details[open]')].map(path)
 const gateButton=anchor?.closest('.gate')?.querySelector('[data-key]')
 const selector=anchor&&path(anchor), y=anchor?.getBoundingClientRect().top
 render()
 for(const sel of open){const source=$(sel);if(source)source.open=true}
 const next=selector&&$(selector)
 if(next){
  if(button)next.focus({preventScroll:true})
  scrollBy(0,next.getBoundingClientRect().top-y)
 }else if(gateButton){
  const gate=$(path(gateButton))
  if(gate)scrollBy(0,gate.getBoundingClientRect().top-top-12)
 }
 progress()
}
main.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const {link,key,topic,to}=b.dataset
 if(to){const el=$('#'+to);el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});return}
 if(link){
  links[focus]=link;lastProfile=personHash(focus,link);lastTopic=''
  history.replaceState(null,'',lastProfile)
  updatePageMetadata();reverse=false
  $('#links .inline').href=relatedRoute()
  $('#links .inline').hidden=!profiles[link]
  $('.tabs a:first-child').href=lastProfile
  $('.tabs a:last-child').href=tabRoute()
  main.querySelectorAll('[data-link]').forEach(a=>a.setAttribute('aria-pressed',a===b))
  $('.box').innerHTML=detail()
  showResult($('.box'))
 }else if(b.matches('.view')){
  reverse=!reverse
  keepPosition(()=>{$('.box').innerHTML=detail()},b)
 }else if(key){
  seen.has(key)?seen.delete(key):seen.add(key)
  keepPosition(paint,b)
 }else if(topic!==undefined){
  positions[group]=Number(topic)
  if(group==='circle'&&!activePair().includes(focus))focus='dave'
  if(group==='circle')lastProfile=profileRoute(focus)
  lastTopic=route(group)
  history.replaceState(null,'',lastTopic)
  paint()
  $('[data-topic="'+topic+'"]').focus({preventScroll:true})
  showResult($('.compare [aria-live]'))
 }
 progress()
})
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||a.pathname!==location.pathname||!a.hash||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 revealComparison=!!a.closest('.choices,.duolist')
 if(a.hash===location.hash){e.preventDefault();go()}
})
window.addEventListener('hashchange',go);window.addEventListener('scroll',progress,{passive:true});window.addEventListener('resize',progress)
new ResizeObserver(progress).observe(document.body)


const displayKey='carambi.display.v1.pw', themeKey='quarto-color-scheme'
const spoilerKey='pw.profiles.spoilers.v1', tabKey='pw.profiles.tab.v1'
const fallback=new Map()
function read(key){
 if(fallback.has(key))return fallback.get(key)
 try{return localStorage.getItem(key)}catch{return null}
}
function store(key,value){
 try{
  if(value===null)localStorage.removeItem(key)
  else localStorage.setItem(key,value)
  fallback.delete(key)
 }catch{
  fallback.set(key,value)
  $('#status').textContent=t('设置仅在本页生效','Settings apply to this page only')
  setTimeout(()=>$('#status').textContent='',2500)
 }
}
function display(){
 try{
  const d=JSON.parse(read(displayKey))
  if(d && typeof d==='object' && !Array.isArray(d))return d
 }catch{}
 return {}
}
function saveSetting(key,value){
 if(key==='theme')store(themeKey,value==='auto'?null:value)
 else store(displayKey,JSON.stringify({...display(),[key]:value}))
}
function restorePrivacy(){
 all=read(spoilerKey)==='on'
 seen.clear()
 try{
  const state=JSON.parse(sessionStorage.getItem(tabKey))
  if(state && Array.isArray(state.seen) && state.persist===read(spoilerKey)){
   all=state.all===true
   seen=new Set(state.seen.filter(v=>typeof v==='string'))
  }
 }catch{}
}
function syncPrivacy(){
 try{
  if(!seen.size&&!all)sessionStorage.removeItem(tabKey)
  else sessionStorage.setItem(tabKey,JSON.stringify({all,seen:[...seen],persist:read(spoilerKey)}))
 }catch{}
}
const system=matchMedia('(prefers-color-scheme: dark)'),narrow=matchMedia('(max-width:760px)')
function placeTabs(){
 const tabs=$('.tabs')
 if(narrow.matches)$('header').after(tabs)
 else $('.tools').before(tabs)
}
function appearance(){
 const pref={...display(),theme:read(themeKey)}
 const light=pref.theme==='default'||(pref.theme!=='alternate'&&!system.matches)
 root.toggleAttribute('data-light',light)
 for(const field of document.querySelectorAll('[data-setting]')){
  const key=field.dataset.setting
  const value=pref[key]||(key==='theme'?'auto':'default')
  for(const b of field.querySelectorAll('button'))b.setAttribute('aria-pressed',b.value===value)
  if(key!=='theme'){
   if(value==='default')delete root.dataset[key]
   else root.dataset[key]=value
  }
 }
 $('#showProgress').checked=pref.progress!==false
 progress()
}
$('#settings').onclick=()=>{
 $('#sample').textContent=profiles[focus].intro.body[0].split(en?/(?<=\.) /:/(?<=。)/)[0]
 $('#options').showModal()
}
$('#options').onclick=e=>{
 const field=e.target.closest('fieldset')
 if(!field||!e.target.matches('button'))return
 saveSetting(field.dataset.setting,e.target.value)
 appearance()
}
$('#showProgress').onchange=e=>{saveSetting('progress',e.target.checked);progress()}
narrow.addEventListener('change',placeTabs)
system.addEventListener('change',appearance)
for(const d of document.querySelectorAll('dialog')){
 d.addEventListener('click',e=>{
  if(e.target.closest('.dismiss'))d.close()
  if(e.target!==d)return
  const r=d.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
 })
}
$('#picker').onclick=()=>{
 const mode=$('.tabs a:not(.on)')
 $('#entries').innerHTML='<nav aria-label="'+t('切换人物','Choose a character')+'" >'+cast.map(k=>'<a href="#'+k+'"'+on(!dual&&k===focus)+'>'+face(k)+name(k)+'</a>').join('')+'</nav>'+
 '<div class="outline">'+($('.shortcuts')?.innerHTML||'')+'</div>'+
 '<a class="jump" href="'+mode.hash+'">'+mode.textContent+' →</a>'
 $('#directory').showModal()
}
$('#entries').onclick=e=>{
 const target=e.target.closest('[data-to],a')
 if(!target)return
 $('#directory').close()
 if(target.dataset.to)document.querySelector('.shortcuts [data-to="'+target.dataset.to+'"]').click()
}
function clear(){
 all=false;seen.clear();reverse=false
 if(read(spoilerKey)==='on')store(spoilerKey,'off')
 keepPosition(paint)
}
function enableSpoilers(){
 all=true;seen.clear()
 store(spoilerKey,'on')
 keepPosition(paint)
}
$('#reset').onclick=()=>{clear();scrollTo(0,0);$('#privacy').focus({preventScroll:true})}
$('#privacy').onclick=()=>{
 if(all)clear()
 else if(read(spoilerKey)==='off')enableSpoilers()
 else{
  $('#notice').returnValue=''
  $('#notice').showModal()
 }
}
$('#notice').onclose=()=>{
 if($('#notice').returnValue==='confirm')enableSpoilers()
}
$('#privacy').disabled=false
window.addEventListener('storage',e=>{
 if(e.key===spoilerKey||e.key===null){all=read(spoilerKey)==='on';seen.clear();keepPosition(paint)}
 if(e.key===displayKey||e.key===themeKey||e.key===null)appearance()
})
window.addEventListener('pageshow',e=>{
 if(e.persisted){restorePrivacy();appearance();paint()}
})
restorePrivacy()
placeTabs();appearance();go()
// Leave the index readable if startup fails. Once routing works, native fragment
// targets would reopen the index and pull readers away from the active profile.
const index=$('#cast-index')
if(index){
 for(const item of index.querySelectorAll('li[id]'))item.removeAttribute('id')
 index.open=false
 progress()
}

})()
