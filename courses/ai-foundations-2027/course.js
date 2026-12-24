(() => {
'use strict';
const root=document.querySelector('.af-page'); if(!root)return;
const STORAGE='mathai-af2027-completed-v1', ids=['01-python','02-vectors','03-probability','04-optimization','05-graphs','06-learning','07-modern-ai'];
let completed=new Set();let available=true;
try { const raw=JSON.parse(localStorage.getItem(STORAGE)||'[]'); if(Array.isArray(raw))completed=new Set(raw.filter(x=>ids.includes(x))); } catch {available=false}
const q=(s,p=root)=>p.querySelector(s),qa=(s,p=root)=>Array.from(p.querySelectorAll(s));
const fmt=(v,n=2)=>Number.isFinite(v)?Number(v.toFixed(n)).toString():'undefined';
function update(){
 const p=q('#af-progress'); if(p)p.value=completed.size;
 const t=q('#af-progress-text'); if(t)t.textContent=completed.size+' of 7 modules complete';
 qa('[data-done]').forEach(el=>{el.textContent=completed.has(el.dataset.done)?'✓ Complete':''});
 const mark=q('[data-mark]');if(mark){const done=completed.has(mark.dataset.mark);mark.textContent=done?'✓ Completed — undo':'Mark this module complete';mark.setAttribute('aria-pressed',String(done));}
 const cont=q('#af-continue'); if(cont){let next=ids.find(x=>!completed.has(x));cont.href='lessons/'+(next||ids[0])+'.html'; cont.textContent=next?'Continue learning →':'Review the course →'}
 const note=q('#af-save-note');if(note&&!available)note.textContent='Progress is available for this page only because browser storage is unavailable.';
}
function save(){try{localStorage.setItem(STORAGE,JSON.stringify([...completed]));available=true;}catch{available=false}update()}
const mark=q('[data-mark]'); if(mark)mark.addEventListener('click',()=>{let id=mark.dataset.mark;if(completed.has(id))completed.delete(id);else completed.add(id);save()});
const clear=q('#af-clear'); if(clear)clear.addEventListener('click',()=>{if(confirm('Reset the seven course completion marks? Your separate 24-week roadmap is unaffected.')){completed.clear();save()}});
update();
qa('.af-choice').forEach(b=>b.addEventListener('click',()=>{qa('.af-choice').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));q('#af-check-result').textContent=(b.dataset.correct==='1'?'Correct. ': 'Try again. ')+(b.dataset.correct==='1'?q('#af-check-result').dataset.feedback:'Review the concept and the worked example.');}));
const lab=q('[data-lab]');if(!lab)return;
const control=q('.af-control',lab),visual=q('.af-visual',lab),result=q('.af-result',lab);
let initial=s=>q(s,control); let render;
const html=(s)=>{visual.innerHTML=s};
const bars=(items,max)=>'<div class="af-bars">'+items.map(([name,v,label])=>'<div class="af-bar"><span>'+name+'</span><span class="af-track"><i style="width:'+Math.min(100,Math.max(0,max?100*v/max:0))+'%"></i></span><strong>'+label+'</strong></div>').join('')+'</div>';
const svg=(content,label)=>'<svg viewBox="0 0 460 230" role="img" aria-label="'+label+'">'+content+'</svg>';
const percent=v=>fmt(v*100,1)+'%';
function missing(){
 const drop=initial('#af-mode').value==='observed';const values=[4,8,null,6],numerator=18,n=drop?3:4,m=numerator/n;
 html(bars(values.map((v,i)=>['Session '+(i+1),v??0,v===null?(drop?'Unknown':'0 (assumed)'):v+' min']),8));
 result.textContent='Total 18 min ÷ '+n+' '+(drop?'observed sessions':'sessions after zero-fill')+' = '+m+' min';return result.textContent;
}
function vectors(){
 const x=Number(initial('#af-x').value),y=Number(initial('#af-y').value);
 q('#af-xy',lab).textContent='Query: ('+x+', '+y+')';
 let items=[['Resource A',6,8],['Resource B',4,3],['Resource C',1,0]];
 let scores=items.map(([name,a,b])=>[name,Math.hypot(x,y)?(x*a+y*b)/(Math.hypot(x,y)*Math.hypot(a,b)):null]);
 let originX=70,originY=195,scale=18;
 let lines=items.map(([name,a,b],i)=>'<line x1="'+originX+'" y1="'+originY+'" x2="'+(originX+a*scale)+'" y2="'+(originY-b*scale)+'" stroke="'+['#4986b3','#9d6db4','#e09138'][i]+'" stroke-width="3" stroke-linecap="round"/><text x="'+(originX+a*scale+5)+'" y="'+(originY-b*scale-4)+'">'+name.slice(-1)+'</text>').join('');
 lines+='<line x1="'+originX+'" y1="'+originY+'" x2="'+(originX+x*scale)+'" y2="'+(originY-y*scale)+'" stroke="#00766b" stroke-width="5" stroke-dasharray="6 3"/><circle cx="'+(originX+x*scale)+'" cy="'+(originY-y*scale)+'" r="5" fill="#00766b"/><text x="240" y="36" fill="#00766b">Dashed = query</text>';
 html(svg('<path d="M70 12V195H440" stroke="#a4c5cf" stroke-width="1.5" fill="none"/><text x="12" y="27">Maths</text><text x="350" y="216">Coding</text>'+lines,'Vector directions from a common origin')+bars(scores.map(([n,s])=>[n,s||0,s===null?'Undefined':s.toFixed(2)]),1));
 result.textContent=Math.hypot(x,y)?'Top match: '+scores.slice().sort((a,b)=>b[1]-a[1])[0][0]+' · scores '+scores.map(([n,s])=>s.toFixed(2)).join(', '):'Zero query: cosine similarity is undefined. Ask for preferences.';return result.textContent;
}
function bayes(){
 const p=Number(initial('#af-prior').value)/100; q('#af-prior-value',lab).textContent=percent(p);let tp=100*.8*p,fp=100*.1*(1-p),fn=100*.2*p,tn=100*.9*(1-p);
 html(bars([['Spam flagged',tp,fmt(tp,1)],['Legit flagged',fp,fmt(fp,1)],['Spam missed',fn,fmt(fn,1)],['Legit passed',tn,fmt(tn,1)]],100));
 result.textContent='Expected true matches: '+fmt(tp,1)+' / '+fmt(tp+fp,1)+' total flags · precision '+percent(tp/(tp+fp));return result.textContent;
}
function gradient(){
 const eta=Number(initial('#af-rate').value);q('#af-rate-value',lab).textContent=eta.toFixed(2);
 let w=0,loss=[9],weights=[0];for(let i=0;i<10;i++){w-=eta*2*(w-3);weights.push(w);loss.push((w-3)**2)}
 const max=Math.max(9,...loss),points=loss.map((v,i)=>(48+i*37)+','+(200-v/max*165)).join(' ');
 html(svg('<path d="M48 20V200H430" stroke="#adc5cd" fill="none" stroke-width="1.5"/><polyline points="'+points+'" stroke="#086a63" stroke-width="3" fill="none"/>'+loss.map((v,i)=>'<circle cx="'+(48+i*37)+'" cy="'+(200-v/max*165)+'" r="3" fill="#086a63"/>').join('')+'<text x="5" y="33">'+fmt(max)+'</text><text x="21" y="200">0</text><text x="42" y="218">0</text><text x="406" y="218">10</text><text x="190" y="218">Update</text>','Loss versus update, axis rescaled to each run'));
 result.textContent='w after 1 step: '+fmt(weights[1],4)+' · w after 10: '+fmt(w,4)+' · final loss: '+fmt(loss[10],4)+' (initial 9)';return result.textContent;
}
function graph(){
 let close=initial('#af-close').checked,close2=initial('#af-close2').checked;
 let edges=[['A','B',2],['B','C',1],['C','D',2],['A','D',9],['B','D',6]];
 const availableEdges=edges.filter(([a,b])=>!(close&&a==='B'&&b==='C')&&!(close2&&a==='A'&&b==='B'));
 let paths=[], walk=(at,p,c)=>{if(at==='D'){paths.push([p,c]);return;}availableEdges.forEach(([a,b,w])=>{let next=a===at?b:b===at?a:null;if(next&&!p.includes(next))walk(next,[...p,next],c+w)})};walk('A',['A'],0);
 let best=paths.sort((a,b)=>a[1]-b[1])[0],coords={A:[58,160],B:[150,48],C:[306,48],D:[402,160]};
 const isPath=(a,b)=>best&&best[0].some((v,i)=>i>0&&((v===a&&best[0][i-1]===b)||(v===b&&best[0][i-1]===a)));
 let g=edges.map(([a,b,w])=>{let [x,y]=coords[a],[xx,yy]=coords[b],open=availableEdges.some(e=>e[0]===a&&e[1]===b);return '<line x1="'+x+'" y1="'+y+'" x2="'+xx+'" y2="'+yy+'" stroke="'+(open?isPath(a,b)?'#087b6c':'#7d9cb0':'#cc7858')+'" stroke-width="'+(isPath(a,b)?6:3)+'" '+(!open?'stroke-dasharray="6 5"':'')+'/><text x="'+((x+xx)/2)+'" y="'+((y+yy)/2-6)+'" text-anchor="middle" style="paint-order:stroke;stroke:white;stroke-width:4px">'+w+(!open?' ✕':'')+'</text>'}).join('');
 g+=Object.entries(coords).map(([k,[x,y]])=>'<circle cx="'+x+'" cy="'+y+'" r="19" fill="#163c54"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" style="fill:white;font-weight:700">'+k+'</text>').join('');
 html(svg(g,'Campus graph, thick teal edges show shortest available path'));
 result.textContent=best?'Fastest surviving route: '+best[0].join(' → ')+' · '+best[1]+' min':'No route';return result.textContent;
}
function ml(){
 let k=initial('#af-k').value,metrics=JSON.parse(q('#af-ml-data',lab).textContent),d=metrics[k];
 let names=['Setosa','Versicolor','Virginica'];
 html('<p class="af-mini">Validation only: actual rows / predicted columns</p><table><thead><tr><th>Actual ↓</th>'+names.map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+d.matrix.map((row,i)=>'<tr><th scope="row">'+names[i]+'</th>'+row.map((v,j)=>'<td class="'+(i===j?'af-diag':v?'af-miss':'')+'">'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>'+bars([['Classifier',d.accuracy,percent(d.accuracy)],['Majority baseline',1/3,percent(1/3)]],1));
 result.textContent='k = '+k+' · '+Math.round(d.accuracy*30)+' of 30 validation examples correct. Test labels stay hidden here.';return result.textContent;
}
function retrieval(){
 const query=initial('#af-query').value, docs={A:'Registration deadline: 15 January.',B:'Python workshop uses Google Colab.',C:'Tutorial venue: Room 12.'};
 const stop=new Set(['a','an','the','is','what','when','where','does','use','for','of','in','and']);
 const tokens=s=>new Set((s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>!stop.has(w)));
 let qq=tokens(query), scores=Object.entries(docs).map(([k,v])=>[k,[...tokens(v)].filter(w=>qq.has(w)).length,v]).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
 let threshold=initial('#af-strict').checked?2:1,best=scores[0];
 html(bars(scores.map(([k,s])=>['Source '+k,s,s+' match'+(s===1?'':'es')]),Math.max(1,...scores.map(x=>x[1])))+'<ol>'+scores.map(([k,s,v])=>'<li>Source '+k+': '+v+'</li>').join('')+'</ol>');
 result.textContent=best[1]>=threshold?'Retrieved source '+best[0]+': '+best[2]+(query==='scholarship deadline'?' ⚠ This does NOT answer the scholarship question.':''):'Abstain: no source passes the overlap rule.';return result.textContent;
}
render={missing,vectors,bayes,gradient,graph,ml,retrieval}[lab.dataset.lab];
if(!render)return;
control.addEventListener('input',render);control.addEventListener('change',render);
q('[data-record]',lab).addEventListener('click',()=>{let li=document.createElement('li');li.textContent=result.textContent;const list=q('.af-trials',lab);list.appendChild(li);if(list.children.length>6)list.firstElementChild.remove();});
q('[data-reset]',lab).addEventListener('click',()=>{qa('input,select',control).forEach(el=>{if(el.type==='checkbox')el.checked=el.defaultChecked;else if(el.tagName==='SELECT')el.selectedIndex=0;else el.value=el.defaultValue});q('.af-trials',lab).replaceChildren();render()});
render();
})();
