(()=>{
const get=id=>document.getElementById(id);
const canvas=document.querySelector('#explorer canvas'),c=canvas.getContext('2d');
const rad=Math.PI/180,fmt=x=>String(Math.round(x*1000)/1000);
function draw(){
 const [s,x,y,t,a]=['shape','cx','cy','theta','view'].map(id=>+get(id).value);
 document.querySelectorAll('.knobs input').forEach(e=>e.previousElementSibling.value=e.value);
 const u=Math.cos(t*rad),v=Math.sin(t*rad),C=Math.cos(a*rad),S=Math.sin(a*rad);
 const f=(i,j)=>i*i+s*j*j,z=f(x,y),slope=2*x*u+2*s*y*v;
 const project=([i,j,h])=>[430+110*(C*i+S*j),(s===1?454:350)+60*(S*i-C*j)-32*h];
 const path=(points,col,w,fill)=>{
  c.beginPath();
  points.map(project).forEach(([p,q],k)=>k?c.lineTo(p,q):c.moveTo(p,q));
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  c.lineWidth=w;c.strokeStyle=col;c.stroke();
 };
 c.fillStyle='#0d233c';c.fillRect(0,0,860,700);
 const tiles=[];
 for(let i=-2;i<2;i+=.125)for(let j=-2;j<2;j+=.125){
  const p=[[i,j],[i+.125,j],[i+.125,j+.125],[i,j+.125]].map(([r,b])=>[r,b,f(r,b)]);
  tiles.push([S*i-C*j,p,f(i+.0625,j+.0625)]);
 }
 tiles.sort((a,b)=>a[0]-b[0]).forEach(([,p,h])=>path(p,'#c4fdff55',1.2,'hsl('+(221-9*h)+',62%,'+(43+2*h)+'%)'));
 // All three axes intersect at the projected origin. Dots remain visible through the mesh.
 c.save();
 c.lineCap='round';
 c.font=canvas.clientWidth<450?'bold 36px system-ui':'bold 28px system-ui';c.textAlign='center';c.textBaseline='middle';
 const label=(pt,text,color)=>{
  const [px,py]=project(pt);
  c.strokeStyle='#091c32';c.lineWidth=8;c.strokeText(text,px,py);
  c.fillStyle=color;c.fillText(text,px,py);
 };
 const axis=(v,name,col)=>{
  const at=k=>v.map(t=>t*k);
  c.setLineDash([.1,14]);
  path([at(name==="z"&&s===1?-.56:-1),at(1)],'#081d39bc',7);
  path([at(name==="z"&&s===1?-.56:-1),at(1)],col,5.4);
  c.setLineDash([]);
  const [ex,ey]=project(at(1)),[ox,oy]=project(at(0));
  c.save();c.translate(ex,ey);c.rotate(Math.atan2(ey-oy,ex-ox));
  c.fillStyle=col;c.beginPath();c.moveTo(4,0);c.lineTo(-13,8);c.lineTo(-13,-8);c.fill();c.restore();
  label(at(1.09),name,col);
  if(name!=='z')label(at(-1.09),'−'+name,col);
 };
 axis([3.08,0,0],'x','#b0fff0');
 axis([0,3.08,0],'y','#ffe0ed');
 axis([0,0,s===1?10:8],'z','#fff');
 if(z!==0){
  c.setLineDash([7,8]);path([[x,y,0],[x,y,z]],'#ffde70',3);c.setLineDash([]);
  const [bx,by]=project([x,y,0]);c.fillStyle='#ffde70';c.beginPath();c.arc(bx,by,5,0,Math.PI*2);c.fill();
 }
 c.restore();
 const line=[-.42,.42].map(k=>[x+k*u,y+k*v,z+k*slope]);
 path(line,'#172033',12);path(line,'#ffdf78',6);
 const [p,q]=project([x,y,z]);
 c.beginPath();c.arc(p,q,12,0,Math.PI*2);c.fillStyle='#ffdc69';c.fill();c.strokeStyle='#0b2238';c.lineWidth=4;c.stroke();
 get('point').textContent='P = ('+[x,y,z].map(fmt).join(', ')+')';
 get('meaning').textContent=(x===0&&y===0)?(s===1?'Minimum · all nearby heights are higher.':'Saddle · heights rise along x and fall along y.'):(Math.abs(slope)<1e-8?'Level to first order in this direction.':(slope>0?'Uphill':'Downhill')+' in this direction.');
 get('values').textContent='Height '+fmt(z)+'   ·   Gradient ('+fmt(2*x)+', '+fmt(2*s*y)+')   ·   Directional slope '+fmt(slope);
}
get('explorer').oninput=draw;
get('steep').onclick=()=>{
 const x=+get('cx').value,y=get('shape').value*get('cy').value;
 if(!x&&!y){get('meaning').textContent='Every directional derivative is zero here. Move the point to find a unique steepest direction.';return}
 get('theta').value=Math.round((Math.atan2(y,x)/rad+360)%360);draw();
};
get('zero').onclick=()=>{get('cx').value=get('cy').value=0;draw()};
get('reset').onclick=()=>{get('shape').selectedIndex=0;document.querySelectorAll('.knobs input').forEach(e=>e.value=e.defaultValue);draw()};
let anchor;
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);anchor=[e.clientX,+get('view').value]};
canvas.onpointermove=e=>{
 if(!canvas.hasPointerCapture(e.pointerId)||!anchor)return;
 get('view').value=((anchor[1]+(e.clientX-anchor[0])*360/canvas.clientWidth+180)%360+360)%360-180;
 draw();
};
draw();
})();
