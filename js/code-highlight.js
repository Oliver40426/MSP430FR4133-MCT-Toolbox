/* Färbt alle <pre>- und <code>-Blöcke der Toolbox ein, auch neu erzeugte. */
(()=>{
 const lang=()=>document.documentElement.lang==='en'?'en':'de';
 const tr=s=>lang()==='en'&&typeof translateWords==='function'?translateWords(s):s;
 const paint=(s,n)=>Prism.highlight(s,Prism.languages[n],n);
 function render(el){
  if(el.tagName==='CODE'&&el.closest('pre'))return;
  const name=el.tagName==='PRE'&&el.closest('#assembler')?'msp430':'c';
  // Code-Korrektur und Code-Vergleich: Zeilenmarkierungen behalten
  const rows=el.querySelectorAll(':scope>.correction-line,:scope>[class^="diff-"]');
  if(rows.length){
   let open=false;
   rows.forEach(r=>{
    const s=r.textContent,inside=open,a=s.lastIndexOf('/*'),b=s.lastIndexOf('*/');
    if(a>b)open=true;else if(b>a)open=false;
    if(r.dataset.hl)return;r.dataset.hl=1;
    const end=s.indexOf('*/');
    r.innerHTML=!inside?paint(s,name):'<span class="token comment">'+Prism.util.encode(end<0?s:s.slice(0,end+2))+'</span>'+(end<0?'':paint(s.slice(end+2),name));
   });
   return;
  }
  const now=el.textContent;
  if(!now||(el._html===el.innerHTML&&el._lang===lang()))return;
  if(now!==el._out)el._src=now;
  el.innerHTML=paint(tr(el._src),name);
  el._out=el.textContent;el._html=el.innerHTML;el._lang=lang();
 }
 const all=root=>root.querySelectorAll('pre,code').forEach(render);
 new MutationObserver(list=>list.forEach(m=>{
  const t=m.target.nodeType===1?m.target:m.target.parentElement;
  const box=t&&t.closest('pre,code');
  if(box)render(box);
  m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.matches('pre,code'))render(n);all(n)}});
 })).observe(document.body,{childList:true,subtree:true,characterData:true});
 document.getElementById('languageSelect')?.addEventListener('change',()=>all(document));
 all(document);
})();
