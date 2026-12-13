(()=>{
const get=id=>document.getElementById(id);
const canvas=document.querySelector('#explorer canvas'),c=canvas.getContext('2d');
const rad=Math.PI/180,fmt=x=>String(Math.round(x*1000)/1000);
function draw(){
 const [s,x,y,t,a]=['shape','cx','cy','theta','view'].map(id=>+get(id).value);
 document.querySelectorAll('.knobs input').forEach(e=>e.previousElementSibling.value=e.value);
 const u=Math.cos(t*rad),v=Math.sin(t*rad),C=Math.cos(a*rad),S=Math.sin(a*rad);
 const f=(i,j)=>i*i+s*j*j,z=f(x,y),slope=2*x*u+2*s*y*v;
 const project=([i,j,h])=>[430+118*(C*i+S*j),(s===1?486:350)+58*(S*i-C*j)-36*h];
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
 c.font='bold 27px system-ui';c.fillStyle='white';c.textAlign='center';
 for(const [i,j,label] of [[2.3,0,'+x'],[-2.3,0,'−x'],[0,2.3,'+y'],[0,-2.3,'−y']]){
  const [p,q]=project([i,j,f(i,j)*4/5.29]);c.fillText(label,p,q+8);
 }
 const line=[-.36,.36].map(k=>[x+k*u,y+k*v,z+k*slope]);
 path(line,'#172033',12);path(line,'#ffdf78',6);
 const [p,q]=project([x,y,z]);
 c.beginPath();c.arc(p,q,12,0,Math.PI*2);c.fillStyle='#ffdc69';c.fill();c.strokeStyle='#0b2238';c.lineWidth=4;c.stroke();
 get('values').textContent='Height '+fmt(z)+'   ·   Gradient ('+fmt(2*x)+', '+fmt(2*s*y)+')   ·   Directional slope '+fmt(slope);
}
get('explorer').oninput=draw;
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
