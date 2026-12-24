(()=>{
'use strict';
const root=document.querySelector('.af-page');if(!root)return;
const qs=(s,p=root)=>p.querySelector(s),qa=(s,p=root)=>Array.from(p.querySelectorAll(s));
qa('.af-micro').forEach(section=>{
 const box=qs('.af-micro-choices',section),out=qs('.af-micro-status',section);
 if(!box||!out)return;
 qa('button',box).forEach(b=>b.addEventListener('click',()=>{
  qa('button',box).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  out.textContent=b.dataset.answer==='1'?'Correct. '+out.dataset.feedback:'Not quite. Try again using the example above.';
 }));
});
const fmt=(v,n=3)=>Number(v.toFixed(n)).toString();
const pct=v=>fmt(v*100,1)+'%';
const bar=(items,max=1)=>'<div class="af-bars">'+items.map(([name,value,label])=>'<div class="af-bar"><span>'+name+'</span><span class="af-track"><i style="width:'+Math.max(0,Math.min(100,max?value/max*100:0))+'%"></i></span><strong>'+label+'</strong></div>').join('')+'</div>';
const svg=(s,label)=>'<svg viewBox="0 0 460 230" role="img" aria-label="'+label+'">'+s+'</svg>';
const point=(x,y,color,label)=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+color+'"/><text x="'+(x+8)+'" y="'+(y-8)+'">'+label+'</text>';
const axes='<path d="M30 115H430M230 12V218" fill="none" stroke="#afc6ce" stroke-width="1.5"/><text x="417" y="107">x</text><text x="238" y="20">y</text>';
qa('[data-micro-lab]').forEach(lab=>{
 const control=qs('.af-control',lab),out=qs('.af-result',lab),vis=qs('.af-visual',lab);
 const get=s=>qs(s,control);
 const val=s=>Number(get(s).value);
 function render(){
  const kind=lab.dataset.microLab;
  if(kind==='matrix'){
   const x=val('#mx'),y=val('#my'),mode=get('#matrix-type').value;
   let xx=x,yy=y;if(mode==='stretch')xx=2*x;else if(mode==='rotate'){xx=-y;yy=x}
   const p=(a,b)=>[230+18*a,115-18*b];
   let [px,py]=p(x,y),[qx,qy]=p(xx,yy);
   vis.innerHTML=svg(axes+'<line x1="230" y1="115" x2="'+px+'" y2="'+py+'" stroke="#427aab" stroke-width="3"/><line x1="230" y1="115" x2="'+qx+'" y2="'+qy+'" stroke="#087267" stroke-width="4" stroke-dasharray="6 3"/>'+point(px,py,'#427aab','Input')+point(qx,qy,'#087267','Output'),'Input and transformed vector');
   out.textContent='('+x+', '+y+') → ('+xx+', '+yy+')';return;
  }
  if(kind==='pca'){
   let mode=get('#pca-type').value,pts=mode==='equal'?[[-2,-2],[-1,-1],[1,1],[2,2]]:[[-2,0],[2,0],[0,-1],[0,1]];
   let line=mode==='equal'?'<line x1="140" y1="205" x2="320" y2="25" stroke="#087267" stroke-width="4"/>':'<line x1="85" y1="115" x2="375" y2="115" stroke="#087267" stroke-width="4"/>';
   vis.innerHTML=svg(axes+line+pts.map(([x,y])=>point(230+40*x,115-40*y,'#285c98','')).join(''),'Centered data points and first principal direction')+bar([['Retained',mode==='equal'?1:.8,mode==='equal'?'100%':'80%'],['Discarded',mode==='equal'?0:.2,mode==='equal'?'0%':'20%']]);
   out.textContent=mode==='equal'?'One diagonal component retains 100% of variance.':'One horizontal component retains 80% of variance.';return;
  }
  if(kind==='binomial'){
   const n=val('#sample-n'),p=val('#sample-p')/100,mean=n*p,sd=Math.sqrt(n*p*(1-p));
   qs('#sample-p-label',lab).textContent=pct(p);
   // Exact probabilities via recurrence for moderate n; endpoints handled explicitly.
   let probs=Array(n+1).fill(0);if(p===0)probs[0]=1;else if(p===1)probs[n]=1;else{probs[0]=(1-p)**n;for(let k=1;k<=n;k++)probs[k]=probs[k-1]*(n-k+1)/k*p/(1-p)}
   const max=Math.max(...probs,1e-12),w=395/(n+1);
   const rects=probs.map((v,k)=>'<rect x="'+(42+k*w)+'" y="'+(190-150*v/max)+'" width="'+Math.max(1,w-.4)+'" height="'+(150*v/max)+'" fill="#26887d"/>').join('');
   vis.innerHTML=svg('<path d="M42 25V190H438" fill="none" stroke="#afc6ce"/>'+rects+'<text x="8" y="38">'+fmt(max,2)+'</text><text x="38" y="210">0</text><text x="426" y="210">'+n+'</text><text x="170" y="220">Number of successes</text>','Exact binomial probability distribution');
   out.textContent='Expected count '+fmt(mean)+' · SD '+fmt(sd)+' · proportion SD '+fmt(sd/n);return;
  }
  if(kind==='threshold'){
   const t=val('#cutoff')/100; let pairs=[[.9,1],[.8,0],[.7,1],[.55,1],[.4,0],[.2,0]],tp=0,fp=0,fn=0,tn=0;
   pairs.forEach(([s,y])=>{if(s>=t){if(y)tp++;else fp++}else{if(y)fn++;else tn++}});
   qs('#cutoff-label',lab).textContent=fmt(t,2);
   vis.innerHTML=bar([['True positive',tp,String(tp)],['False positive',fp,String(fp)],['False negative',fn,String(fn)],['True negative',tn,String(tn)]],6);
   out.textContent='Precision: '+(tp+fp?pct(tp/(tp+fp)):'undefined')+' · Recall: '+pct(tp/(tp+fn))+' · Cost (3×FN + FP): '+(3*fn+fp);return;
  }
  if(kind==='line'){
   const eta=val('#fit-rate')/100,steps=val('#fit-steps');let w=0,b=0,loss=0;
   const x=[0,1,2],y=[1,3,5],mean=a=>a.reduce((a,b)=>a+b,0)/a.length;
   for(let i=0;i<steps;i++){let err=x.map((v,j)=>w*v+b-y[j]);const dw=2*mean(err.map((e,j)=>e*x[j])),db=2*mean(err);w-=eta*dw;b-=eta*db}
   loss=mean(x.map((v,j)=>(w*v+b-y[j])**2));
   const yMax=Math.max(6,b,w*2+b),yMin=Math.min(0,b,w*2+b),px=v=>42+180*v,py=v=>200-(v-yMin)/(yMax-yMin)*165;
   vis.innerHTML=svg('<path d="M42 18V200H430" fill="none" stroke="#afc6ce"/><line x1="'+px(0)+'" y1="'+py(b)+'" x2="'+px(2)+'" y2="'+py(2*w+b)+'" stroke="#087267" stroke-width="4"/>'+x.map((v,j)=>point(px(v),py(y[j]),'#356c9d','('+v+','+y[j]+')')).join('')+'<text x="408" y="218">x</text>','Training points and current model line');
   qs('#fit-steps-label',lab).textContent=steps;
   out.textContent='w='+fmt(w)+' · b='+fmt(b)+' · mean squared loss '+fmt(loss,5);return;
  }
  if(kind==='regression'){
   let x=val('#cafe-temp');qs('#cafe-temp-label',lab).textContent=x;
   vis.innerHTML=bar([['Fitted line',2*x,fmt(2*x)],['Training mean',46,'46']],65);
   out.textContent='At '+x+'°C: fitted prediction '+(2*x)+' sales; baseline prediction 46. '+(x<20||x>26?'Outside training range: extrapolation.':'Within observed temperature range.');return;
  }
  if(kind==='xor'){
   let d=JSON.parse(qs('.af-xor-data',lab).textContent)[get('#xor-steps').value];
   vis.innerHTML=bar(d.p.map((p,i)=>[['00','01','10','11'][i],p,fmt(p,3)]));
   out.textContent='Training accuracy '+pct(d.acc)+' · binary cross-entropy '+fmt(d.loss,4)+' (training rows only)';return;
  }
  if(kind==='attention'){
   let a=val('#query-a')/10,b=val('#query-b')/10,s=[a/Math.sqrt(2),2*b/Math.sqrt(2)],mx=Math.max(...s),ex=s.map(v=>Math.exp(v-mx)),w=ex.map(v=>v/(ex[0]+ex[1]));
   qs('#attention-query',lab).textContent='Query ('+fmt(a)+', '+fmt(b)+')';
   vis.innerHTML=bar([['Key 1 → 10',w[0],pct(w[0])],['Key 2 → 30',w[1],pct(w[1])]]);
   out.textContent='Weighted value: '+fmt(w[0]*10+w[1]*30)+' · weights sum to 1';return;
  }
  if(kind==='workflow'){
   let query=get('#agent-query').value,aliases={'registration deadline':'A','when must i register':'A','python workshop':'B','tutorial venue':'C','where is the tutorial':'C','python workshop platform':'B'},docs={A:'Registration deadline: 15 January.',B:'Python workshop uses Google Colab.',C:'Tutorial venue: Room 12.'};
   let norm=(query.toLowerCase().match(/[a-z0-9]+/g)||[]).join(' '),source=Object.hasOwn(aliases,norm)?aliases[norm]:null;
   vis.innerHTML='<ol><li>Normalize input</li><li>Check reviewed intent</li><li>'+(source?'Match source '+source+' → quote evidence':'No approved match → request clarification')+'</li></ol>';
   out.textContent=source?'Source '+source+': '+docs[source]:'Abstain: no approved intent. Ask for a supported question.';return;
  }
 }
 control.addEventListener('input',render);control.addEventListener('change',render);
 let reset=qs('[data-micro-reset]',lab);if(reset)reset.addEventListener('click',()=>{qa('input,select',control).forEach(x=>{if(x.tagName==='SELECT')x.selectedIndex=0;else x.value=x.defaultValue});render()});
 render();
});
})();
