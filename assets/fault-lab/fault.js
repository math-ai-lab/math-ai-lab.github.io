import {graphs,distances,evaluate,minimum,labels,classifyPlacement} from './graph.js?v=verdict-2';
const $=id=>document.getElementById(id);
const create=(tag,content,where)=>{const el=document.createElement(tag);if(content)el.textContent=content;if(where)where.append(el);return el;};
const presets=[...document.querySelectorAll('[data-net]')];
const svg=$('graph').querySelector('svg');
let sensors=new Set(),current,graph,d,nodes=[],optimal=null,showProof=false,hiddenFault=null;
const names=(items,sep=', ')=>items.map(labels).join(sep);
const vector=sig=>'('+sig.join(', ')+')';
function openGraph(key){
  current=key;graph=graphs[key];d=distances(graph);sensors=new Set(graph.initial);optimal=minimum(d);showProof=false;hiddenFault=null;
  presets.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.net===key)));
  $('map-title').textContent=graph.name;$('map-meta').textContent=graph.model+' · '+d.length+' stations';
  $('hint').textContent=graph.hint;
  svg.replaceChildren();
  graph.edges.forEach(([a,b])=>{
    const line=document.createElementNS('http://www.w3.org/2000/svg','line');
    [['x1',graph.xy[a][0]],['y1',graph.xy[a][1]],['x2',graph.xy[b][0]],['y2',graph.xy[b][1]]].forEach(([k,v])=>line.setAttribute(k,v));
    svg.append(line);
  });
  nodes.forEach(x=>x.remove());
  nodes=graph.xy.map(([x,y],i)=>{
    const button=create('button',labels(i),$('graph'));button.type='button';button.className='node';button.style.setProperty('--x',x+'%');button.style.setProperty('--y',y+'%');
    button.addEventListener('click',()=>{sensors.has(i)?sensors.delete(i):sensors.add(i);render();});
    return button;
  });
  render();
}
function render(){
  const analysis=evaluate(d,sensors), {unique,collisions,signatures}=analysis;
  const ambigSet=new Set(collisions.flat());
  const possible=hiddenFault===null?[]:analysis.groups.find(g=>g.includes(hiddenFault));
  nodes.forEach((node,i)=>{
    node.classList.toggle('sensor',sensors.has(i));
    node.classList.toggle('ambig',ambigSet.has(i));
    node.classList.toggle('candidate',possible.includes(i));
    node.setAttribute('aria-pressed',String(sensors.has(i)));
    node.setAttribute('aria-label','Station '+labels(i)+(ambigSet.has(i)?', shares a distance signature':'')+(possible.includes(i)?', possible fault location':''));
  });
  $('result-title').textContent=unique===d.length?'Every station is distinguishable':'Some stations look alike';
  $('sensor-count').textContent=sensors.size;
  $('unique-count').textContent=unique+' / '+d.length;
  $('required-count').textContent=optimal.size;
  const verdict=classifyPlacement(d,analysis,optimal);
  $('verdict').dataset.state=verdict.state;
  $('verdict-label').textContent=verdict.label;
  $('verdict-copy').textContent=verdict.copy;
  $('clear').disabled=!sensors.size;
  const collision=$('collision');collision.replaceChildren();collision.classList.toggle('ok',!collisions.length);
  if(!sensors.size)create('p','No sensors means no readings. All '+d.length+' stations are indistinguishable.',collision);
  else if(!collisions.length)create('p','Every station has a different distance signature. These sensors can pinpoint any single fault in this model.',collision);
  else {
    create('p','Stations in each group have identical readings:',collision);
    const ul=create('ul',null,collision);
    collisions.forEach(g=>create('li',names(g)+' share '+vector(signatures[g[0]]),ul));
  }
  $('benchmark-result').hidden=!showProof;
  $('benchmark').setAttribute('aria-expanded',String(showProof));
  $('benchmark').textContent=showProof?'Hide the minimum calculation':'Show how the minimum was found';
  if(showProof){
    const noun=optimal.size===1?'sensor':'sensors';
    $('benchmark-copy').textContent='The search checked '+optimal.tested+' placements, from zero sensors up to '+optimal.size+' '+noun+'. No smaller placement works. At the minimum size, it found '+optimal.solutions.length+' working '+(optimal.solutions.length===1?'placement.':'placements.')+' One example: '+names(optimal.solutions[0])+'.';
  }
  const result=$('drill-result'); result.hidden=hiddenFault===null;
  $('drill').textContent=hiddenFault===null?'Simulate a fault':'Simulate another fault';
  if(hiddenFault!==null){
    result.replaceChildren();result.classList.toggle('ok',possible.length===1);
    create('p',sensors.size?'Readings: '+analysis.sensors.map((i,j)=>labels(i)+' = '+signatures[hiddenFault][j]).join(' · ')+' (hops).':'No sensors yet, so there are no readings.',result);
    create('p',possible.length===1?'Fault identified: station '+labels(possible[0])+'.':'Possible fault stations: '+names(possible)+'. Add or move a sensor to narrow them down.',result);
  }
  $('signature-note').textContent=sensors.size?'Sensor order: '+names(analysis.sensors)+'. Each number is a shortest-path distance in hops.':'Choose sensors to create distance signatures. With none selected, each station has the same empty list.';
  $('table').replaceChildren();
  const table=create('table',null,$('table')),tr=create('tr',null,create('thead',null,table));
  ['Station','Distance signature','Identified uniquely?'].forEach(t=>{create('th',t,tr).scope='col';});
  const body=create('tbody',null,table);
  signatures.forEach((sig,i)=>{
    const r=create('tr',null,body);r.classList.toggle('ambiguous',ambigSet.has(i));create('th',labels(i),r).scope='row';
    create('td',vector(sig),r);create('td',ambigSet.has(i)?'No':'Yes',r);
  });
}
presets.forEach(b=>b.addEventListener('click',()=>{if(current!==b.dataset.net)openGraph(b.dataset.net);}));
$('clear').addEventListener('click',()=>{sensors.clear();render();nodes[0].focus();});
$('benchmark').addEventListener('click',()=>{showProof=!showProof;render();});
$('apply').addEventListener('click',()=>{sensors=new Set(optimal.solutions[0]);render();});
$('drill').addEventListener('click',()=>{
  const options=d.map((_,i)=>i).filter(i=>i!==hiddenFault);
  hiddenFault=options[Math.floor(Math.random()*options.length)];render();
});
openGraph('line');
