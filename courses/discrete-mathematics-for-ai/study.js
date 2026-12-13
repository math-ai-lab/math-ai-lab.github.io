(() => {
'use strict';
// Section, question, alternatives, correct index and reasoning.
const weeks = [
['Propositional logic',
 ['definitions','Which sentence has a truth value?',['Open the file.','Seven is even.','Is seven odd?'],1,'A false statement is still a proposition. Commands and questions do not assert anything.'],
 ['concepts','If P is true and Q is false, which expression is true?',['P AND Q','NOT P','P OR Q'],2,'Inclusive OR needs at least one true input. P supplies it.']],
['Quantifiers',
 ['negation','What disproves “Every file is encrypted”?',['One unencrypted file','One encrypted file','A list of encrypted files'],0,'A single exception refutes a universal claim.'],
 ['quantifiers','On {2, 3, 4}, which claim holds?',['Every number is even','Some number is odd','No number is odd'],1,'The number 3 witnesses the existential claim.']],
['Equivalence and proof',
 ['equivalence','Which is equivalent to P → Q?',['Q → P','P AND Q','(NOT P) OR Q'],2,'Both expressions fail only when P is true and Q is false.'],
 ['contraposition','What is the contrapositive of “If it rains, the path gets wet”?',['If the path stays dry, it did not rain.','If the path gets wet, it rained.','If it does not rain, the path stays dry.'],0,'Reverse the direction and negate both parts.']],
['Induction',
 ['structure','For an induction proof starting at n = 1, which base case is needed?',['P(0)','P(1)','P(2)'],1,'The base case establishes the first claim in the chain.'],
 ['proof','Assuming 1 + ⋯ + k = k(k + 1)/2, what do we add for the next case?',['k','2k','k + 1'],2,'The next sum includes exactly one new term, k + 1.']],
['Sets and functions',
 ['operations','Which set is the intersection of {1, 2} and {2, 3}?',['{1, 3}','{2}','{1, 2, 3}'],1,'Only 2 belongs to both sets.'],
 ['composition','If f(x) = x + 1 and g(x) = 2x, what is f(g(3))?',['7','8','6'],0,'First double 3 to get 6, then add 1.']],
['Relations and orders',
 ['properties','Which property requires aRa for every a?',['Symmetry','Transitivity','Reflexivity'],2,'Reflexivity relates each element to itself.'],
 ['orders','Under divisibility on {2, 3, 6}, how do 2 and 3 compare?',['2 divides 3','They are incomparable','3 divides 2'],1,'Neither divides the other, even though both divide 6.']],
['Number theory',
 ['gcd','How many identical packs can you make at most from 36 pens and 24 cards with nothing left?',['12','6','24'],0,'The pack count must divide both totals. Their greatest common divisor is 12.'],
 ['remainders','If today is Monday, what day is it in 17 days?',['Tuesday','Wednesday','Thursday'],2,'17 = 2 × 7 + 3. Move three days beyond Monday.']],
['Sequences and series',
 ['geometric','A sequence starts at 3 and doubles each step. What is its fourth term?',['12','24','48'],1,'The four terms are 3, 6, 12 and 24.'],
 ['series','What is the sum of the first five positive odd numbers?',['25','15','35'],0,'Add 1 + 3 + 5 + 7 + 9 to get 25.']],
['Recurrences',
 ['initial','Why does aₙ = aₙ₋₁ + 2 for n ≥ 1 need an initial value?',['To choose the step size','To determine a unique sequence','To ensure even terms'],1,'Starting at 0 or 1 gives different sequences with the same step.'],
 ['substitution','If a₀ = 2 and aₙ = 3aₙ₋₁, what is a₂?',['6','12','18'],2,'Apply the rule twice. The terms are 2, 6 and 18.']],
['Counting principles',
 ['stages','Choose one of 3 models and one of 4 datasets. All pairs are allowed. How many runs?',['12','7','4'],0,'Each of the three models has four choices. Multiply 3 by 4.'],
 ['pigeonhole','Ten files occupy three folders. At least how many files must the fullest folder contain?',['3','5','4'],2,'Three per folder fits only nine. A 4, 3, 3 split shows four is attainable.']],
['Permutations and combinations',
 ['group','How many unordered pairs of distinct features can you choose from five?',['20','10','25'],1,'Five choices times four gives 20 ordered pairs. Divide by two to ignore order.'],
 ['rank','How many ways can five finalists take gold and silver, without ties?',['10','25','20'],2,'There are five choices for gold and four remaining choices for silver.']],
['Graphs and Euler routes',
 ['degree','An undirected graph has 7 edges. What is its total degree?',['14','7','21'],0,'Each edge contributes two endpoints to the degree sum.'],
 ['euler','A connected undirected graph has exactly two odd-degree vertices. Which route exists?',['An Euler circuit','An open Euler trail','No Euler trail'],1,'The two odd vertices are the endpoints of a trail using every edge once.']],
['Planarity and colouring',
 ['faces','A connected plane graph has 6 vertices and 8 edges. How many faces, including the exterior?',['2','3','4'],2,'Euler’s formula gives F = 2 − V + E = 4.'],
 ['coloring','How many colours are needed at minimum to properly colour the vertices of a triangle?',['3','2','1'],0,'All three vertices are pairwise adjacent, so each needs a distinct colour.']],
['Rooted trees',
 ['preorder','A has left leaf B and right leaf C. What is the preorder traversal?',['B A C','A B C','B C A'],1,'Visit the root before the left and right subtrees.'],
 ['inorder','For the same binary tree with root A, left leaf B and right leaf C, what is inorder?',['B C A','A B C','B A C'],2,'Visit the left subtree, the root and then the right subtree.']]
];
const week=Number(document.currentScript.dataset.week);
const concepts=[
 ['Statements and truth values','Logical operators'],['Negating a universal claim','Quantifiers and witnesses'],
 ['Equivalent implications','Contraposition'],['The base case','The induction step'],
 ['Set intersection','Function composition'],['Reflexive relations','Divisibility and order'],
 ['Greatest common divisors','Remainders and cycles'],['Geometric sequences','Finite sums'],
 ['Initial conditions','Repeated substitution'],['Product rule','Pigeonhole principle'],
 ['Combinations','Ranked outcomes'],['Degree sum','Euler trails'],
 ['Euler’s formula','Vertex colouring'],['Preorder traversal','Inorder traversal']
];
const key='mathailab.discrete.v1.';
const url=n=>'lectures/lecture-'+String(n).padStart(2,'0')+'.html';
const guide=n=>n===7?'lesson-path':'lesson-guide';
const temp=new Map();
let local=true;
function save(k,v){
 temp.set(k,v);
 try{localStorage.setItem(key+k,v)}catch{local=false}
}
function read(k){
 if(!local)return temp.get(k);
 try{return localStorage.getItem(key+k)}catch{local=false;return temp.get(k)}
}
function panel(){
 const el=document.createElement('section');
 el.className='study';
 return el;
}
const status=()=>local?'Saved in this browser only.':'Storage unavailable. Progress lasts on this page only.';
const answer=(n,i)=>read(n+'.'+i);
const passed=(n,i)=>answer(n,i)===String(weeks[n-1][i][3]);
const done=n=>passed(n,1)&&passed(n,2);
const total=()=>weeks.filter((_,i)=>done(i+1)).length;
function next(n){
 for(let j=0;j<weeks.length;j++){
  const target=(n+j)%weeks.length+1;
  if(!done(target))return target;
 }
}
if(document.currentScript.dataset.tutor){startTutor({weeks,concepts,url,answer,passed,read});return}
if(!week){
 const box=panel();
 document.querySelector('.current-lesson').before(box);
 const units=[...document.querySelectorAll('.learning-unit')].slice(0,4);
 const cards=[...document.querySelectorAll('.learning-card')].slice(0,weeks.length);
 function dashboard(){
  const count=total(),last=Number(read('last'));
  const active=weeks[last-1]&&!done(last)?last:next(last||0);
  const revisions=[];
  cards.forEach((card,i)=>{
   const n=i+1;
   const badge=card.querySelector('.learning-badge');
   if(!badge)return;
   const missed=[1,2].filter(j=>answer(n,j)!=null&&!passed(n,j));
   for(const j of missed)revisions.push('<a href="'+url(n)+'#'+weeks[i][j][0]+'">Week '+n+' · '+concepts[i][j-1]+'</a>');
   badge.textContent='Week '+String(n).padStart(2,'0')+(done(n)?' ✓':missed.length?' ↺':'');
   const para=card.querySelector('.resource-information p');
   if(para){
    if(!para.dataset.original)para.dataset.original=para.textContent;
    para.textContent=para.dataset.original+(done(n)?' · Completed':missed.length?' · Review recommended':read('seen'+n)?' · In progress':'');
   }
  });
  const topics=units.map((u,i)=>{
   u.id='topic-'+i;
   const items=[...u.querySelectorAll('.learning-card')];
   return '<a href="#'+u.id+'">'+['Logic & proofs','Sets & numbers','Sequences & counting','Graphs & trees'][i]+' <b>'+items.filter(c=>done(cards.indexOf(c)+1)).length+'/'+items.length+'</b></a>';
  }).join('');
  const anchor=active&&(read('at'+active)||guide(active));
  box.innerHTML='<small>My learning path</small><h2>'+count+' of 14 lessons complete</h2><progress max="14" value="'+count+'" aria-label="Completed lessons"></progress><p>Answer both questions in a lesson checkpoint correctly to complete it. '+status()+'</p><div class="study-topics">'+topics+'</div>'+
   (active?'<a class="study-go" href="'+url(active)+'#'+(/^[-a-z0-9]+$/i.test(anchor)?anchor:guide(active))+'">'+(!last?'Start':active===last?'Continue':'Up next')+' · Week '+active+' · '+weeks[active-1][0]+' →</a>':'<strong>All checkpoints complete. Revisit any topic below.</strong>')+
   (revisions.length?'<details open><summary>Recommended revision</summary>'+revisions.join(' ')+'</details>':'');
 }
 dashboard();
 window.addEventListener('pageshow',dashboard);
 window.addEventListener('storage',dashboard);
 return;
}
const lesson=weeks[week-1],check=panel(),bar=panel();
check.id='checkpoint';
document.querySelector('#lesson-quick-check,#lesson-self-check').after(check);
document.getElementById(guide(week)).after(bar);
save('last',String(week));save('seen'+week,'1');
function update(){
 const score=Number(passed(week,1))+Number(passed(week,2)),target=next(week);
 bar.innerHTML='<small>Week '+week+' of 14 · '+lesson[0]+'</small><div class="study-links"><a href="../#lectures">Course notes</a><a href="#checkpoint">Checkpoint · '+score+'/2</a><a href="../">My progress</a><a href="../tutor.html?week='+week+'">Course tutor</a></div>';
 check.querySelector('.study-result').innerHTML='<strong>'+score+'/2 correct · '+total()+'/14 lessons complete</strong><p>'+status()+'</p>'+(score===2&&target?'<a class="study-go" href="'+url(target).split('/').pop()+'#'+guide(target)+'">Next · '+weeks[target-1][0]+' →</a> ':'')+'<a href="../">View progress</a>';
}
check.innerHTML='<small>Week '+week+' · Independent practice</small><h2>Lesson checkpoint</h2><p>Choose one answer per question. You can retry after reviewing the explanation.</p><div class="study-result" aria-live="polite"></div>';
lesson.slice(1).forEach(([id,prompt,choices,correct,why],idx)=>{
 const i=idx+1,group=document.createElement('fieldset');
 group.innerHTML='<legend>'+i+'. '+prompt+'</legend><div class="study-choices"></div><p role="status"></p>';
 check.lastElementChild.before(group);
 function show(){
  const value=answer(week,i);
  if(value==null)return;
  group.querySelectorAll('button').forEach((b,j)=>{
   b.setAttribute('aria-pressed',String(String(j)===value));
   b.dataset.correct=String(j===correct);
  });
  group.querySelector('p').innerHTML=passed(week,i)?'✓ Correct. '+why:'Try again. '+why+' <a href="#'+id+'">Review this idea</a> · <a href="../tutor.html?topic='+((week-1)*2+i)+'">Practise with hints</a>';
 }
 choices.forEach((label,j)=>{
  const b=document.createElement('button');b.type='button';b.textContent=label;
  b.setAttribute('aria-pressed','false');
  b.onclick=()=>{save(week+'.'+i,String(j));save('last',String(week));save('at'+week,'checkpoint');show();update()};
  group.querySelector('div').append(b);
 });
 show();
});
update();
const sections=[document.getElementById(guide(week)),...document.querySelectorAll('main section[id]')];
let timer;
function remember(){
 if(document.hidden)return;
 const current=sections.filter(s=>s.getClientRects().length && s.getBoundingClientRect().top<innerHeight*.42).pop();
 if(current && read('last')===String(week))save('at'+week,current.id)
}
window.addEventListener('scroll',()=>{clearTimeout(timer);timer=setTimeout(remember,250)},{passive:true});
window.addEventListener('pagehide',()=>{clearTimeout(timer);remember()});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
})();
