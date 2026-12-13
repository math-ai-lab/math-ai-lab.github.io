(()=>{
// Fisher Iris, scikit-learn version. Columns in centimetres, followed by class index.
const rows=[[5.1,3.5,1.4,0.2,0.0],[4.9,3.0,1.4,0.2,0.0],[4.7,3.2,1.3,0.2,0.0],[4.6,3.1,1.5,0.2,0.0],[5.0,3.6,1.4,0.2,0.0],[5.4,3.9,1.7,0.4,0.0],[4.6,3.4,1.4,0.3,0.0],[5.0,3.4,1.5,0.2,0.0],[4.4,2.9,1.4,0.2,0.0],[4.9,3.1,1.5,0.1,0.0],[5.4,3.7,1.5,0.2,0.0],[4.8,3.4,1.6,0.2,0.0],[4.8,3.0,1.4,0.1,0.0],[4.3,3.0,1.1,0.1,0.0],[5.8,4.0,1.2,0.2,0.0],[5.7,4.4,1.5,0.4,0.0],[5.4,3.9,1.3,0.4,0.0],[5.1,3.5,1.4,0.3,0.0],[5.7,3.8,1.7,0.3,0.0],[5.1,3.8,1.5,0.3,0.0],[5.4,3.4,1.7,0.2,0.0],[5.1,3.7,1.5,0.4,0.0],[4.6,3.6,1.0,0.2,0.0],[5.1,3.3,1.7,0.5,0.0],[4.8,3.4,1.9,0.2,0.0],[5.0,3.0,1.6,0.2,0.0],[5.0,3.4,1.6,0.4,0.0],[5.2,3.5,1.5,0.2,0.0],[5.2,3.4,1.4,0.2,0.0],[4.7,3.2,1.6,0.2,0.0],[4.8,3.1,1.6,0.2,0.0],[5.4,3.4,1.5,0.4,0.0],[5.2,4.1,1.5,0.1,0.0],[5.5,4.2,1.4,0.2,0.0],[4.9,3.1,1.5,0.2,0.0],[5.0,3.2,1.2,0.2,0.0],[5.5,3.5,1.3,0.2,0.0],[4.9,3.6,1.4,0.1,0.0],[4.4,3.0,1.3,0.2,0.0],[5.1,3.4,1.5,0.2,0.0],[5.0,3.5,1.3,0.3,0.0],[4.5,2.3,1.3,0.3,0.0],[4.4,3.2,1.3,0.2,0.0],[5.0,3.5,1.6,0.6,0.0],[5.1,3.8,1.9,0.4,0.0],[4.8,3.0,1.4,0.3,0.0],[5.1,3.8,1.6,0.2,0.0],[4.6,3.2,1.4,0.2,0.0],[5.3,3.7,1.5,0.2,0.0],[5.0,3.3,1.4,0.2,0.0],[7.0,3.2,4.7,1.4,1.0],[6.4,3.2,4.5,1.5,1.0],[6.9,3.1,4.9,1.5,1.0],[5.5,2.3,4.0,1.3,1.0],[6.5,2.8,4.6,1.5,1.0],[5.7,2.8,4.5,1.3,1.0],[6.3,3.3,4.7,1.6,1.0],[4.9,2.4,3.3,1.0,1.0],[6.6,2.9,4.6,1.3,1.0],[5.2,2.7,3.9,1.4,1.0],[5.0,2.0,3.5,1.0,1.0],[5.9,3.0,4.2,1.5,1.0],[6.0,2.2,4.0,1.0,1.0],[6.1,2.9,4.7,1.4,1.0],[5.6,2.9,3.6,1.3,1.0],[6.7,3.1,4.4,1.4,1.0],[5.6,3.0,4.5,1.5,1.0],[5.8,2.7,4.1,1.0,1.0],[6.2,2.2,4.5,1.5,1.0],[5.6,2.5,3.9,1.1,1.0],[5.9,3.2,4.8,1.8,1.0],[6.1,2.8,4.0,1.3,1.0],[6.3,2.5,4.9,1.5,1.0],[6.1,2.8,4.7,1.2,1.0],[6.4,2.9,4.3,1.3,1.0],[6.6,3.0,4.4,1.4,1.0],[6.8,2.8,4.8,1.4,1.0],[6.7,3.0,5.0,1.7,1.0],[6.0,2.9,4.5,1.5,1.0],[5.7,2.6,3.5,1.0,1.0],[5.5,2.4,3.8,1.1,1.0],[5.5,2.4,3.7,1.0,1.0],[5.8,2.7,3.9,1.2,1.0],[6.0,2.7,5.1,1.6,1.0],[5.4,3.0,4.5,1.5,1.0],[6.0,3.4,4.5,1.6,1.0],[6.7,3.1,4.7,1.5,1.0],[6.3,2.3,4.4,1.3,1.0],[5.6,3.0,4.1,1.3,1.0],[5.5,2.5,4.0,1.3,1.0],[5.5,2.6,4.4,1.2,1.0],[6.1,3.0,4.6,1.4,1.0],[5.8,2.6,4.0,1.2,1.0],[5.0,2.3,3.3,1.0,1.0],[5.6,2.7,4.2,1.3,1.0],[5.7,3.0,4.2,1.2,1.0],[5.7,2.9,4.2,1.3,1.0],[6.2,2.9,4.3,1.3,1.0],[5.1,2.5,3.0,1.1,1.0],[5.7,2.8,4.1,1.3,1.0],[6.3,3.3,6.0,2.5,2.0],[5.8,2.7,5.1,1.9,2.0],[7.1,3.0,5.9,2.1,2.0],[6.3,2.9,5.6,1.8,2.0],[6.5,3.0,5.8,2.2,2.0],[7.6,3.0,6.6,2.1,2.0],[4.9,2.5,4.5,1.7,2.0],[7.3,2.9,6.3,1.8,2.0],[6.7,2.5,5.8,1.8,2.0],[7.2,3.6,6.1,2.5,2.0],[6.5,3.2,5.1,2.0,2.0],[6.4,2.7,5.3,1.9,2.0],[6.8,3.0,5.5,2.1,2.0],[5.7,2.5,5.0,2.0,2.0],[5.8,2.8,5.1,2.4,2.0],[6.4,3.2,5.3,2.3,2.0],[6.5,3.0,5.5,1.8,2.0],[7.7,3.8,6.7,2.2,2.0],[7.7,2.6,6.9,2.3,2.0],[6.0,2.2,5.0,1.5,2.0],[6.9,3.2,5.7,2.3,2.0],[5.6,2.8,4.9,2.0,2.0],[7.7,2.8,6.7,2.0,2.0],[6.3,2.7,4.9,1.8,2.0],[6.7,3.3,5.7,2.1,2.0],[7.2,3.2,6.0,1.8,2.0],[6.2,2.8,4.8,1.8,2.0],[6.1,3.0,4.9,1.8,2.0],[6.4,2.8,5.6,2.1,2.0],[7.2,3.0,5.8,1.6,2.0],[7.4,2.8,6.1,1.9,2.0],[7.9,3.8,6.4,2.0,2.0],[6.4,2.8,5.6,2.2,2.0],[6.3,2.8,5.1,1.5,2.0],[6.1,2.6,5.6,1.4,2.0],[7.7,3.0,6.1,2.3,2.0],[6.3,3.4,5.6,2.4,2.0],[6.4,3.1,5.5,1.8,2.0],[6.0,3.0,4.8,1.8,2.0],[6.9,3.1,5.4,2.1,2.0],[6.7,3.1,5.6,2.4,2.0],[6.9,3.1,5.1,2.3,2.0],[5.8,2.7,5.1,1.9,2.0],[6.8,3.2,5.9,2.3,2.0],[6.7,3.3,5.7,2.5,2.0],[6.7,3.0,5.2,2.3,2.0],[6.3,2.5,5.0,1.9,2.0],[6.5,3.0,5.2,2.0,2.0],[6.2,3.4,5.4,2.3,2.0],[5.9,3.0,5.1,1.8,2.0]];
const i=Number(document.querySelector('[data-lesson]').dataset.lesson);
const el=id=>document.getElementById(id),fmt=x=>+x.toFixed(3),rad=Math.PI/180;
function counts(t){
 let tp=0,fp=0;
 for(const r of rows)if(r[2]>=t){if(r[4]===2)tp++;else fp++}
 return {tp,fp,fn:50-tp};
}
const [min,max,step,value,compute]=[
 [1,4,1,4,t=>'Numeric cells = '+150*t],
 [1,10,1,1,t=>'Distance = '+fmt(Math.hypot(.2*t,.5))],
 [0,5,.5,1,t=>'Derived value = '+fmt(1.4-t*.2)+' · Rank stays 4'],
 [1,6.9,.1,4.7,t=>'z = '+fmt((t-3.758)/1.75940407)],
 [0,180,1,90,t=>'Correlation = '+fmt(Math.cos(t*rad))],
 [1,6.9,.1,5,t=>'Fitted width = '+fmt(-.3630755213+.4157554164*t)+' cm'],
 [0,180,1,0,t=>{const c=Math.cos(t*rad),s=Math.sin(t*rad);return 'Sample variance = '+fmt(3.11627785*c*c+2*1.2956094*c*s+.58100626*s*s)}],
 [1,4,1,2,t=>'Centred variance retained = '+[92.46,97.77,99.48,100][t-1]+'%'],
 [0,100,1,50,t=>'Weighted mean length = '+fmt(1.462*t/100+4.906*(1-t/100))+' cm'],
 [1,7,.1,5,t=>{const {tp,fp,fn}=counts(t);return (tp+fp)+' flagged · Cost = '+(fp+3*fn)}]
][i-1];
const v=el('vary');Object.assign(v,{min,max,step,value});
v.oninput=()=>{el('parameter').value=v.value;el('result').textContent=compute(+v.value)};
v.oninput();
if(!el('plot'))return;
const ctx=el('plot').getContext('2d'),decision=i===10;
const axis=['Sepal length','Sepal width','Petal length','Petal width'];
const colors=['#61e3ce','#ffd26f','#d6b0ff'];
function draw(){
 const g=+el('group').value,k=+el('pair').value,t=+el('threshold').value;
 const data=rows.filter(r=>g===-1||g===r[4]);
 const n=data.length,mean=j=>data.reduce((a,r)=>a+r[j]/n,0),mx=mean(k),my=mean(k+1);
 const cov=(j,h)=>{const u=mean(j),w=mean(h);return data.reduce((a,r)=>a+(r[j]-u)*(r[h]-w),0)};
 const xx=cov(k,k),yy=cov(k+1,k+1),xy=cov(k,k+1),b=xy/xx;
 const [x0,x1,y0,y1]=k?[0,7,0,3]:[4,8,2,4.5];
 const px=x=>90+580*(x-x0)/(x1-x0),py=y=>429-380*(y-y0)/(y1-y0);
 ctx.fillStyle='#102a47';ctx.fillRect(0,0,720,540);
 const line=(x,y,u,w,color,width=2,dash=[])=>{
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,w);ctx.stroke();ctx.setLineDash([]);
 };
 ctx.font='24px system-ui';ctx.textAlign='center';ctx.fillStyle='white';
 for(let x=x0;x<=x1;x++){line(px(x),49,px(x),429,'#37526b');ctx.fillText(x,px(x),463)}
 for(let y=y0;y<=y1;y+=.5){line(90,py(y),670,py(y),'#37526b');ctx.fillText(y,52,py(y)+7)}
 ctx.fillText(axis[k]+' (cm)',380,514);ctx.fillText(axis[k+1]+' (cm)',380,31);
 if(decision){ctx.fillStyle='#ffffff18';ctx.fillRect(px(t),49,670-px(t),380)}
 for(const r of data){
  const x=px(r[k]),y=py(r[k+1]),j=r[4];
  ctx.fillStyle=colors[j];ctx.strokeStyle='#112b49';ctx.lineWidth=1.4;ctx.beginPath();
  if(!j)ctx.arc(x,y,7,0,2*Math.PI);
  if(j===1)ctx.rect(x-7,y-7,14,14);
  if(j===2){ctx.moveTo(x,y-9);ctx.lineTo(x+9,y+8);ctx.lineTo(x-9,y+8);ctx.closePath()}
  ctx.fill();ctx.stroke();
 }
 if(decision){
  line(px(t),49,px(t),429,'#fff',4,[6,6]);
  const {tp,fp,fn}=counts(t),cost=+el('cost').value;
  el('tv').value=t+' cm';el('cv').value=cost;
  el('metrics').textContent=(tp+fp)+' reviews · '+tp+' true positives · '+fp+' false positives · '+fn+' missed';
  el('interpret').textContent='Recall '+2*tp+'% · Cost '+(fp+cost*fn)+' · '+(tp+fp>50?'Over the 50-review limit':'Within the 50-review limit');
 }else{
  const lo=Math.min(...data.map(r=>r[k])),hi=Math.max(...data.map(r=>r[k]));
  if(el('fit').checked)line(px(lo),py(my+b*(lo-mx)),px(hi),py(my+b*(hi-mx)),'white',3,[10,6]);
  el('metrics').textContent=n+' observations · Correlation '+fmt(xy/Math.sqrt(xx*yy));
  el('interpret').textContent='Mean length '+fmt(mx)+' cm · Mean width '+fmt(my)+' cm · Fitted slope '+fmt(b);
 }
}
el('controls').oninput=draw;
el('reset').onclick=()=>{el('group').value=-1;el('pair').value=2;el('threshold').value=5;el('cost').value=3;el('fit').checked=i===6;draw()};
el('reset').click();
})();
