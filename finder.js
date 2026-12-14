(() => {
 const get=id=>document.getElementById(id);
 const finder=get('finder'),query=finder.querySelector('input'),subject=get('subject'),level=get('level');
 const cards=[...document.querySelectorAll('#gallery article[data-topic]')];
 const plan=get('lab-plan'),notes=get('observations'),modes=[...plan.querySelectorAll('.plan-modes button')];
 const drafts=new Map();
 let active,mode;
 const normalize=s=>s.toLowerCase().replace(/graphs/g,'graph').replace(/[^a-z0-9]+/g,' ').trim();
 function filter(){
  const words=normalize(query.value).split(' ');
  let count=0;
  for(const card of cards){
   const text=normalize(card.textContent+' '+card.dataset.tags);
   card.hidden=!!((subject.value&&card.dataset.topic!==subject.value)||(level.value&&card.dataset.level!==level.value)||!words.every(word=>text.includes(word)));
   if(!card.hidden)count++;
  }
  for(const group of document.querySelectorAll('.lab-group'))group.hidden=![...group.querySelectorAll('article[data-topic]')].some(card=>!card.hidden);
  finder.querySelector('[role=status]').textContent=count?count+' of '+cards.length+' activities':'No matches. Try another topic or reset filters.';
 }
 function choose(i){
  mode=i;
  modes.forEach((button,j)=>button.setAttribute('aria-pressed',String(j===i)));
  get('task').textContent=active.querySelector('template').content.children[i].textContent;
  notes.placeholder=['My prediction, what happened and why…','Hypothesis, inputs, observations and limitations…','Group predictions, evidence and discussion…'][i];
  notes.value=drafts.get(active.id+i)||'';
 }
 notes.oninput=()=>drafts.set(active.id+mode,notes.value);
 modes.forEach((button,i)=>button.onclick=()=>choose(i));
 get('download').onclick=()=>{
  const text=['Math & AI Lab',get('plan-name').textContent,get('plan-meta').textContent,modes[mode].textContent,get('launch').href,'',get('task').textContent,'',notes.value].join('\n');
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  link.download=active.id+'-'+modes[mode].textContent+'.txt';link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
 };
 for(const topic of [...new Set(cards.map(c=>c.dataset.topic))].sort())subject.add(new Option(topic,topic));
 for(const card of cards){
  const title=card.querySelector('h3').textContent,link=card.querySelector('.gallery-copy a');
  const action=document.createElement('button');
  action.className='plan-open';action.textContent='Activity guide';
  action.setAttribute('aria-label','Activity guide for '+title);
  action.onclick=()=>{
   active=card;
   get('plan-name').textContent=title;
   get('plan-meta').textContent=card.querySelector('.lab-meta').textContent;
   get('launch').href=card.id==='thinkxp'?'thinkxp.html#tx-demo-title':link.href;
   choose(0);plan.showModal();plan.scrollTop=0;
  };
  link.classList.add('lab-open-primary');
  link.after(action);
 }
 query.oninput=subject.onchange=level.onchange=filter;
 get('clearLabs').onclick=()=>{query.value=subject.value=level.value='';filter();query.focus()};
 window.addEventListener('pageshow',filter);
 finder.hidden=false;filter();
})();
