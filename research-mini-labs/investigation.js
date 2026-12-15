(()=>{
'use strict';
const $=id=>document.getElementById(id),all=q=>[...document.querySelectorAll(q)];
const lab=$('main').dataset.lab,panels=all('.lab-card'),links=all('.steps a');
const title=document.querySelector('h1').textContent;
function view(scroll){
 const target=$(location.hash.slice(1));
 const current=panels.find(p=>p.contains(target))||panels[0];
 panels.forEach((p,i)=>{
  p.hidden=p!==current;
  if(p===current)links[i].setAttribute('aria-current','step');
  else links[i].removeAttribute('aria-current');
 });
 if(scroll&&target&&current.contains(target)){
  const heading=current.querySelector('h2');heading.tabIndex=-1;heading.focus({preventScroll:true});
  document.querySelector('.steps').scrollIntoView({block:'start'});
 }
}
addEventListener('hashchange',()=>view(true));view(true);
$('start').onclick=()=>{
 if(location.hash!==links[0].hash)history.pushState(null,'',links[0].hash);
 view(false);
 const first=panels[0].querySelector('button');
 first.focus({preventScroll:true});
 first.scrollIntoView({block:'center'});
};
function record(text){
 const li=document.createElement('li');li.textContent=text;$('records').append(li);
}
const feedback={
 'missing-edge':[['A ring with a missing cable also gives this path.','An intact path has the same visible edges.','Correct. Both histories fit the same observation. A previous snapshot could distinguish them.']],
 'forecast-coverage':[
 ['Check the volatile days. The fixed band misses three of them and one calm day.','Correct. The fixed band misses three volatile days and one calm day.','The combined rate hides a difference. One calm day and three volatile days fall outside.'],
 ['The fixed band misses three volatile days and falls short of the target.','Correct. Adjusted covers eight in each group. It loses one calm-day hit and gains one volatile-day hit. This sample cannot guarantee future performance.','Only adjusted reaches eight hits in both groups. Equal overall coverage does not imply equal group coverage.']],
 'pattern-or-proof':[
 ['Three checks leave infinitely many inputs untested. Try to find a composite output.','Correct. We have evidence for three inputs. A single composite output would settle the claim.','No failure has been shown yet. Find an input with a composite output.'],
 ['Ten successful checks leave the other integers untested.','Correct. One of any two consecutive integers is even, so their product is even.','Try n = 3. Its square is 9, which is odd.']]
};
all('.response').forEach((out,i)=>{
 const buttons=[...out.previousElementSibling.querySelectorAll('button')];
 buttons.forEach((button,j)=>button.onclick=()=>{
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  out.textContent=feedback[lab][i][j];
  record(out.closest('section').querySelector('h2').textContent+' · '+button.textContent+' — '+out.textContent);
 });
});
if(lab==='missing-edge'){
 const cut=$('edge-cut'),out=document.querySelector('[data-result]'),nodes=all('#edge-lab circle');
 function reconnect(){
  cut.removeAttribute('visibility');nodes.forEach(n=>n.classList.remove('changed'));
  $('edge-title').textContent='Six sensors in a ring with cable 6–1 marked for removal';
  out.textContent='Choose a count to test your prediction.';
 }
 document.querySelector('[data-reset]').onclick=reconnect;
 all('[data-choice]').forEach(b=>b.onclick=()=>{
  cut.setAttribute('visibility','hidden');nodes[0].classList.add('changed');nodes[5].classList.add('changed');
  $('edge-title').textContent='After removal, sensors 1 and 6 have one neighbour each.';
  out.textContent=(b.dataset.choice==='2'?'Correct. ':'Count the two ends. ')+'Sensors 1 and 6 now receive one message each. The other four still receive two.';
  record('Prediction · '+b.textContent+'. '+out.textContent);
 });
 let round,scores;
 function draw(){
  $('scores').replaceChildren();
  scores.forEach((v,i)=>{
   const cell=document.createElement('span'),num=document.createElement('b');
   cell.textContent='Node '+(i+1);num.textContent=v;cell.append(num);
   if(v!==2**round)cell.className='changed';
   $('scores').append(cell);
  });
  const changed=scores.flatMap((v,i)=>v===2**round?[]:[i+1]);
  $('round').textContent='Round '+round+' · Intact ring score at every sensor = '+2**round+'. Different on the path (gold) · '+(changed.join(', ')||'none')+'.'+(round===3?' Sensor 3 first changes at round 3. Every sensor now differs from its ring score.':'');
  $('advance').disabled=round===3;
  if(round)record('Round '+round+' · Path scores '+scores.join(', ')+' · Ring score '+2**round);
 }
 $('rewind').onclick=()=>{round=0;scores=Array(6).fill(1);draw()};$('rewind').click();
 $('advance').onclick=()=>{scores=scores.map((_,i)=>(scores[i-1]||0)+(scores[i+1]||0));round++;draw()};
}
if(lab==='forecast-coverage'){
 const errors={calm:[.2,.4,.5,.6,.7,.8,.9,1,2,3.5],volatile:[1,1.3,1.7,2,2.4,2.8,3,4,4.6,5]};
 function days(rule,group){
  return (group==='all'?Object.keys(errors):[group]).flatMap(g=>errors[g].map((e,i)=>{
   const w=rule==='fixed'?3:g==='calm'?1:4;
   return {day:g+' '+(i+1),e,w,hit:e<=w};
  }));
 }
 const hits=data=>data.filter(d=>d.hit).length;
 const width=data=>data.reduce((n,d)=>n+2*d.w,0)/data.length;
 function dots(id,data){
  $(id).replaceChildren();
  for(const d of data){
   const mark=document.createElement('span');mark.textContent=d.hit?'✓':'×';mark.className=d.hit?'hit':'miss';$(id).append(mark);
  }
 }
 function row(id,values){
  const tr=$(id).insertRow();values.forEach(v=>tr.insertCell().textContent=v);
 }
 const initial=days('fixed','all');
 dots('headline',initial.sort((a,b)=>b.hit-a.hit));
 for(const rule of ['fixed','adapted'])row('comparison',[rule==='fixed'?'Fixed':'Adjusted',hits(days(rule,'calm')),hits(days(rule,'volatile')),width(days(rule,'all'))+'°C']);
 function draw(save){
  const rule=$('fc-rule').value,group=$('fc-group').value,data=days(rule,group);
  dots('days',data);$('fc-rows').replaceChildren();
  data.forEach(d=>row('fc-rows',[d.day,d.e,d.w,d.hit?'Yes':'No']));
  $('fc-progress').value=100*hits(data)/data.length;
  const text=(rule==='fixed'?'Fixed':'Adjusted')+' · '+group+' · '+hits(data)+' of '+data.length+' covered ('+$('fc-progress').value+'%). Mean full width '+width(data)+'°C.';
  $('fc-result').textContent=text;if(save)record(text);
 }
 $('fc-rule').onchange=$('fc-group').onchange=()=>draw(true);draw(false);
}
if(lab==='pattern-or-proof'){
 const form=$('proof-lab-form'),input=$('proof-lab-n');
 all('[data-n]').forEach(b=>b.onclick=()=>{input.value=b.dataset.n;form.requestSubmit()});
 form.onsubmit=e=>{
  e.preventDefault();const n=input.valueAsNumber;
  if(!Number.isInteger(n)||n<0||n>10000)return;
  const v=n*(n+1)+41;let d=2;while(d*d<=v&&v%d!==0)d++;
  const composite=d*d<=v;
  $('equation').textContent=n+' × '+(n+1)+' + 41 = '+v+(composite?' = '+d+' × '+v/d:'');
  $('equation').classList.toggle('found',composite);
  const msg=composite?'Counterexample found. One composite output disproves the claim.':'Prime for this input. Try another value before drawing a general conclusion.';
  $('proof-lab-output').textContent=msg;record($('equation').textContent+' · '+msg);
 };
}
$('reset').onclick=()=>{
 if(($('records').childElementCount||$('reflection').value||$('notes').value)&&!confirm('Clear all trials and notes and return to scene 1?'))return;
 history.replaceState(null,'',location.pathname+location.search);window.scrollTo(0,0);location.reload();
};
function manual(print){
 const page=document.implementation.createHTMLDocument(title);page.documentElement.lang='en';
 const style=page.createElement('style');style.textContent='body{font:12pt/1.55 system-ui;margin:5%;max-width:760px;color:#122c49;overflow-wrap:anywhere}h2{color:#06665e}p{white-space:pre-wrap}';page.head.append(style);
 const meta=page.createElement('meta');meta.name='viewport';meta.content='width=device-width,initial-scale=1';page.head.append(meta);
 function add(tag,text){const el=page.createElement(tag);el.textContent=text;page.body.append(el);return el}
 add('h1',title+' · Math & AI Lab');add('p','Name __________________   Registration no. ______________');
 add('p',$('goal').textContent);add('a','Open the experiment').href=location.origin+location.pathname;
 panels.forEach((p,i)=>{
  add('h2',(i+1)+' · '+p.querySelector('h2').textContent);
  p.querySelectorAll(':scope > p:not([role])').forEach(t=>add('p',t.textContent));
  if(lab==='forecast-coverage'&&i===1)add('p','Fixed half-width 3°C. Adjusted half-width 1°C on calm days and 4°C on volatile days. Compare the counts in each group.');
  if(lab==='pattern-or-proof'&&i===1)add('p','Try 3, 39, 40 and 41. For a composite output, give its factorisation.');
  const choices=[...p.querySelectorAll('[data-choice],[data-answer]')];
  if(choices.length)add('p',choices.map(b=>b.textContent).join(' / '));
 });
 add('h2','Trial record');all('#records li').forEach(t=>add('p',t.textContent));
 add('p','Observations and calculations\n'+($('notes').value||'______________________________'));
 add('h2','Independent challenge');add('p',panels[2].querySelector('details:last-of-type p').textContent);
 add('h2','Reflection');add('p',document.querySelector('label[for=reflection]').textContent);add('p',$('reflection').value||'______________________________');
 add('h2','Research links');all('.lab-card a').forEach(a=>{add('a',a.textContent).href=a.href;add('p','')});
 add('p','Instructor remarks __________________________');
 const url=URL.createObjectURL(new Blob(['<!doctype html>'+page.documentElement.outerHTML],{type:'text/html;charset=utf-8'}));
 if(print){
  const frame=document.createElement('iframe');frame.style.cssText='position:fixed;width:0;height:0;border:0';frame.title='Printable manual';
  frame.onload=()=>{frame.contentWindow.onafterprint=()=>frame.remove();frame.contentWindow.print()};
  frame.src=url;document.body.append(frame);
 }else{const link=document.createElement('a');link.href=url;link.download=lab+'-manual.html';link.click()}
 setTimeout(()=>URL.revokeObjectURL(url),60000);
}
$('download').onclick=()=>manual(false);$('print').onclick=()=>manual(true);
})();
