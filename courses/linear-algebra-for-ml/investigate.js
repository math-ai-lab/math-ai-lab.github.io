(()=>{
 const i=Number(document.querySelector('[data-lesson]').dataset.lesson);
 const el=id=>document.getElementById(id),fmt=x=>+x.toFixed(4),rad=Math.PI/180;
 const variance=t=>(10+8*Math.sin(2*t*rad))/3;
 const [min,max,step,value,compute]=[
 [0,8,1,1,t=>(13+3*t)+' minutes'],
 [0,10,.1,4,t=>'Cosine = '+fmt((2+2*t)/Math.sqrt(5*(4+t*t)))],
 [-3,5,.1,1,t=>'Weights ('+fmt(2-t)+', '+fmt(t/1000)+') · 3 km score = 6'],
 [-8,0,.5,-2,t=>'Scores (1, '+(5+t)+') · '+(t===-4?'Tie':t<-4?'Class 1':'Class 2')],
 [0,3,.1,1.6,t=>'Squared error = '+fmt((2-t)**2+(3-2*t)**2)],
 [0,6,.1,2,t=>'Best intercept = '+fmt(t/3)+' · Slope = 2'],
 [0,180,1,45,t=>'Sample variance = '+fmt(variance(t))],
 [0,180,1,45,t=>'Squared reconstruction error = '+fmt(20-3*variance(t))],
 [-4,6,.5,2,t=>'Hidden units ('+Math.max(0,t-1)+', '+Math.max(0,1-t)+') · Output = '+Math.abs(t-1)],
 [2,2.03,.001,2.01,t=>'Prediction at (1, 2) = '+fmt(2+(t-2)*100)]
 ][i-1];
 const slider=el('vary');Object.assign(slider,{min,max,step,value});
 slider.oninput=()=>{el('parameter').textContent=slider.value;el('result').textContent=compute(+slider.value)};
 slider.oninput();
 if(!el('plot'))return;
 const fit=i===6,ctx=el('plot').getContext('2d');
 const ranges=fit?[['Slope',0,3.5,.05,1],['Intercept',0,3,.05,1],['Middle reading',0,6,.5,2]]:[['Axis angle (degrees)',0,180,1,0]];
 const controls=ranges.map(([name,min,max,step,value])=>{
  const label=document.createElement('label'),control=document.createElement('input'),out=document.createElement('output');
  label.append(name+' ',out,control);el('controls').append(label);
  Object.assign(control,{type:'range',min,max,step,value});control.oninput=draw;
  return control;
 });
 const pos=([x,y])=>fit?[120+230*x,487-44*y]:[360+x*74,270-y*74];
 function segment(p,q,color='#8ca8c3',width=2,dash=[]){
  ctx.beginPath();ctx.setLineDash(dash);ctx.strokeStyle=color;ctx.lineWidth=width;
  ctx.moveTo(...pos(p));ctx.lineTo(...pos(q));ctx.stroke();ctx.setLineDash([]);
 }
 function dot(p,color,r=10){
  ctx.beginPath();ctx.arc(...pos(p),r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
 }
 function draw(){
  const [t,a,m]=controls.map(c=>{c.previousElementSibling.value=c.value;return +c.value});
  ctx.fillStyle='#102a47';ctx.fillRect(0,0,720,540);
  ctx.fillStyle='white';ctx.font='24px system-ui';ctx.textAlign='center';
  for(let y=fit?0:-3;y<=(fit?10:3);y++){
   segment([fit?0:-4,y],[fit?2.3:4,y],y?'#304f69':'#cce6fa',2,y?[]:[4,6]);
   if(y)ctx.fillText(y,pos([0,y])[0]-26,pos([0,y])[1]+8);
  }
  for(let x=fit?0:-4;x<=(fit?2:4);x++){
   segment([x,fit?0:-3],[x,fit?10:3],x?'#304f69':'#cce6fa',2,x?[]:[4,6]);
   if(x||fit)ctx.fillText(x,pos([x,0])[0],pos([x,0])[1]+31);
  }
  ctx.fillText('x',674,fit?494:276);ctx.fillText('y',fit?120:360,27);
  let err=0;
  if(fit){
   segment([0,a],[2,a+2*t],'#64f0da',5);
   [1,m,5].forEach((y,x)=>{
    const pred=a+t*x;err+=(y-pred)**2;
    segment([x,y],[x,pred],'#ffc56a',5,[8,6]);dot([x,pred],'#64f0da',8);dot([x,y],'#ffcf78');
   });
   el('metrics').textContent='Mean squared error = '+fmt(err/3)+' · Best possible = '+fmt(2*(m-3)**2/9);
   el('interpret').textContent='Fitted line for these readings: y = 2x + '+fmt(m/3)+'. The middle point changes the intercept but not the slope.';
  }else{
   const u=Math.cos(t*rad),v=Math.sin(t*rad),p=k=>[k*u,k*v];
   segment(p(-3.3),p(3.3),'#64f0da',4);
   for(const [x,y] of [[-2,-1],[-1,-2],[1,2],[2,1]]){
    const q=p(x*u+y*v);err+=(x-q[0])**2+(y-q[1])**2;
    segment([x,y],q,'#ffc56a',4,[7,6]);dot(q,'#64f0da',8);dot([x,y],'#ffcf78');
   }
   el('metrics').textContent='Variance retained = '+fmt(100*(1-err/20))+'% · Squared error = '+fmt(err);
   el('interpret').textContent='Projected sample variance = '+fmt(variance(t))+'. The total centred squared length is 20. Compare 45° with 135°.';
  }
 }
 el('optimum').onclick=()=>{
  if(fit){controls[0].value=2;controls[1].step=1/60;controls[1].value=+controls[2].value/3}
  else controls[0].value=45;
  draw();
 };
 el('reset').onclick=()=>{controls.forEach((c,k)=>{c.step=ranges[k][3];c.value=ranges[k][4]});draw()};
 draw();
})();
