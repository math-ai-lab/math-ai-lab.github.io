(()=>{
const M=window.CampusMath,$=id=>document.getElementById(id);
const copy={
 classify:['Classification · 3 nearest neighbors','Which vehicle would the model suggest?','Tap the chart or move the two sliders. Try changing just the load and see whether the three nearest trips vote differently.','The three nearest trips vote using Euclidean distance on the two scores. If two trips are equally far from the new trip, the earlier trip ID comes first. Bike or Van here is a prediction from eight fictional examples, not a recommendation for a real delivery.'],
 connect:['Graph theory · Connected components','How similar must trips be to form one group?','Increase the radius to link similar trips. Look for the first radius where all eight belong to one group.','Two trips share an edge when their Euclidean distance in score space is at most the radius. Trips also belong to the same group if a chain of edges connects them. The first connected radius must be one of the pairwise distances: between them, no new edges appear.'],
 fit:['Regression · Ordinary least squares','Can route distance help estimate the load?','Tilt the line and watch the error. Then find the best-fit line and use it to estimate the load for a route distance of your choice.','Each candidate line passes through the sample mean. The line with the smallest mean squared vertical residual has slope Σ(x−x̄)(y−ȳ)/Σ(x−x̄)² and intercept ȳ−slope × x̄. Error shown is in squared load-score units and is measured on these same eight trips, not on new data.']
};
const guidance={
 classify:[
  'When a new delivery comes in, past trips with similar distance and load give you a starting point for choosing a vehicle.',
  'Set the new trip’s distance and load with the sliders, or tap a position on the chart. The eight past trips stay fixed.',
  'The white point is the new trip. Its three closest examples each get one vote. Two or more agreeing votes decide the prediction.'
 ],
 connect:[
  'Group trips with similar distance and load so you can tell which trips belong together under a chosen rule.',
  'Start with a small similarity radius and increase it. A larger radius allows links between less similar trips.',
  'Draw a link when two points are at most the radius apart. Follow links, including indirect chains, to find each group.'
 ],
 fit:[
  'If you know a new route’s distance but not its load, use the past trips to make an estimate.',
  'Tilt the line with the slope slider and check the fitting error. Change the route distance separately to read a different estimate.',
  'The line always passes through the middle of the data (the sample mean). Squaring each vertical gap keeps positive and negative errors from cancelling.'
 ]
};
const examples={
 classify:{
  title:'Keep distance fixed. Increase only the load.',
  presets:[{x:5,y:2.5},{x:5,y:10}],
  inputs:['Distance 5 · Load 2.5','Distance 5 · Load 10'],
  outcomes:[2.5,10].map(y=>{const c=M.classify({x:5,y});return c.vehicle+' · '+c.votes+' of 3 votes';}),
  why:'The new point moves up. Different trips become its closest neighbors, so their votes switch the suggestion from Bike to Van.'
 },
 connect:{
  title:'Find the cutoff between two groups and one.',
  presets:[{radius:2.49},{radius:M.minimum}],
  inputs:['Radius 2.49','Radius '+M.minimum.toFixed(2)],
  outcomes:[M.connect(2.49).groups.length+' groups',M.connect(M.minimum).groups.length+' connected group'],
  why:'At 2.50, trip D links to trip F. That link joins the two groups. Any radius below 2.50 leaves the network split.'
 },
 fit:{
  title:'Keep distance fixed. Change only the line’s slope.',
  presets:[{slope:.2,'fit-x':6},{slope:M.slope,'fit-x':6}],
  inputs:['Distance 6 · Slope 0.200','Distance 6 · Slope '+M.slope.toFixed(3)],
  outcomes:[.2,M.slope].map(m=>'Estimated load '+M.predict(m,6).toFixed(2)+' · Error '+M.mse(m).toFixed(3)),
  why:'The least-squares slope reduces average squared error on the eight sample trips. The estimated load also changes, even though the route distance stays at 6.'
 }
};
const buttons=[...document.querySelectorAll('[data-mode]')];
const svg=$('chart'), x=v=>52+26.8*v,y=v=>251-21.9*v;
const format=(v,n=2)=>v.toFixed(n);
const line=(a,b,stroke,w=1.4,dash='')=>'<line x1="'+x(a.x)+'" y1="'+y(a.y)+'" x2="'+x(b.x)+'" y2="'+y(b.y)+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>';
const dot=(p,r,fill)=>'<circle cx="'+x(p.x)+'" cy="'+y(p.y)+'" r="'+r+'" fill="'+fill+'"/>';
const rect=p=>'<rect x="'+(x(p.x)-5)+'" y="'+(y(p.y)-5)+'" width="10" height="10" rx="1.2" fill="#c6a5ff" transform="rotate(45 '+x(p.x)+' '+y(p.y)+')"/>';
const t=(xx,yy,label,style='')=>'<text x="'+xx+'" y="'+yy+'" fill="#ecedfc" font-size="12" font-family="system-ui,sans-serif" '+style+'>'+label+'</text>';
let grid='';
for(let i=0;i<=10;i+=2){
 grid+=line({x:i,y:0},{x:i,y:10},'#ffffff25',1)+line({x:0,y:i},{x:10,y:i},'#ffffff25',1);
 grid+=t(x(i),y(0)+18,i,'text-anchor="middle"')+t(x(0)-10,y(i)+4,i,'text-anchor="end"');
}
grid+=line({x:0,y:10},{x:0,y:0},'#bac8ed')+line({x:0,y:0},{x:10,y:0},'#bac8ed');
grid+=t(186,292,'Route distance score','text-anchor="middle" font-weight="650"')+t(14,142,'Delivery load score','text-anchor="middle" font-weight="650" transform="rotate(-90 14 142)"');
$('grid').innerHTML=grid;
$('data-rows').innerHTML=M.trips.map(t=>'<tr><th scope="row">'+t.id+'</th><td>'+t.x+'</td><td>'+t.y+'</td><td>'+t.vehicle+'</td></tr>').join('');
let mode='classify', exactRadius=false;
function render(){
 let plot='',extra='',heading='',body='',meaning='';
 const X=Number($('x').value),Y=Number($('y').value),R=Number($('radius').value),FX=Number($('fit-x').value),S=Number($('slope').value);
 for(const [id,v] of [['x',X],['y',Y],['r',R],['fx',FX],['s',S]])$(id+'-out').value=id==='r'&&exactRadius?'2.50 (exact)':id==='s'?format(v,3):v.toString();
 if(mode==='classify'){
  const q={x:X,y:Y},model=M.classify(q);
  for(const n of model.neighbours)plot+=line(q,n,'#f9fbff',1.8,'4 3');
  extra=dot(q,10,'#ffffff44')+dot(q,5,'white');
  heading=model.vehicle+' · '+model.votes+' of 3 votes';
  body='Nearest trips: '+model.neighbours.map(n=>n.id+' ('+n.vehicle+', '+format(n.d)+')').join(', ')+'. Numbers show distance from the new trip.';
  meaning='The model suggests '+model.vehicle+' because more nearby sample trips used it. This is an example-based prediction, not an assessment of vehicle safety or suitability.';
  $('legend-kind').innerHTML='<i class="probe"></i> New trip';
 } else if(mode==='connect'){
  const model=M.connect(R);
  for(const {a,b} of model.edges)plot+=line(a,b,'#8ff2df',1.65);
  heading=model.groups.length===1?'All trips in one group':model.groups.length+' separate groups';
  body=model.edges.length+' '+(model.edges.length===1?'link':'links')+'. '+model.groups.map(g=>'['+g.join(', ')+']').join(' · ');
  const delta=R-M.minimum;
  meaning=delta<-.00000001?'Below the first connected radius ('+format(M.minimum)+'). Some trips can’t reach each other by following these links.':Math.abs(delta)<.00000001?'Just enough to connect all eight. Any smaller radius leaves at least two groups.':'Above the first connected radius ('+format(M.minimum)+'). All eight are connected, but a smaller radius can still connect them.';
  $('legend-kind').textContent='Lines show similarity links';
 } else {
  const f=x=>M.predict(S,x);
  for(const p of M.trips)plot+=line(p,{x:p.x,y:f(p.x)},'#c6a5ff',1.7,'3 3');
  plot+=line({x:0,y:f(0)},{x:10,y:f(10)},'#6ff7dd',2.5);
  plot+=line({x:FX,y:0},{x:FX,y:f(FX)},'#ffc095',1.5,'4 3');
  extra=dot({x:FX,y:f(FX)},5,'#ffc095');
  heading='Estimated load: '+format(f(FX))+' / 10';
  body='At route distance '+FX+'. Mean squared error: '+format(M.mse(S),3)+'. Lower means a closer fit to these eight trips.'+(f(FX)<0||f(FX)>10?' This estimate is outside the 0–10 scale.':'');
  const gap=M.mse(S)-M.mse(M.slope);
  meaning=gap<=1e-9?'This is the lowest mean squared error possible for these eight trips. It doesn’t tell us how well the line predicts deliveries we haven’t seen.':'The best possible error here is '+format(M.mse(M.slope),3)+'. Tilt the line to get closer. Changing the route distance moves the prediction marker but leaves the fitting error unchanged.';
  $('legend-kind').textContent='Dashed segments show errors';
 }
 const labels=M.trips.map(p=>(p.vehicle==='Bike'?dot(p,5,'#66ecd3'):rect(p))+t(x(p.x)+9,y(p.y)-7,p.id,'font-weight="750"')).join('');
 $('marks').innerHTML='<defs><clipPath id="plot-area"><rect x="51" y="31" width="270" height="221"/></clipPath></defs><g clip-path="url(#plot-area)">'+plot+'</g>'+labels+extra;
 if($('verdict').textContent!==heading)$('verdict').textContent=heading;
 $('evidence').textContent=body;
 $('interpretation').textContent=meaning;
 for(const [i,key] of ['before','after'].entries()){
  const values=examples[mode].presets[i];
  $('worked-'+key).setAttribute('aria-pressed',Object.entries(values).every(([id,v])=>Math.abs(Number($(id).value)-v)<1e-9));
 }
}
const reveal=$('reveal'), note=$('reveal-note');
function select(next,reset=false){
 mode=next;
 if(reset){
  exactRadius=false;for(const [id,v] of [['x',5],['y',2.5],['radius',1.5],['slope',.2],['fit-x',6]])$(id).value=v;
 }
 buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
 for(const m of Object.keys(copy))$(m+'-controls').hidden=m!==mode;
 const [lens,title,desc,method]=copy[mode];
 $('lens').textContent=lens;$('heading').textContent=title;$('instructions').textContent=desc;$('method').textContent=method;
 const [why,change,how]=guidance[mode];
 $('guide-why').textContent=why;$('guide-change').textContent=change;$('guide-how').textContent=how;
 const ex=examples[mode];$('worked-heading').textContent=ex.title;$('worked-explain').textContent=ex.why;
 for(const [i,key] of ['before','after'].entries()){
  $('worked-'+key+'-value').textContent=ex.inputs[i];$('worked-'+key+'-result').textContent=ex.outcomes[i];
 }
 reveal.hidden=mode==='classify';note.hidden=true;reveal.textContent=mode==='connect'?'Show first connected radius':'Use the least-squares line';
 render();
}
for(const [i,key] of ['before','after'].entries()){
 $('worked-'+key).onclick=()=>{
  for(const [id,v] of Object.entries(examples[mode].presets[i]))$(id).value=v;
  exactRadius=mode==='connect'&&i===1;note.hidden=true;render();
 };
}
buttons.forEach(b=>b.addEventListener('click',()=>select(b.dataset.mode)));
$('reset').onclick=()=>select(mode,true);
for(const id of ['x','y','radius','slope','fit-x'])$(id).oninput=()=>{
 if(id==='radius')exactRadius=false;
 if(id==='radius'||id==='slope')note.hidden=true;
 render();
};
reveal.onclick=()=>{
 if(mode==='connect'){
  $('radius').value=M.minimum;exactRadius=true;
  note.textContent='At radius '+format(M.minimum)+', the last separate groups join. Below this exact radius, at least two groups remain.';
 }else if(mode==='fit'){
  const prior=M.mse(Number($('slope').value));
  $('slope').value=M.slope;
  note.textContent='Best-fit slope: '+format(M.slope,3)+'. Mean squared error changes from '+format(prior,3)+' to '+format(M.mse(M.slope),3)+'.';
 }
 note.hidden=false;render();
};
function setProbe(e){
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
 if(p.x<43||p.x>329||p.y<22||p.y>260)return;
 const round=v=>Math.min(10,Math.max(0,Math.round(v*2)/2));
 $('x').value=round((p.x-x(0))/26.8);$('y').value=round((y(0)-p.y)/21.9);render();
}
svg.addEventListener('pointerup',e=>{if(mode==='classify'&&e.isPrimary&&e.button===0)setProbe(e)});
select('classify',true);
})();
