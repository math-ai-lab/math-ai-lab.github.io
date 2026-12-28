(() => {
  'use strict';
  const by = id => document.getElementById(id);
  const labels=['A','B','C'];
  const original=[[0,1],[0,2]];
  const matrix=(edges,symmetric)=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>Number(edges.some(([u,v])=>(u===i&&v===j)||(symmetric&&u===j&&v===i)))));
  const incoming = (m) => labels.map((_,j)=>m.reduce((total,row)=>total+row[j],0));
  const svgNS='http://www.w3.org/2000/svg';
  const positions=[[108,32],[44,132],[172,132]];
  const svgEl=(tag,attrs,txt)=>{const e=document.createElementNS(svgNS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(txt!==undefined)e.textContent=txt;return e;};
  function graph(svg,edges,symmetric,which){
    svg.replaceChildren();
    const marker='eq-arrow-'+which;
    const defs=svgEl('defs',{}),arrow=svgEl('marker',{id:marker,viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:5,markerHeight:5,orient:'auto-start-reverse'});
    arrow.append(svgEl('path',{d:'M0 0 L10 5 L0 10 z',fill:'#28716e'}));defs.append(arrow);svg.append(defs);
    const drawEdges = symmetric ? edges.filter(([u,v],i)=>edges.findIndex(([a,b])=>a===u&&b===v||a===v&&b===u)===i) : edges;
    for (const [u,v] of drawEdges){
      const [x1,y1]=positions[u],[x2,y2]=positions[v],d=Math.hypot(x2-x1,y2-y1),dx=(x2-x1)/d,dy=(y2-y1)/d;
      const attrs={x1:x1+dx*22,y1:y1+dy*22,x2:x2-dx*22,y2:y2-dy*22,stroke:'#28716e','stroke-width':3.5,'stroke-linecap':'round'};
      if(!symmetric) attrs['marker-end']='url(#'+marker+')';
      svg.append(svgEl('line',attrs));
    }
    for(let i=0;i<3;i++){
      svg.append(svgEl('circle',{cx:positions[i][0],cy:positions[i][1],r:20,fill:i===0?'#133e51':'#d7f0e9',stroke:'#235f65','stroke-width':2}));
      svg.append(svgEl('text',{x:positions[i][0],y:positions[i][1]+5,'text-anchor':'middle','font-weight':750,'font-size':15,fill:i===0?'#fff':'#184f4c'},labels[i]));
    }
    svg.setAttribute('aria-label',(symmetric?'Undirected neighbours: ':'Directed edges: ')+drawEdges.map(([u,v])=>labels[u]+(symmetric?' connected to ':' to ')+labels[v]).join(', '));
  }
  function showMatrix(table,m){
    const tbody=table.querySelector('tbody');
    tbody.replaceChildren(...m.map((row,i)=>{
      const tr=document.createElement('tr');const th=document.createElement('th');th.scope='row';th.textContent=labels[i];tr.append(th);
      row.forEach(v=>{const td=document.createElement('td');td.textContent=v;td.className=v?'one':'';tr.append(td);});return tr;
    }));
  }
  const scenario=by('eq-scenario'),action=by('eq-action'),mode=by('eq-mode'),feedback=by('eq-feedback'),verdict=by('eq-verdict');
  let state=null,trialCount=0;
  function variant(){return action.value==='reverse'?original.map(([u,v])=>[v,u]):action.value==='remove'?original.slice(0,1):original.map(e=>e.slice());}
  function sameFacts(){return action.value==='none'||(scenario.value==='friendship'&&action.value==='reverse');}
  function render(){
    const changed=variant(),sym=mode.value==='symmetric',a=matrix(original,sym),b=matrix(changed,sym),x=incoming(a),y=incoming(b),same=sameFacts(),sameOutput=x.every((v,i)=>v===y[i]);
    // Always preserve the stored-edge view; matrices reflect selected model.
    graph(by('eq-before-graph'),original,false,'before');graph(by('eq-after-graph'),changed,false,'after');
    showMatrix(by('eq-before-matrix'),a);showMatrix(by('eq-after-matrix'),b);
    by('eq-before-score').textContent=x[0];by('eq-after-score').textContent=y[0];
    by('eq-before-vector').textContent='('+x.join(', ')+')';by('eq-after-vector').textContent='('+y.join(', ')+')';
    by('eq-matrix-label').textContent=sym?'Model input: symmetric adjacency S':'Model input: stored directed adjacency M';
    by('eq-edge-summary').textContent='Stored arrows: '+original.map(([u,v])=>labels[u]+' → '+labels[v]).join(', ')+'; changed: '+changed.map(([u,v])=>labels[u]+' → '+labels[v]).join(', ')+'.';
    by('eq-semantic').textContent=scenario.value==='friendship'?'A and B are friends, as are A and C. A stored arrow simply records the mutual relationship.':'An arrow A → B means A must be completed before B; direction carries meaning.';
    if(sym&&scenario.value==='prerequisite'){
      verdict.dataset.kind='warning';verdict.textContent='Caution: symmetric processing discards prerequisite direction. '+(sameOutput&&!same?'The outputs match even though the facts changed. ':'')+'It is not an appropriate rule for this task.';
    } else if(same&&!sameOutput){
      verdict.dataset.kind='warning';verdict.textContent='Same information, different output. The incoming-message score reacted to how the relationships were stored.';
    } else if(same&&sameOutput){
      verdict.dataset.kind='ok';verdict.textContent='Same information, same output for this example. The selected rule is consistent under this transformation.';
    } else if(!same&&!sameOutput){
      verdict.dataset.kind='ok';verdict.textContent='Changed information, changed output. The transformation is not an equivalence for this task.';
    } else {
      verdict.dataset.kind='warning';verdict.textContent='Different information, same output. This simple score has lost a distinction.';
    }
    state={same,sameOutput,x,y,sym};
  }
  function predict(choice){
    const same=sameFacts();
    feedback.textContent=(choice===same?'Correct. ':'Not quite. ')+(action.value==='none'?'No stored edge changed.':action.value==='remove'?'Removing A → C deletes a relationship.':scenario.value==='friendship'?'For mutual friendship, reversing the storage convention preserves both relationships.':'For prerequisites, reversing the arrows reverses the order requirement.');
    feedback.dataset.kind=choice===same?'ok':'warning';
  }
  [scenario,action,mode].forEach(el=>el.addEventListener('change',()=>{feedback.textContent='Make a new prediction about the meaning of the changed graph.';feedback.dataset.kind='ok';render();}));
  by('eq-same').addEventListener('click',()=>predict(true));
  by('eq-different').addEventListener('click',()=>predict(false));
  by('eq-record').addEventListener('click',()=>{
    trialCount++;const li=document.createElement('li');li.textContent='Trial '+trialCount+' · '+scenario.options[scenario.selectedIndex].text+' · '+action.options[action.selectedIndex].text+' · '+mode.options[mode.selectedIndex].text+' | A: '+state.x[0]+' → '+state.y[0]+'; '+(state.same?'same':'changed')+' facts, '+(state.sameOutput?'same':'different')+' score vector.';
    by('eq-trials').append(li);by('eq-trial-status').textContent='Recorded '+trialCount+' trial'+(trialCount===1?'':'s')+'.';});
  by('eq-reset').addEventListener('click',()=>{scenario.value='friendship';action.value='reverse';mode.value='directed';feedback.textContent='Predict first: is the information unchanged?';feedback.dataset.kind='ok';by('eq-trials').replaceChildren();by('eq-trial-status').textContent='No trials recorded yet.';trialCount=0;render();});
  render();
})();
