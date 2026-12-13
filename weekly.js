(() => {
 const get=id=>document.getElementById(id);
 const day=86400000, epoch=Date.UTC(2026,11,13);
 const today=()=>Math.max(0,Math.floor((Date.now()+5*3600000-epoch)/(7*day)));
 const date=n=>new Date(epoch+7*n*day).toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'});
 function puzzle(n){
  const k=Math.floor(n/8), m=3+k;
  switch(n%8){
   case 0:{
    const seats=k?3*(k+1):5;
    return ['Graph colouring','A new rule at the round table',seats+' seats','Every seat must differ in colour from every seat one or two steps away in either direction around the circle. What is the minimum number of colours for '+seats+' seats?',
     [2,3,4,5],k?3:5,'Look at three consecutive seats. Then check the pairs across the end of your pattern.',k?'Three consecutive seats require three distinct colours. Repeating ABC works around the whole circle because the seat count is a multiple of three.':'On a five-seat circle every other seat is at most two steps away. Every pair conflicts, so five distinct colours are necessary and sufficient. Now try six seats.','two-step-colour-challenge.html'];
   }
   case 1:return ['Number theory','Pack the workshop kits',6*m+' + '+9*m,'You have '+6*m+' cards and '+9*m+' stickers. What is the largest number of identical kits you can make using everything?',[m,3*m,6*m,9*m],3*m,'The kit count must divide both totals.','The greatest common divisor is '+3*m+'. Each kit gets two cards and three stickers. Since 2 and 3 are coprime, no further equal split is possible.','number-theory-arcade.html#pack'];
   case 2:return ['Linear functions','The fare crossover','d km','Plan A costs '+(60+4*k)+' + 28d rupees. Plan B costs '+(60+4*k+12*m)+' + 16d rupees. At what distance d in kilometres do they tie?',[m+2,m-1,m,m+1],m,'Compare the starting fee gap with the difference per kilometre.','A starts '+12*m+' rupees lower but costs 12 more per kilometre. The gap closes after '+m+' km. Try the same reasoning with the lab fares.','math-mini-labs.html#functions'];
   case 3:return ['Graph theory','A sensor in the middle',2*m+1+' stations','A path has '+(2*m+1)+' stations. A single sensor at its midpoint reports distance in edges. How many distinct readings are possible?',[2*m,m,m+1,2*m+1],m+1,'Include the sensor’s own reading.','The readings run from 0 through '+m+'. Stations equally far on opposite sides give identical readings.','locate-the-fault.html'];
   case 4:return ['Sequences','When does the drive fill?','× 2 daily','A camera stores '+m+' batches on day one and doubles its daily output each day. How many batches have accumulated by the end of day four?',[8*m,12*m,16*m,15*m],15*m,'Add all four daily outputs.','The four terms are '+[m,2*m,4*m,8*m].join(', ')+'. Their sum is 15 × '+m+' = '+15*m+'.','sequence-labs.html#simulator'];
   case 5:return ['Sets','Count each learner once','A ∪ B',(m+8)+' students joined a coding lab and '+(m+5)+' joined a maths lab. Exactly '+m+' joined both. How many distinct students joined at least one?',[m+13,2*m+13,13,m+8],m+13,'How often was each shared student counted?','Subtract the overlap once from the sum. '+(m+8)+' + '+(m+5)+' − '+m+' = '+(m+13)+'.','math-mini-labs.html#sets'];
   case 6:return ['Machine learning','Find the best weight','ŷ = 2w','A model predicts 2w for a target of '+2*m+'. Which weight minimises squared error?',[m-1,2*m,m,m+1],m,'Can the prediction match the target exactly?','At w = '+m+', the prediction equals the target. Squared error is zero, its smallest possible value.','math-mini-labs.html#derivatives'];
   default:{
    const count=m+3;
    return ['Counting','Choose two landmarks',count+' vertices','Choose two different vertices from '+count+' as an unordered landmark set. How many sets are possible?',[count,count*(count-1)/2,count*(count-1),count*count],count*(count-1)/2,'Choosing A then B gives the same set as choosing B then A.','There are '+count+' choices followed by '+(count-1)+'. Divide by two because each pair appears twice.','landmark-data.html#explore'];
   }
  }
 }
 const teaser=get('week-preview');
 if(teaser){teaser.textContent=puzzle(today())[1];return}
 const archive=get('week-choice');
 let current=today();
 for(let n=current;n>=0;n--)archive.add(new Option(date(n)+' · '+puzzle(n)[0],String(n)));
 function seating(count){
  const demo=get('circle-demo'),ring=get('seating'),note=get('seat-note');
  demo.hidden=!count||count>12;
  ring.replaceChildren();
  if(demo.hidden)return;
  note.textContent='Select a seat to reveal its conflicts.';
  for(let i=0;i<count;i++){
   const b=document.createElement('button'),angle=2*Math.PI*i/count;
   b.textContent=i+1;b.setAttribute('aria-label','Seat '+(i+1));
   b.setAttribute('aria-pressed','false');
   b.style.left=50+40*Math.sin(angle)+'%';b.style.top=50-40*Math.cos(angle)+'%';
   b.onclick=()=>{
    const conflicts=[];
    Array.from(ring.children).forEach((item,j)=>{
     const d=Math.abs(i-j),conflict=d>0&&Math.min(d,count-d)<=2;
     item.setAttribute('aria-pressed',String(i===j));
     item.classList.toggle('conflict',conflict);
     if(conflict)conflicts.push(j+1);
    });
    note.textContent='Seat '+(i+1)+' must differ from seats '+conflicts.join(', ')+'.';
   };
   ring.append(b);
  }
 }
 function render(){
  const req=Number(new URLSearchParams(location.search).get('week'));
  const n=Number.isInteger(req)&&req>=1&&req<=current+1?req-1:current;
  const [theme,title,badge,text,options,answer,hint,why,link]=puzzle(n);
  archive.value=String(n);
  seating(n%8===0?parseInt(badge,10):0);
  get('week-label').textContent='Week '+(n+1)+' · '+date(n)+' · '+theme;
  get('question-title').textContent=title;
  get('badge').textContent=badge;
  get('question').textContent=text;
  get('clue').textContent=hint;
  get('clue').parentNode.open=false;
  get('related').href=link;
  const feedback=get('feedback'),choices=get('answers');
  choices.replaceChildren();feedback.textContent='';feedback.className='';
  options.forEach(value=>{
   const b=document.createElement('button');b.textContent=value;b.setAttribute('aria-pressed','false');
   b.onclick=()=>{
    for(const item of choices.children)item.setAttribute('aria-pressed',String(item===b));
    feedback.className=value===answer?'pass':'retry';
    feedback.textContent=value===answer?'Correct. '+why:'Try again. '+hint;
   };
   choices.append(b);
  });
  get('reveal').onclick=()=>{feedback.className='explain';feedback.textContent='Answer: '+answer+'. '+why};
  const url=new URL(location.pathname,location.origin);url.searchParams.set('week',n+1);
  get('share').href=url.href;get('copied').textContent='';
  get('copy').onclick=async()=>{
   try{await navigator.clipboard.writeText(url.href);get('copied').textContent='Link copied.'}
   catch{get('copied').textContent=url.href}
  };
 }
 archive.onchange=()=>{history.pushState(null,'','?week='+(Number(archive.value)+1));render()};
 window.addEventListener('popstate',render);render();
})();
