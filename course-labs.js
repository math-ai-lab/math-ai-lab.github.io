(()=>{
 const get=id=>document.getElementById('cl-'+id);
 const cards=[...document.querySelectorAll('.cl-tile')],course=get('course'),search=get('search'),more=get('more'),dialog=get('dialog');
 const kind=get('kind');
 let limit=6;
 const clean=text=>text.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const index=cards.map(card=>{
  const group=card.dataset.group;
  const lessons=[...card.querySelectorAll('a'),card].map(el=>el.getAttribute('href')?.match(/(?:lesson|lecture)-(\d+)\.html/)?.[1]).filter(Boolean).map(Number);
  const words=clean([...card.children].map(el=>el.textContent).concat(card.dataset.label,card.dataset.task,card.dataset.tags,course.options[+group+1].text).join(' '));
  return {card,group,lessons,words};
 });
 const fields={q:search,course,type:kind};
 function display(){
  const numbers=[];
  const terms=clean(search.value).replace(/\b(?:lesson|lecture)\s*(\d+)\b/g,(_,n)=>{numbers.push(Number(n));return ' '}).split(/\s+/).filter(Boolean);
  let count=0;
  for(const {card,group,lessons,words} of index){
   const match=(!kind.value||kind.value===card.dataset.kind)&&(!course.value||group===course.value)&&numbers.every(n=>lessons.includes(n))&&terms.every(term=>words.includes(term));
   card.hidden=!match||++count>limit;
  }
  get('count').textContent=count?'Showing '+Math.min(limit,count)+' of '+count+' activities':'No matches. Try another topic or reset the filters.';
  more.hidden=count<=limit;
  more.textContent='Show '+Math.min(6,Math.max(0,count-limit))+' more';
  get('feedback').textContent='';
  get('url').hidden=true;
 }
 function restore(){
  const params=new URLSearchParams(location.search);
  for(const [key,field] of Object.entries(fields)){
   field.value=params.get(key)||'';
   if(field.selectedIndex===-1)field.selectedIndex=0;
  }
  const shown=Number(params.get('shown'));
  limit=shown>0&&shown<=Math.ceil(cards.length/6)*6&&shown%6===0?shown:6;
  display();
 }
 function update(){
  display();
  const url=new URL(location.href);
  for(const [key,field] of Object.entries(fields)){
   if(field.value.trim())url.searchParams.set(key,field.value.trim());
   else url.searchParams.delete(key);
  }
  if(limit>6)url.searchParams.set('shown',limit);
  else url.searchParams.delete('shown');
  url.hash='course-labs';
  history.replaceState(history.state,'',url);
 }
 function resetPage(){limit=6;update()}
 search.oninput=course.onchange=kind.onchange=resetPage;
 get('clear').onclick=()=>{kind.value=course.value=search.value='';resetPage();search.focus()};
 more.onclick=()=>{const old=limit;limit+=6;update();const next=cards.filter(x=>!x.hidden)[old];(next?.querySelector('a')||next)?.focus()};
 get('share').onclick=async()=>{
  update();
  try{
   await navigator.clipboard.writeText(location.href);
   get('feedback').textContent='Results link copied.';
  }catch{
   const field=get('url');
   field.value=location.href;field.hidden=false;field.focus();field.select();
   get('feedback').textContent='Copy the selected link to share these results.';
  }
 };
 restore();
 window.addEventListener('pageshow',restore);
 window.addEventListener('popstate',()=>setTimeout(restore,0));
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 for(const card of cards.filter(c=>c.dataset.n)){
  card.onclick=e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();
   const {n,label,task,group}=card.dataset;
   const lesson=new URL(card.href),source=new URL('investigate.js?v=charts2',lesson);
   get('tag').textContent=course.options[+group+1].text+' · '+n;
   get('name').textContent=card.querySelector('strong').textContent;
   get('context').textContent=card.querySelector('span').textContent;
   lesson.hash='opening';get('lesson').href=lesson.href;
   const frame=document.createElement('iframe');
   frame.title=get('name').textContent+' controls';
   frame.srcdoc=`<!doctype html><html lang="en"><meta charset="utf-8"><style>
   *{box-sizing:border-box}body{margin:0;color:#173451;font:16px/1.45 system-ui}main{padding:5px 2px 14px}label{display:block;font-weight:650}#parameter{margin-left:.6em;color:#006d67}input{width:98%;height:42px;accent-color:#08786e}#result{display:block;background:#153858;color:white;padding:.8em;border-radius:10px}button{font:inherit;font-weight:600;border:1px solid #91acc4;background:white;border-radius:9px;color:#1b4786;min-height:44px;padding:5px 10px;margin-top:10px}#trials{padding-left:24px;font-size:15px}p{margin:.3em 0 .8em}</style>
   <main id="activity" data-course-path="${lesson.pathname}" data-lesson="${n}"><p><strong>Try this. </strong>${esc(task)}</p><label for="vary">${esc(label)}<output id="parameter"></output></label><input type="range" id="vary"><output id="result" for="vary" aria-live="polite">Loading…</output><button id="keep">Keep trial</button> <button id="reset">Reset</button><ol id="trials" aria-live="polite"></ol></main><script src="${source.href}"><\/script><script src="/course-guides.js?v=1"><\/script><script src="/discrete-guide.js?v=2"><\/script></html>`;
   frame.onload=()=>{
    const page=frame.contentDocument,slider=page.getElementById('vary');
    if(!slider)return;
    const value=slider.value,result=page.getElementById('result'),list=page.getElementById('trials');
    if(!slider.oninput)result.textContent='Could not load controls. Open the full lesson below.';
    page.getElementById('keep').onclick=()=>{
     const li=page.createElement('li');li.textContent=slider.value+' → '+result.textContent;list.append(li);
     if(list.children.length>3)list.firstChild.remove();
    };
    page.getElementById('reset').onclick=()=>{list.replaceChildren();slider.value=value;slider.dispatchEvent(new Event('input'))};
    const resize=()=>frame.style.height=Math.ceil(page.querySelector('main').getBoundingClientRect().height+3)+'px';
    const observer=new ResizeObserver(resize);observer.observe(page.querySelector('main'));resize();
    dialog.addEventListener('close',()=>observer.disconnect(),{once:true});
   };
   get('player').replaceChildren(frame);dialog.showModal();dialog.scrollTop=0;
  };
 }
 get('close').onclick=()=>dialog.close();
 dialog.onclose=()=>{if(!dialog.open)get('player').replaceChildren()};
})();
