(()=>{
 const $=s=>document.querySelector(s);
 const labels='Propositions|Logical operators|Negating universal claims|Quantifiers and witnesses|Implications|Contraposition|Induction base case|Inductive step|Set intersection|Function composition|Reflexive relations|Divisibility and order|Greatest common divisors|Remainders and cycles|Geometric sequences|Finite sums|Initial conditions|Repeated substitution|Product rule|Pigeonhole principle|Combinations|Permutations|Degree sum|Euler trails|Euler’s formula|Vertex colouring|Preorder traversal|Inorder traversal'.split('|');
 const topics=labTopics.concat(practiceBank.map(([tags,...items],i)=>['d'+(i+1),'Discrete mathematics',labels[i],tags,...items,'Change one assumption in the problem. Would the same reasoning still work? Compare your prediction with the lesson in the course tutor.','courses/discrete-mathematics-for-ai/tutor.html?topic='+(i+1)]));
 const lookup=new Map(topics.map(t=>[t[0],t]));
 const key='mathai.practice.1';
 let history=[],persistent=true;
 try{history=JSON.parse(localStorage.getItem(key)||'[]').filter(id=>lookup.has(id))}catch{persistent=false}
 const select=$('#topics'),groups=new Map();
 function add(parent,tag,text,action){
  const el=document.createElement(tag);
  el.textContent=text;
  if(action)el.onclick=action;
  parent.append(el);
  return el;
 }
 for(const [id,area,title] of topics){
  if(!groups.has(area))groups.set(area,add(select,'optgroup',''));
  groups.get(area).label=area;
  groups.get(area).append(new Option(title,id));
 }
 function list(){
  const box=$('#history');
  box.replaceChildren();
  add(box,'p',history.length+' of '+topics.length+' solved. '+(persistent?'Saved in this browser only.':'This session only.'));
  history.forEach(id=>add(box,'button',lookup.get(id)[2],()=>{choose(id);$('details').open=false}));
  $('#clear').hidden=!history.length;
 }
 window.addEventListener("storage",e=>{
  if(e.key!==key)return;
  try{history=JSON.parse(e.newValue||"[]").filter(id=>lookup.has(id));list()}catch{}
 });
 function save(){
  try{localStorage.setItem(key,JSON.stringify(history))}catch{persistent=false}
  list();
 }
 $('#clear').onclick=()=>{history=[];save()};
 const modes=[...$('#modes').children],lesson=$('#lesson');
 function choose(id){select.value=id;render(0)}
 function render(mode){
  const [id,area,title,tags,example,question,h1,h2,a,why,b,fb,c,fc,reflection,resource]=lookup.get(select.value);
  if(window!==top)parent.postMessage({mathaiTopic:id},location.origin);
  $('#area').textContent=area;
  $('h2').textContent=title;
  modes.forEach((m,i)=>m.setAttribute('aria-pressed',String(i===mode)));
  lesson.replaceChildren();
  if(mode===0){
   add(lesson,'p',example);
   add(lesson,'button','Try with hints →',()=>render(1));
  }else if(mode===3){
   add(lesson,'h3','Predict before you explore');
   add(lesson,'p',reflection);
   const l=add(lesson,'a',id.startsWith('d')&&/^d\d/.test(id)?'Open course tutor ↗':'Open related Lab resource ↗');
   l.href='/'+resource;l.target='_blank';l.rel='noopener';
   add(lesson,'p','What changed your prediction? Explain it in one sentence.');
  }else{
   add(lesson,'h3',question);
   const clues=add(lesson,'div','');
   let hint;
   if(mode===1){
    let count=0;
    hint=add(lesson,'button','Show hint 1',()=>{
     add(clues,'p',[h1,h2][count++]).className='hint';
     hint.textContent='Show hint 2';hint.hidden=count===2;
    });
   }
   const answers=add(lesson,'div','');answers.id='answers';
   const feedback=add(lesson,'p','');feedback.id='feedback';
   const choices=[[a,why],[b,fb],[c,fc]];
   for(let n=3;n;n--){
    const [value,note]=choices.splice(Math.floor(Math.random()*n),1)[0];
    const btn=add(answers,'button',value,()=>{
     btn.disabled=true;
     feedback.textContent=(value===a?'Correct. ':'Try again. ')+note;
     if(value!==a)return;
     btn.className='correct';
     for(const x of answers.children)x.disabled=true;
     if(hint)hint.hidden=true;
     history=[id,...history.filter(x=>x!==id)];save();
     add(lesson,'button','Explore this idea →',()=>render(3));
    });
   }
  }
 }
 modes.forEach((btn,i)=>btn.onclick=()=>render(i));
 select.onchange=()=>render(0);
 const words=s=>new Set((s.toLowerCase().match(/[a-z]+/g)||[]).filter(w=>w.length>1&&!/^(the|do|does|explain|how|what|are|is|in|for|and|on|with|me|of|to|an|can|help|my|you)$/.test(w)).map(w=>w.replace(/s$/,'').replace('colour','color')));
 $('form').onsubmit=e=>{
  e.preventDefault();
  const q=words($('input').value),box=$('#results');
  box.replaceChildren();
  const matches=topics.map(([id,area,title,tags])=>{
   const name=words(title),terms=words(tags),subject=words(area);
   return [id,[...q].reduce((s,t)=>s+(name.has(t)?4:terms.has(t)?2:subject.has(t)?1:0),0)];
  }).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,4);
  $('#notice').textContent=matches.length?'Choose a guided topic.':'No match yet. Choose a subject below or try “vectors”.';
  matches.forEach(([id])=>add(box,'button',lookup.get(id)[2],()=>{choose(id);box.replaceChildren();$('#notice').textContent='Selected '+lookup.get(id)[2];select.focus()}));
 };
 list();
 const id=new URLSearchParams(location.search).get('topic');
 choose(lookup.has(id)?id:'vectors');
})();
