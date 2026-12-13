(async()=>{
 const panel=document.getElementById('landmark-view');
 try{
  const response=await fetch('landmark-examples.csv');
  if(!response.ok)return;
  const rows=(await response.text()).trim().split(/\r?\n/).slice(1).map(line=>line.split(','));
  const [family,size,sites]=panel.querySelectorAll('select');
  const show=()=>{
   const r=rows.find(r=>r[0]===family.value&&r[1]===size.value&&r[2]===sites.value);
   const pairs=r[7]?r[7].split(' ').map(pair=>pair.replace(':','–')).join(', '):'none';
   panel.querySelector('output').textContent='Adjacent pairs distinguished? '+(+r[3]?'Yes':'No')+'. All pairs distinguished? '+(+r[4]?'Yes':'No')+'. Distinct signatures: '+r[5]+' of '+r[1]+'. Tied pairs: '+pairs+'.';
  };
  function reset(){
   const previous=sites.value||'1';
   sites.replaceChildren();
   for(const r of rows.filter(r=>r[0]===family.value&&r[1]===size.value))
    sites.add(new Option(r[2].replace(':',', '),r[2]));
   sites.value=previous;
   if(sites.selectedIndex<0)sites.selectedIndex=0;
   show();
  }
  family.onchange=size.onchange=reset;sites.onchange=show;reset();panel.hidden=false;
 }catch{panel.hidden=true}
})();
