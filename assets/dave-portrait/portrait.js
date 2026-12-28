/* Add the decorative notebook portrait without changing guide interactions. */
(()=>{
 const root=document.getElementById('pw-home-scene');if(!root)return;
 const left=root.querySelector('.left-page'),journey=root.querySelector('.scroll-journey');
 if(!left||left.querySelector('.dave-portrait-row'))return;
 const here=new URL('.',document.currentScript.src), row=document.createElement('div');row.className='dave-portrait-row';
 const art=document.createElement('div');art.className='dave-portrait-figure';art.setAttribute('aria-hidden','true');
 art.innerHTML='<svg viewBox="270 60 640 1140" xmlns="http://www.w3.org/2000/svg"><image width="1292" height="1218"/></svg>';
 row.append(art);const note=left.querySelector('.margin-note');if(note)row.append(note);
 const old=left.querySelector('.line-art');if(old)old.replaceWith(row);else left.append(row);
 const image=art.querySelector('image');
 const shield=document.createElement('style');
 shield.textContent='.dave-portrait-figure .portrait-eye-layer{visibility:hidden}';
 art.append(shield);
 let observerNear;
 function requestPortrait(){
   if(image.hasAttribute('href'))return;
   observerNear?.disconnect();
   image.addEventListener('load',()=>shield.remove(),{once:true});
   image.setAttribute('href',new URL('dave.webp',here).href);
 }
 if('IntersectionObserver' in window){
   observerNear=new IntersectionObserver(entries=>{
     if(entries.some(entry=>entry.isIntersecting))requestPortrait();
   },{rootMargin:'200px 0px'});
   observerNear.observe(art);
 }else requestPortrait();
 function sync(){const normal=journey?.classList.contains('normal-reading');const p=Number(journey?.style.getPropertyValue('--journey-progress')||0);if(p>0)requestPortrait();root.classList.toggle('dave-reading',normal||p>=.94)}
 const observer=new MutationObserver(sync);if(journey)observer.observe(journey,{attributes:true,attributeFilter:['class','style']});sync();
})();
