'use strict';
function startTutor({weeks,concepts,url,answer,passed,read}){
 const $=s=>document.querySelector(s);
 const names=concepts.flat();
 const ids=names.map((_,i)=>i);
 const week=i=>1+Math.floor(i/2);
 const missed=i=>answer(week(i),1+i%2)!=null&&!passed(week(i),1+i%2);
 const open=i=>!passed(week(i),1+i%2);
 const labs={8:'math-mini-labs.html#sets',9:'math-mini-labs.html#functions',12:'number-theory-arcade.html#pack',13:'number-theory-arcade.html#scan',14:'sequence-labs.html#simulator',25:'two-step-colour-challenge.html'};
 const params=new URLSearchParams(location.search);
 const pinned=Number(params.get('topic'))-1;
 const preferred=Number(params.get('week')||read('last'));
 const local=ids.filter(i=>week(i)===preferred);
 const initial=names[pinned]?pinned:(params.has('week')?local.find(open)??local[0]:ids.find(missed))??local.find(open)??ids.find(open)??0;
 const tried=new Set();
 names.forEach((name,i)=>$('#topic').add(new Option(week(i)+' · '+name,i)));
 function append(parent,tag,label){
  const el=document.createElement(tag);
  el.textContent=label;
  $(parent).append(el);
  return el;
 }
 function show(i,focus=true){
  const n=week(i),part=1+i%2,data=practiceBank[i];
  $('#topic').value=i;
  $('#week').textContent='Week '+n+' · '+weeks[n-1][0];
  $('h2').textContent=names[i];
  $('#reason').textContent=missed(i)?'You missed this checkpoint. Try a different example, then return to the lesson.':passed(n,part)?'You passed this checkpoint. Test your understanding with another example.':'Try the problem first. If you need help, reveal one hint at a time.';
  $('#resources').replaceChildren();
  function link(label,path){append('#resources','a',label+' ↗').href=path}
  link('Read the lesson',url(n)+'#'+weeks[n-1][part][0]);
  if(labs[i])link('Open mini lab','../../'+labs[i]);
  else link('More practice',url(n)+(n===1?'#challenge':n===7?'#diagnostic':'#practice'));
  link('Lesson checkpoint',url(n)+'#checkpoint');
  $('#rule').textContent=data[1];
  $('#problem').textContent=data[2];
  for(const id of ['#answers','#feedback','#clues'])$(id).replaceChildren();
  const hint=$('#hint'),next=$('#next');
  let count=0;
  hint.hidden=false;
  hint.textContent='Show hint 1';
  next.hidden=true;
  hint.onclick=()=>{
   append('#clues','p','Hint '+(count+1)+' · '+data[3+count++]);
   hint.textContent='Show hint 2';
   hint.hidden=count===2;
  };
  const choices=[5,7,9];
  for(let k=2;k>0;k--){
   const j=Math.floor(Math.random()*(k+1));
   [choices[k],choices[j]]=[choices[j],choices[k]];
  }
  choices.forEach(k=>{
   const b=append('#answers','button',data[k]);
   b.onclick=()=>{
    $('#feedback').replaceChildren();
    append('#feedback','p',(k===5?'Correct. ':'Try again. ')+data[k+1]);
    b.disabled=true;
    if(k!==5)return;
    b.className='win';
    $('#answers').querySelectorAll('button').forEach(a=>a.disabled=true);
    tried.add(i);
    hint.hidden=true;
    const rest=ids.slice(i+1).concat(ids.slice(0,i)).filter(j=>!tried.has(j));
    const target=rest.find(missed)??rest.find(open)??rest[0];
    next.hidden=false;
    next.textContent=target==null?'Return to course progress':'Next · '+names[target]+' →';
    next.onclick=()=>{if(target==null)location.href='./';else show(target)};
   };
  });
  if(focus)$('h2').focus();
 }
 $('#topic').onchange=e=>show(Number(e.target.value));
 // Rank local topic vocabulary using inverse document frequency.
 const terms=s=>new Set((s.toLowerCase().match(/[a-z]+/g)||[]).filter(t=>t.length>1&&!/^(is|are|for|the|an|do|how|can|and|or|not|of|in|to|what|if|then|question)$/.test(t)).map(t=>t.replace(/s$/,'')));
 const docs=practiceBank.map((row,i)=>terms(names[i]+' '+row[0]));
 $('form').onsubmit=e=>{
  e.preventDefault();
  const q=terms($('input').value.replace(/\b(and|or|not)\b/gi, m=>({and:"conjunction",or:"disjunction",not:"negation"})[m.toLowerCase()]));
  const scores=docs.map(()=>0);
  q.forEach(t=>{
   const hits=ids.filter(i=>docs[i].has(t));
   hits.forEach(i=>scores[i]+=Math.log(29/hits.length));
  });
  const matches=ids.filter(i=>scores[i]>0).sort((a,b)=>scores[b]-scores[a]).slice(0,3);
  $('#matches').replaceChildren();
  $('#result').textContent=matches.length?'Choose a matching exercise below.':'No matching topic. Try “contrapositive” or choose a concept below.';
  matches.forEach(i=>{append('#matches','button',names[i]).onclick=()=>show(i)});
 };
 show(initial,false);
}
