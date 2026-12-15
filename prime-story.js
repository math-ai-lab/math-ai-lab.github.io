(()=>{
'use strict';
const $=id=>document.getElementById(id);
const panels=[...document.querySelectorAll('#app section')],tabs=[...document.querySelectorAll('.tabs a')];
function show(jump){
 const id=location.hash.slice(1);
 const node=$(id);
 const index=panels.findIndex(s=>s.contains(node));
 const i=index>=0?index:(Object.hasOwn(legacy,id)?legacy[id]:0);
 panels.forEach((s,k)=>{
  s.hidden=k!==i;
  if(k===i)tabs[k].setAttribute('aria-current','step');else tabs[k].removeAttribute('aria-current');
 });
 if(id==='book')$('book').open=true;
 if(jump && (index>=0||Object.hasOwn(legacy,id))){
  const h=panels[i].querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true});
  document.querySelector('.tabs').scrollIntoView({block:'start'});
 }
}
const legacy={"fair-table": 0, "fair-glow": 0, "story-box-art": 0, "story-box-state": 0, "story-title": 0, "mission-primes": 0, "mission-dial": 0, "mission-open": 0, "story-start": 0, "story-dial": 2, "dial-title": 2, "story-wheel": 2, "story-ticks": 2, "story-hand": 2, "story-number": 2, "story-turn-label": 2, "story-cells": 2, "story-beat": 2, "story-turn": 2, "story-why-button": 2, "story-why": 2, "why-title": 2, "story-feedback": 2, "story-finale-link": 2, "story-outcome-art": 2, "story-math": 2, "story-reset": 2, "more-locks": 1, "edition": 1, "question": 1, "intro": 1, "mod-example": 1, "bases": 1, "pred-status": 1, "rule": 1, "step": 1, "run": 1, "reset": 1, "step-title": 1, "step-flow": 1, "flow-start": 1, "flow-product": 1, "flow-base": 1, "flow-keep": 1, "flow-mod": 1, "step-meaning": 1, "sequence": 1, "status": 1, "ledger": 1, "step-list": 1, "result": 1, "result-title": 1, "result-summary": 1, "reveal-path": 1, "reveal-half": 1, "reveal-square": 1, "reveal-return": 1, "factor-strip": 1, "math": 1, "proof": 1, "rsa-finale": 0, "rsa-title": 0, "rsa-graphic": 0, "rsa-status-title": 0, "rsa-status-copy": 0, "watcher-view": 0, "rsa-next": 0, "rsa-reset": 0, "shor-stage": 2, "show-repeat": 2, "repeat-machine": 2, "shor-explain": 2};
addEventListener('hashchange',()=>show(true));
show(true);
const speak=(id,t)=>{$(id).textContent=t};
const solved=new Set(),log=[];
const examples={21:{q:7,e:5,d:5,m:2},33:{q:11,e:3,d:7,m:5}};
function mail(state){
 const n=+$('rsa').value,{q,e,d,m}=examples[n],phi=2*(q-1);
 const c=m**e%n,original=c**d%n;
 speak('plain',m);
 speak('keycalc','n = 3 × '+q+' = '+n+'. φ(n) = 2 × '+(q-1)+' = '+phi+'. Public exponent e = '+e+'. Choose d = '+d+' because '+e+' × '+d+' = '+(e*d)+' = '+((e*d-1)/phi)+' × '+phi+' + 1.');
 for(const line of ['Encrypt · '+m+'^'+e+' = '+m**e+' ≡ '+c+' (mod '+n+')','Decrypt · '+c+'^'+d+' ≡ '+original+' (mod '+n+')']){
  const row=document.createElement('p');row.textContent=line;$('keycalc').append(row);
 }
 $('mail').className='art '+state;
 speak('digit',state==='locked'?c:original);
 speak('caption',state==='locked'?'Locked':state?'Recovered':'Message');
 $('encrypt').disabled=!!state;$('decrypt').disabled=state!=='locked';
 speak('sent',state==='locked'?'An observer sees '+c+' instead of '+m+'. Press Decrypt.':state?'Ali recovered '+original+'. '+(n===21?'Try lock 33 to compare the keys.':'Compare the public and private exponents under Show the math.'):'Try · Use Ali’s public key to lock the message.');
 if(state==='locked')$('decrypt').focus();else if(state){log.push('RSA '+n+' · '+m+' → '+c+' → '+original);$('rsa-reset').focus()}
}
$('rsa').onchange=()=>{ $('keys').open=false;mail('') };
mail('');
$('encrypt').onclick=()=>mail('locked');
$('decrypt').onclick=()=>mail('opened');
$('rsa-reset').onclick=()=>{mail('');$('encrypt').focus()};
const tiles=document.querySelector('.tiles');
function preview(){
 tiles.classList.remove('snapped');
 speak('left',$('a').value||'?');speak('right',$('b').value||'?');
 speak('product','Check your pair to see the product.');
 speak('pairmsg',$('lock').value==='21'?'Try · A prime has only two positive divisors. Start with the smallest odd prime. Which number goes with it?':'Try · Find two primes whose product is '+$('lock').value+'.');
}
function choose(){
 $('pair').reset();speak('number',$('lock').value);preview();
}
$('lock').onchange=choose;$('pair').oninput=preview;
const prime=n=>{if(n<2)return false;for(let j=2;j*j<=n;j++)if(n%j===0)return false;return true};
$('pair').onsubmit=e=>{
 e.preventDefault();
 const n=+$('lock').value;
 const fields=[$('a'),$('b')],bad=fields.find(f=>!/^\d+$/.test(f.value)||+f.value<1);
 if(bad){speak('pairmsg','Enter a positive whole number in each box.');bad.focus();return}
 const [a,b]=fields.map(f=>+f.value);
 speak('product',a+' × '+b+' = '+a*b);
 const ok=a*b===n&&prime(a)&&prime(b);
 const msg=a*b!==n?'The product is too '+(a*b<n?'small':'large')+'. Change one number and try again.':
 !ok?'The product matches, but both entries must be prime. 1 has just one positive divisor and '+n+' is composite.':
 'Correct! Both tiles are prime.'+(n===21?' These primes unlock the private exponent calculation.':n===35?' Try the challenge lock, 77.':' Challenge solved!');
 speak('pairmsg',msg);log.push(n+' · '+a+' × '+b+' · '+msg);
 if(ok){solved.add(n);tiles.classList.add('snapped');speak('solved','Locks solved · '+[...solved].join(', ')+' ('+solved.size+'/3)')}
};
choose();
let k=0,r=1,guess=0,base=2,position=1;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const tried=new Map();
for(let j=0;j<21;j++){
 const angle=j*2*Math.PI/21;
 const t=document.createElementNS('http://www.w3.org/2000/svg','text');
 t.setAttribute('x',80+51*Math.sin(angle));t.setAttribute('y',83-51*Math.cos(angle));t.setAttribute('font-size',9);t.setAttribute('fill','#d8e8ff');t.textContent=j;$('marks').append(t);
}
function draw(){
 speak('counter','Step '+k);speak('rem',r);
 position+=(r-position%21+21)%21;
 $('hand').style.transform='rotate('+(position*360/21)+'deg)';
 const chip=document.createElement('span');chip.textContent=r;chip.setAttribute('aria-label','Step '+k+', remainder '+r);$('trail').append(chip);
 const row=document.createElement('div');row.textContent=base+'^'+k+' = '+base**k+' · remainder '+r+' modulo 21';$('powers').append(row);
}
function restart(){
 k=0;r=1;guess=0;position=1;base=+$('base').value;speak('mult',base);
 $('guess').reset();$('guess').hidden=false;$('step').disabled=true;
 $('trail').replaceChildren();$('powers').replaceChildren();$('math').open=false;
 $('answer').hidden=$('proof').hidden=true;
 speak('rhythm','Predict a step or choose a shared factor to test this base.');draw();
}
function record(result,why,math){
 speak('answer',why);speak('proof',math);
 $('history').hidden=$('answer').hidden=$('proof').hidden=false;
 const line='Base '+base+' · '+result;
 log.push('Prediction · '+guess+' · '+line);
 tried.set(base,line);$('results').replaceChildren();
 for(const text of tried.values()){const li=document.createElement('li');li.textContent=text;$('results').append(li)}
 speak('compare',tried.has(2)&&tried.has(5)?'Bases 2 and 5 both return at step 6. Why does only one split the lock? Compare their halfway remainders.':'Try bases 2 and 5. Compare their first returns and halfway values.');
 $('step').disabled=true;$('again').focus();
}
restart();
$('base').onchange=restart;
$('again').onclick=()=>{restart();$('prediction').focus()};
function start(prediction){
 guess=prediction;$('guess').hidden=true;
 const g=gcd(base,21);
 if(g>1){
  speak('rhythm',(guess==='shared factor'?'Correct! ':'A shortcut! ')+base+' shares a factor with 21. No dial turns needed.');
  record('Direct factor '+g,'The shared factor splits 21 immediately. Powers of this base cannot return to 1 modulo 21.','gcd('+base+', 21) = '+g+'. The other factor is 21 ÷ '+g+' = '+21/g+'.');return;
 }
 $('step').disabled=false;$('step').focus();
 speak('rhythm',(guess==='shared factor'?'No shared factor greater than 1.':'Your prediction is step '+guess+'.')+' Press Next step once per turn.');
}
$('guess').onsubmit=e=>{e.preventDefault();start(+$('prediction').value)};
$('direct').onclick=()=>start('shared factor');
$('step').onclick=()=>{
 if($('step').disabled)return;
 k++;r=r*base%21;draw();
 if(r!==1){speak('rhythm','Step '+k+' · remainder '+r+'. '+(k===guess?'No return yet. Keep going.':'Try the next step.'));return}
 const result='Period '+k;
 speak('rhythm',(guess===k?'Correct!':'You predicted '+guess+'.')+' First return at step '+k+'. '+result+'.');
 if(k%2){
  record(result+' · odd','There is no whole halfway step. The period is valid, but this method needs an even one. Try another base.',base+'^'+k+' ≡ 1 (mod 21), but '+k+' ÷ 2 is not an integer.');return;
 }
 const mid=base**(k/2)%21,lo=gcd(mid-1,21),hi=gcd(mid+1,21);
 $('trail').children[k/2].className='half';
 const useful=lo>1&&lo<21;
 const math=base+'^'+k+' ≡ 1 (mod 21). Halfway, '+base+'^'+k/2+' ≡ '+mid+' (mod 21). Since '+mid+'² − 1 is divisible by 21, test its two factors. gcd('+mid+' − 1, 21) = '+lo+' and gcd('+mid+' + 1, 21) = '+hi+'.';
 record(result+' · halfway '+mid+' · '+(useful?'factors '+lo+' and '+hi:'no split'),
  'Step '+k/2+' is halfway. '+(useful?'The neighbours of '+mid+' share useful factors with 21. Open Show the math to see how they reveal the primes.':'The remainder is 20, one below 21, equivalent to −1. The two GCDs give only 1 and 21. An even period alone is not enough.'),math);
};
$('reset').onclick=()=>{
 if((log.length||$('notes').value||$('reflection').value||guess)&&!confirm('Clear all lab progress, trial notes and reflection?'))return;
 $('rsa').value='21';$('base').value='2';tried.clear();$('results').replaceChildren();$('history').hidden=true;
 mail('');solved.clear();log.length=0;speak('solved','');$('lock').value='21';choose();restart();
 $('notes').value=$('reflection').value='';
 document.querySelectorAll('#app details').forEach(d=>d.open=false);
 history.replaceState(null,'',location.pathname+location.search);show(false);$('encrypt').focus({preventScroll:true});$('app').scrollIntoView();
};
function manual(print){
 const page=document.implementation.createHTMLDocument('Prime Lock · Math & AI Lab');
 page.documentElement.lang='en';
 const meta=page.createElement('meta');meta.name='viewport';meta.content='width=device-width, initial-scale=1';page.head.append(meta);
 const add=(tag,s)=>{const el=page.createElement(tag);el.textContent=s;page.body.append(el);return el};
 const style=page.createElement('style');style.textContent='body{margin:5%;max-width:760px;font:12pt/1.5 system-ui;color:#152b49;overflow-wrap:anywhere}h2{color:#06665e}p{white-space:pre-wrap}';page.head.append(style);
 add('h1','Math & AI Lab · The Prime Lock');
 add('p','Name __________________   Registration no. ______________');
 add('p','Predict → Try → Explain · Learn how a private message, two primes and a period connect.');
 add('h2','1 · Send a private message');add('p','Predict what an observer sees. Encrypt and decrypt with locks 21 and 33. Compare e and d using ed ≡ 1 (mod φ(n)). Current lock · '+$('rsa').value+' · '+$('caption').textContent+' '+$('digit').textContent);
 add('h2','2 · Find the primes');add('p','Test pairs for 21, 35 and 77. Explain why a correct product alone is insufficient.');
 add('h2','3 · Spot the rhythm');add('p','Predict the first return to 1. Check for a shared factor first. Otherwise multiply by the base and keep the remainder modulo 21. Compare 2, 5, 4, 3, 6 and 7. Why do equal periods sometimes give different outcomes? Which part uses a quantum computer?');
 add('p','Base '+base+' · Prediction · '+(guess||'____')+'   Remainders · '+[...$('trail').children].map(c=>c.textContent).join(' → '));
 add('h2','Trial record');add('p',log.join('\n')+'\n'+$('notes').value+'\nCalculations ____________________________________');
 add('h2','What does the repeating pattern tell you that trial division doesn’t?');add('p',$('reflection').value||'__________________________________________');
 add('p','Instructor remarks __________________________________');
 add('a','Open the lab').href=location.origin+location.pathname;
 const url=URL.createObjectURL(new Blob(['<!doctype html>'+page.documentElement.outerHTML],{type:'text/html;charset=utf-8'}));
 if(print){
  const frame=document.createElement('iframe');
  frame.style.cssText='position:fixed;width:0;height:0;border:0';
  frame.title='Printable Prime Lock manual';
  frame.onload=()=>{frame.contentWindow.onafterprint=()=>frame.remove();frame.contentWindow.print()};
  frame.src=url;document.body.append(frame);
 }
 else{const a=document.createElement('a');a.href=url;a.download='Prime-Lock-Manual.html';a.click()}
 setTimeout(()=>URL.revokeObjectURL(url),60000);
}
$('download').onclick=()=>manual(false);$('print').onclick=()=>manual(true);
})();
