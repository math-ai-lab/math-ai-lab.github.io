(() => {
  'use strict';
  const root=document.getElementById('playground');
  if(!root)return;
  const $=id=>document.getElementById(id);
  const all=s=>Array.from(root.querySelectorAll(s));
  const labels=['A','B','C'];
  const pairs=labels.flatMap((_,u)=>labels.map((_,v)=>[u,v]).filter(([u,v])=>u!==v));
  const ns='http://www.w3.org/2000/svg';
  const pos=[[160,40],[60,175],[260,175]];
  const initial=[[0,1],[0,2]];
  const key=(u,v)=>u+','+v;
  const makeSet=p=>new Set(p.map(([u,v])=>key(u,v)));
  let E=makeSet(initial), source=null, inspect=0, mutual=true, mission=0, solved=[false,false];
  const reverse=edges=>makeSet(pairs.filter(([u,v])=>edges.has(key(v,u))));
  const matrix=(edges,sym=false)=>labels.map((_,u)=>labels.map((_,v)=>Number(u!==v&&(edges.has(key(u,v))||(sym&&edges.has(key(v,u)))))));
  const sums=m=>labels.map((_,v)=>m.reduce((total,row)=>total+row[v],0));
  const sameVector=(a,b)=>a.every((x,i)=>x===b[i]);
  const vec=a=>'('+a.join(', ')+')';
  const fmtEdges=edges=>pairs.filter(([u,v])=>edges.has(key(u,v))).map(([u,v])=>labels[u]+' → '+labels[v]).join(', ')||'No arrows';
  function stats(edges) {
    const R=reverse(edges),M=matrix(edges),N=matrix(R),S=matrix(edges,true),T=matrix(R,true);
    const directed=sums(M),directedR=sums(N),symmetric=sums(S),symmetricR=sums(T);
    const diff=pairs.filter(([u,v])=>M[u][v]!==N[u][v]).length;
    return {R,M,N,dir:directed,dirR:directedR,mut:symmetric,mutR:symmetricR,diff,dirMatch:sameVector(directed,directedR),mutMatch:sameVector(symmetric,symmetricR)};
  }
  function el(tag,attrs,text){
    const node=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>node.setAttribute(k,String(v)));
    if(text!==undefined)node.textContent=text;return node;
  }
  function graph(svg,edges,editable){
    svg.replaceChildren();
    const id=editable?'play-left':'play-right';
    const defs=el('defs',{});
    for(const [suffix,color] of [['normal','#28716e'],['highlight','#c18028']]){
      const marker=el('marker',{id:id+'-'+suffix,viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:4,markerHeight:4,orient:'auto'});
      marker.append(el('path',{d:'M0 0L10 5 0 10Z',fill:color}));defs.append(marker);
    }
    svg.append(defs);
    for(const [u,v] of pairs){
      if(!edges.has(key(u,v)))continue;
      const [x1,y1]=pos[u],[x2,y2]=pos[v],dist=Math.hypot(x2-x1,y2-y1),dx=(x2-x1)/dist,dy=(y2-y1)/dist;
      const reciprocal=edges.has(key(v,u));
      const bend=reciprocal?22:0, trim=33;
      const sx=x1+dx*trim,sy=y1+dy*trim,tx=x2-dx*trim,ty=y2-dy*trim;
      const cx=(x1+x2)/2-dy*bend,cy=(y1+y2)/2+dx*bend;
      let highlight=v===inspect;
      svg.append(el('path',{d:'M'+sx+' '+sy+' Q'+cx+' '+cy+' '+tx+' '+ty,fill:'none',stroke:highlight?'#c18028':'#28716e','stroke-width':highlight?4.6:3.4,'stroke-linecap':'round','marker-end':'url(#'+id+'-'+(highlight?'highlight':'normal')+')'}));
    }
    if(!editable)for(let i=0;i<3;i++){
      const [cx,cy]=pos[i];
      svg.append(el('circle',{cx,cy,r:25,fill:'#e6f5f1',stroke:i===inspect?'#ce8b30':'#2e7773','stroke-width':i===inspect?3:2}));
      svg.append(el('text',{x:cx,y:cy+6,'text-anchor':'middle','font-size':18,'font-weight':800,fill:'#174543'},labels[i]));
    }
    svg.setAttribute('aria-label',(editable?'Editable original. ':'Reversed. ')+fmtEdges(edges)+'. Amber arrows enter inspected node '+labels[inspect]+'.');
  }
  function setStatus(id,match){
    const x=$(id);x.dataset.match=String(match);x.textContent=match?'Vectors match':'Vectors change';
  }
  function show(){
    const x=stats(E);
    graph($('eq-play-original'),E,true);graph($('eq-play-reversed'),x.R,false);
    $('eq-play-count').textContent=E.size+' arrow'+(E.size===1?'':'s');
    $('eq-play-difference').textContent=x.diff+' entr'+(x.diff===1?'y':'ies')+' changed';
    all('[data-node]').forEach(b=>{const n=Number(b.dataset.node);b.setAttribute('aria-pressed',String(n===source));b.dataset.inspected=String(n===inspect);});
    all('[data-edge]').forEach(b=>{const yes=E.has(b.dataset.edge);b.textContent=yes?'1':'0';b.setAttribute('aria-pressed',String(yes));});
    all('[data-mirror]').forEach(td=>{const [u,v]=td.dataset.mirror.split(',').map(Number),value=x.N[u][v];td.textContent=value;td.dataset.one=String(value===1);td.dataset.diff=String(value!==x.M[u][v]);});
    all('[data-inspect]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.inspect)===inspect)));
    $('eq-play-mutual').setAttribute('aria-pressed',String(mutual));$('eq-play-oneway').setAttribute('aria-pressed',String(!mutual));
    for(const [prefix,before,after,match] of [['dir',x.dir,x.dirR,x.dirMatch],['mut',x.mut,x.mutR,x.mutMatch]]){
      $('eq-play-'+prefix+'-before').textContent=before[inspect];$('eq-play-'+prefix+'-after').textContent=after[inspect];
      $('eq-play-'+prefix+'-vector-before').textContent=vec(before);$('eq-play-'+prefix+'-vector-after').textContent=vec(after);
      setStatus('eq-play-'+prefix+'-status',match);
    }
    $('eq-play-quick-dir').textContent=vec(x.dir)+' → '+vec(x.dirR);$('eq-play-quick-mut').textContent=vec(x.mut)+' → '+vec(x.mutR);
    const v=$('eq-play-verdict');
    if(!x.diff){v.dataset.kind='ok';v.textContent='Reversing the arrows leaves your stored graph unchanged. Add an arrow without its reverse to create a more interesting comparison.';}
    else if(mutual){v.dataset.kind=x.dirMatch?'ok':'warning';v.textContent='The mutual relationships are unchanged. '+(x.dirMatch?'Both score vectors match in this example, even though the stored graphs differ.':'The directed score vector changes, but the mutual-neighbour vector stays fixed.')+' This is information preservation, not an assertion that matching scores prove equivalence.';}
    else{v.dataset.kind='warning';v.textContent='The one-way connections have changed. '+(x.dirMatch?'Even the directed score vector matches, so the simple score has missed this change.':'The directed score vector reacts to the change.')+' The mutual-neighbour vector always matches here because it discards direction.';}
    return x;
  }
  function instruction(text){$('eq-play-instruction').textContent=text;}
  function toggle(u,v){
    const k=key(u,v),had=E.has(k);
    if(had)E.delete(k);else E.add(k);
    source=null;instruction((had?'Removed ':'Added ')+labels[u]+' → '+labels[v]+'. Tap a new source, then a destination.');show();
  }
  all('[data-node]').forEach(b=>b.addEventListener('click',()=>{
    const n=+b.dataset.node;
    if(source===null){source=n;instruction('Source '+labels[n]+' selected. Tap another node to toggle its arrow.');show();}
    else if(source===n){source=null;instruction('Source selection cleared. Choose a node.');show();}
    else toggle(source,n);
  }));
  all('[data-edge]').forEach(b=>b.addEventListener('click',()=>toggle(...b.dataset.edge.split(',').map(Number))));
  all('[data-inspect]').forEach(b=>b.addEventListener('click',()=>{inspect=+b.dataset.inspect;show();}));
  $('eq-play-mutual').addEventListener('click',()=>{mutual=true;show();});
  $('eq-play-oneway').addEventListener('click',()=>{mutual=false;show();});
  function load(preset,msg){E=makeSet(preset);source=null;instruction(msg);show();}
  $('eq-play-star').addEventListener('click',()=>load(initial,'Star loaded. Tap two nodes to edit its arrows.'));
  $('eq-play-cycle').addEventListener('click',()=>load([[0,1],[1,2],[2,0]],'Directed cycle loaded. Compare both score vectors.'));
  $('eq-play-clear').addEventListener('click',()=>load([],'Empty graph. Tap a source, then a destination to draw an arrow.'));
  $('eq-play-swap').addEventListener('click',()=>{E=reverse(E);source=null;instruction('Original orientation reversed. The live mirror now shows its reverse.');show();});
  function missionUI(){
    all('[data-mission]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.mission===mission)));
    solved.forEach((v,i)=>{$('eq-mission-badge-'+i).textContent=v?'✓':'○';$('eq-mission-badge-'+i).setAttribute('aria-label',v?'Solved':'Not solved');});
    $('eq-play-progress').textContent=solved.filter(Boolean).length+'/2 solved';
    $('eq-mission-prompt').textContent=mission===0?'Mission 1: Create a graph whose incoming-message score vector changes after reversal.':'Mission 2: Create a graph with at least one changed arrow but identical incoming-message score vectors.';
  }
  function feedback(message,kind='ok'){const x=$('eq-mission-feedback');x.textContent=message;x.dataset.kind=kind;}
  all('[data-mission]').forEach(b=>b.addEventListener('click',()=>{mission=+b.dataset.mission;missionUI();feedback('Edit the graph, then check your solution.');}));
  $('eq-play-check').addEventListener('click',()=>{
    const x=stats(E);
    const win=mission===0?!x.dirMatch:x.diff>0&&x.dirMatch;
    if(win){solved[mission]=true;missionUI();feedback(solved.every(Boolean)?'Both missions solved! You found a representation trap and a genuine collision in this simple score.':mission===0?'Solved! The directed vectors differ while the mutual-neighbour vectors match. Try mission 2.':'Solved! The stored graphs differ but the directed score vectors match. Try mission 1.');}
    else feedback(mission===0?'Not yet. At least one vertex needs a different in-degree and out-degree.':'Not yet. Each vertex needs equal in-degree and out-degree, but the arrows must actually change.', 'warning');
  });
  $('eq-play-hint').addEventListener('click',()=>feedback(mission===0?'Hint: draw one arrow from A to B. Compare the incoming scores.':'Hint: draw a directed cycle A → B → C → A. Each vertex then has one incoming and one outgoing arrow.'));
  $('eq-play-reset').addEventListener('click',()=>{E=makeSet(initial);source=null;inspect=0;mutual=true;mission=0;solved=[false,false];instruction('Tap any node to choose the start of an arrow.');show();missionUI();feedback('Edit the graph, then check your solution.');});
  show();missionUI();
})();
