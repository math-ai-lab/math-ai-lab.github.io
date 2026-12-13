(()=>{
 const n=Number(document.currentScript.dataset.lesson);
 const key='mathailab.datascience.v1.';
 const memory=new Map();
 let local=true;
 function read(id){
  if(local)try{return localStorage.getItem(key+id)||''}catch{local=false}
  return memory.get(id)||'';
 }
 function save(id,value){
  memory.set(id,value);
  if(local)try{localStorage.setItem(key+id,value)}catch{local=false}
 }
 const stats=document.querySelector('#stats');
 const fields=[...document.querySelectorAll('fieldset[data-key]')];
 const state=i=>[0,1].map(j=>read(i+'.'+j));
 const solved=v=>/[FR]$/.test(v);
 const complete=i=>state(i).every(solved);
 const url=i=>'lesson-'+String(i).padStart(2,'0')+'.html';
 const note=()=>local?'Progress stays in this browser.':'Storage unavailable. Progress lasts on this page only.';
 function refresh(){
  if(n){
   fields.forEach((field,j)=>{
    const value=read(n+'.'+j);
    const msg=field.querySelector('p');
    const ok=solved(value);
    field.querySelectorAll('button').forEach((btn,k)=>{
     btn.disabled=ok||value.includes((btn.dataset.original ?? String(k)));
     btn.classList.toggle('right',ok&&k===Number(field.dataset.key));
    });
    msg.textContent=ok?((value==='F'?'Correct on the first attempt. ':'Correct after review. ')+msg.dataset.why):value?'Try again. Revisit the worked example and explain which rule applies.':'';
   });
   stats.textContent=state(n).filter(solved).length+'/2 correct. '+note();
   return;
  }
  const ids=Array.from({length:10},(_,i)=>i+1);
  const count=ids.filter(complete).length;
  const last=Number(read('last'));
  const target=ids.includes(last)&&!complete(last)?last:ids.find(i=>!complete(i));
  const scores=ids.flatMap(state);
  document.querySelector('#path h2').textContent=count+' of 10 lessons complete';
  document.querySelector('progress').value=count;
  stats.textContent=scores.filter(x=>x==='F').length+' correct on first attempt · '+scores.filter(x=>x.endsWith('R')).length+' correct after review. '+note();
  const go=document.querySelector('.study-go');
  go.href=target?url(target):'#Case-Study';
  go.textContent=target?(!last?'Start':'Continue')+' · Lesson '+target+' →':'Try a case study →';
  const review=document.querySelector('#review');
  review.replaceChildren();
  for(const i of ids){
   const missed=state(i).some(x=>x&&!solved(x));
   const badge=document.querySelector('[data-status="'+i+'"]');
   badge.textContent=complete(i)?'✓ Complete':missed?'Review recommended':read('seen'+i)?'In progress':'';
   if(missed){
    const a=document.createElement('a');
    a.href=url(i)+'#worked';
    a.textContent='Review lesson '+i+' · '+badge.closest('li').querySelector('h4').textContent;
    review.append(a,document.createElement('br'));
   }
  }
 }
 if(n){
  save('last',String(n));save('seen'+n,'1');
  fields.forEach((field,j)=>field.querySelectorAll('button').forEach((btn,k)=>{
   btn.onclick=()=>{
    const id=n+'.'+j,prev=read(id);
    if(solved(prev)||prev.includes((btn.dataset.original ?? String(k))))return;
    save(id,prev+(k===Number(field.dataset.key)?(prev?'R':'F'):(btn.dataset.original ?? String(k))));
    refresh();
   };
  }));
 }
 refresh();
 window.addEventListener('pageshow',refresh);
 window.addEventListener('storage',refresh);
})();
