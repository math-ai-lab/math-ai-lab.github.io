export const graphs = {
  line: {name:'Line', model:'Path graph', hint:'Can one sensor distinguish the whole line if you move it away from the middle?', initial:[2],
    xy:[[12,54],[31,43],[50,54],[69,43],[88,54]], edges:[[0,1],[1,2],[2,3],[3,4]]},
  loop: {name:'Loop', model:'Cycle graph', hint:'Try two sensors opposite each other. Then move one by a single stop.', initial:[0],
    xy:[[28,19],[70,19],[88,50],[70,81],[28,81],[12,50]], edges:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]},
  branched: {name:'Branched', model:'Tree with four branches', hint:'Try putting sensors on two branches. What happens on the branches you leave out?', initial:[0],
    xy:[[50,50],[31,32],[13,15],[70,26],[89,15],[22,76],[69,73],[88,88]], edges:[[0,1],[1,2],[0,3],[3,4],[0,5],[0,6],[6,7]]},
};
export function distances(graph) {
  const adj=graph.xy.map(()=>[]);
  for (const [a,b] of graph.edges) {adj[a].push(b);adj[b].push(a);}
  return adj.map((_,start)=>{
    const d=Array(adj.length).fill(Infinity);d[start]=0;
    const q=[start];
    for(let i=0;i<q.length;i++) for(const v of adj[q[i]]) if(d[v]===Infinity){d[v]=d[q[i]]+1;q.push(v);}
    return d;
  });
}
export const labels=i=>String.fromCharCode(65+i);
export function evaluate(d,sensors){
  const s=[...sensors].sort((a,b)=>a-b);
  const signatures=d.map(row=>s.map(i=>row[i]));
  const byKey=new Map();
  signatures.forEach((sig,i)=>{
    const k=sig.join(',');
    if(!byKey.has(k))byKey.set(k,[]);
    byKey.get(k).push(i);
  });
  const groups=[...byKey.values()];
  const collisions=groups.filter(g=>g.length>1);
  return {sensors:s,signatures,groups,collisions,unique:groups.length-collisions.length};
}
export function minimum(d){
  let tested=0;
  const n=d.length;
  for(let k=0;k<=n;k++){
    const solutions=[];
    const search=(set,start)=>{
      if(set.length===k){
        tested++;
        if(evaluate(d,set).unique===n)solutions.push(set.slice());
        return;
      }
      for(let i=start;i<=n-(k-set.length);i++){set.push(i);search(set,i+1);set.pop();}
    };
    search([],0);
    if(solutions.length)return {size:k,solutions,tested};
  }
  throw Error('The full vertex set resolves every graph in this lab.');
}

export function classifyPlacement(d,analysis,optimal){
  const count=analysis.sensors.length, delta=count-optimal.size;
  const diff=n=>Math.abs(n)+' '+(Math.abs(n)===1?'sensor':'sensors');
  if(delta<0)return {state:'low',label:'Too few sensors',copy:'You’re '+diff(delta)+' below the minimum. No placement with this count can distinguish every station on this network.'};
  if(analysis.collisions.length)return {state:'move',label:delta===0?'Right count, wrong placement':'Above minimum, but this placement fails',copy:'You have '+(delta===0?'the minimum number of sensors':diff(delta)+' above the minimum')+', but some stations give the same readings. Try moving sensors to separate the groups shown below.'};
  if(delta===0)return {state:'exact',label:'Just enough: optimal placement',copy:'Every station has different readings, and you used exactly the minimum.'};
  const removable=analysis.sensors.filter(s=>evaluate(d,analysis.sensors.filter(t=>t!==s)).unique===d.length);
  const more=removable.length?' You can remove '+removable.map(labels).join(' or ')+' individually and still distinguish every station.':' With these stations, removing just one sensor would break coverage. Try a different placement.';
  return {state:'extra',label:'Surplus sensors: placement works',copy:'Every station has different readings, but you are using '+diff(delta)+' more than the minimum.'+more};
}
