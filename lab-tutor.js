(()=>{
 const $=s=>document.querySelector(s);
 const labels='Propositions|Logical operators|Negating universal claims|Quantifiers and witnesses|Implications|Contraposition|Induction base case|Inductive step|Set intersection|Function composition|Reflexive relations|Divisibility and order|Greatest common divisors|Remainders and cycles|Geometric sequences|Finite sums|Initial conditions|Repeated substitution|Product rule|Pigeonhole principle|Combinations|Permutations|Degree sum|Euler trails|Euler’s formula|Vertex colouring|Preorder traversal|Inorder traversal'.split('|');
 const topics=labTopics.concat(extendedTopics,practiceBank.map(([tags,...items],i)=>['d'+(i+1),'Discrete mathematics',labels[i],tags,...items,'Change one assumption in the problem. Would the same reasoning still work? Compare your prediction with the course lesson.','courses/discrete-mathematics-for-ai/tutor.html?topic='+(i+1)]));
 const lookup=new Map(topics.map(t=>[t[0],t])),select=$('#topics'),subject=$('#subject'),lesson=$('#lesson'),status=$('#lesson-status'),key='mathai.practice.2';
 let records={},persistent=true,current='',mode=0,practiceCount=0;
 try{const loaded=JSON.parse(localStorage.getItem(key)||'null');if(loaded&&typeof loaded==='object'&&!Array.isArray(loaded))records=loaded;else for(const id of JSON.parse(localStorage.getItem('mathai.practice.1')||'[]'))if(lookup.has(id))records[id]={guided:1};}catch{persistent=false;}
 for(const id of Object.keys(records))if(!lookup.has(id)||!records[id]||typeof records[id]!=='object')delete records[id];
 function add(parent,tag,text,action){const el=document.createElement(tag);el.textContent=text;if(action){el.type='button';el.addEventListener('click',action);}parent.append(el);return el;}
 function record(id){return records[id]||(records[id]={});}
 function save(){try{localStorage.setItem(key,JSON.stringify(records));}catch{persistent=false;}progress();}
 const areas=[...new Set(topics.map(t=>t[1]))];subject.append(new Option('All subjects',''));for(const area of areas)subject.append(new Option(area,area));
 function populate(){select.replaceChildren();const groups=new Map();for(const [id,area,title] of topics){if(subject.value&&area!==subject.value)continue;if(!groups.has(area)){const g=document.createElement('optgroup');g.label=area;select.append(g);groups.set(area,g);}groups.get(area).append(new Option(title,id));}}
 function progress(){const solved=Object.values(records).filter(r=>r.guided||r.independentCorrect).length,attempts=Object.values(records).reduce((s,r)=>s+(r.independentAttempts||0),0),correct=Object.values(records).reduce((s,r)=>s+(r.independentCorrect||0),0);$('#progress-summary').textContent=solved+' of '+topics.length+' topics practised · '+correct+'/'+attempts+' independent answers correct';const box=$('#history');box.replaceChildren();add(box,'p',persistent?'Saved in this browser only.':'This session only.');for(const [id,r] of Object.entries(records)){if(!r.guided&&!r.independentAttempts)continue;add(box,'button',lookup.get(id)[2]+' · '+(r.independentCorrect?'Independent practice ✓':r.guided?'Guided practice ✓':'Needs review'),()=>choose(id));}$('#clear').hidden=!Object.keys(records).length;}
 function choose(id,nextMode=0){if(!lookup.has(id))return;const area=lookup.get(id)[1];if(subject.value&&subject.value!==area){subject.value=area;populate();}select.value=id;current=id;render(nextMode);}
 function recommend(){const pool=topics.filter(t=>!subject.value||t[1]===subject.value);const t=pool.find(t=>records[t[0]]?.independentAttempts&&!records[t[0]]?.independentCorrect)||pool.find(t=>!records[t[0]]?.guided&&!records[t[0]]?.independentCorrect)||pool.find(t=>!records[t[0]]?.independentCorrect)||pool[0];if(t){choose(t[0],records[t[0]]?.guided?2:0);$('#topic-title').focus();}}
 $('#recommend').onclick=recommend;$('#clear').onclick=()=>{if(!confirm('Clear all MathAI Tutor practice records on this device?'))return;records={};try{localStorage.removeItem('mathai.practice.1');}catch{}save();};
 window.addEventListener('storage',e=>{if(e.key!==key)return;try{records=JSON.parse(e.newValue||'{}');progress();}catch{}});
 const modes=[...$('#modes').children];
 const modeHelp=['Build intuition from a worked example.','Use progressive hints and learn from mistakes.','Answer independently. Your first response counts; then review the explanation.','Apply the idea to a new situation or explore a related resource.'];
 function resourceLink(resource){const l=add(lesson,'a','Open related lesson or lab ↗');l.href='/'+resource;l.target='_blank';l.rel='noopener';}
 function render(nextMode){
  mode=nextMode;const [id,area,title,tags,example,question,h1,h2,a,why,b,fb,c,fc,reflection,resource]=lookup.get(current);
  if(window!==top)parent.postMessage({mathaiTopic:id},location.origin);
  $('#area').textContent=area;$('#topic-title').textContent=title;$('#mode-help').textContent=modeHelp[mode];modes.forEach((m,i)=>m.setAttribute('aria-pressed',String(i===mode)));lesson.replaceChildren();status.textContent='';
  if(mode===0){add(lesson,'h3','Understand the idea');add(lesson,'p',example);const details=add(lesson,'details','');add(details,'summary','See a worked checkpoint');add(details,'p',question);add(details,'p','Answer: '+a+'. '+why);add(lesson,'button','Practise with hints →',()=>render(1));resourceLink(resource);}
  else if(mode===3){add(lesson,'h3','Predict and explore');add(lesson,'p',reflection);resourceLink(resource);add(lesson,'p','Record your prediction, test one change, and explain what happened.');const label=add(lesson,'label','My reflection (optional, not graded)');label.htmlFor='reflection-note';const note=add(lesson,'textarea','');note.id='reflection-note';note.rows=3;note.placeholder='What did you predict? What did you observe?';add(lesson,'p','Reflection is temporary and is not transmitted or saved.');}
  else{
   const independent=mode===2;const fresh=independent?TutorPractice.generate(id):null;
   add(lesson,'small',independent?(fresh?'New practice problem':'Recall checkpoint'):'Guided checkpoint').className='practice-type';
   add(lesson,'h3',fresh?fresh.prompt:question);
   if(independent&&!fresh)add(lesson,'p','This topic currently has one curated checkpoint. The independent result measures recall, not mastery.').className='muted';
   const clues=add(lesson,'div','');let hint;
   if(!independent){let count=0;hint=add(lesson,'button','Show hint 1',()=>{add(clues,'p',[h1,h2][count++]).className='hint';hint.textContent='Show hint 2';hint.hidden=count===2;});}
   const answers=add(lesson,'div','');answers.id='answers';const feedback=add(lesson,'p','');feedback.id='feedback';feedback.setAttribute('role','status');let finished=false;
   const choices=fresh?fresh.choices.map(value=>[value,value===fresh.answer?fresh.explanation:'Correct answer: '+fresh.answer+'. '+fresh.explanation]):[[a,why],[b,fb],[c,fc]];
   const correct=fresh?fresh.answer:a;
   for(let n=choices.length;n>0;n--){const [value,note]=choices.splice(Math.floor(Math.random()*n),1)[0];const btn=add(answers,'button',value,()=>{
    if(finished)return;const ok=value===correct;btn.disabled=true;btn.className=ok?'correct':'incorrect';feedback.textContent=(ok?'Correct. ':'Not quite. ')+note;
    if(independent){const r=record(id);r.independentAttempts=(r.independentAttempts||0)+1;if(ok)r.independentCorrect=(r.independentCorrect||0)+1;save();}
    if(independent||ok){finished=true;for(const x of answers.children){x.disabled=true;if(x.textContent===correct)x.classList.add('correct');}if(hint)hint.hidden=true;if(!independent){record(id).guided=1;save();}
     if(independent&&!ok)add(lesson,'button','Review with hints',()=>render(1));
     add(lesson,'button',independent&&fresh?'Try another problem':independent?'Review explanation':'Try independent practice',()=>render(independent?(fresh?2:0):2));
     add(lesson,'button','Explore this idea →',()=>render(3));
    }
   });}
  }
 }
 modes.forEach((btn,i)=>btn.onclick=()=>render(i));subject.onchange=()=>{populate();choose(select.value);};select.onchange=()=>choose(select.value);
 const words=s=>new Set((s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>w.length>1&&!/^(the|do|does|explain|how|what|are|is|in|for|and|on|with|me|of|to|an|can|help|my|you|find|solve|please)$/.test(w)).map(w=>w.replace(/s$/,'').replace(/colour/g,'color')));
 function search(value){const q=words(value),box=$('#results');box.replaceChildren();const phrase=value.toLowerCase().trim().replace(/colour/g,'color');const matches=topics.map(([id,area,title,tags])=>{const name=words(title),terms=words(tags),sub=words(area);const exact=title.toLowerCase().replace(/colour/g,'color').includes(phrase)?12:0;return [id,exact+[...q].reduce((s,t)=>s+(name.has(t)?5:terms.has(t)?3:sub.has(t)?1:0),0)];}).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,6);
  $('#notice').textContent=matches.length?'Choose a matching guided topic.':'No matching prepared topic. Try a shorter concept name or browse the subjects. This tutor does not answer arbitrary questions.';
  for(const [id] of matches)add(box,'button',lookup.get(id)[2],()=>{choose(id);box.replaceChildren();$('#notice').textContent='Selected '+lookup.get(id)[2];$('#topic-title').focus();});
 }
 $('#search-form').onsubmit=e=>{e.preventDefault();search($('#search-form input').value);};
 for(const id of ['algebra','gradient','python','probability','metricdim','gnn'])add($('#quick-topics'),'button',lookup.get(id)[2],()=>{choose(id);$('#topic-title').focus();});
 populate();progress();$('#notice').textContent='Search '+topics.length+' guided topics. Your search stays in this browser.';
 const id=new URLSearchParams(location.search).get('topic');choose(lookup.has(id)?id:'vectors');
})();
