(()=>{
const n=+document.querySelector('[data-lesson]').dataset.lesson;
const f=v=>+v.toFixed(4);
const [min,max,step,value,calc]=[
 [65,130,5,80,t=>'Notebook = '+(130-t)+' · Pen = '+(2*t-130)],
 [-2,3,.5,2,t=>'Rotate first → (0, 1) · Stretch first → (0, '+t+')'],
 [-5,5,1,2,t=>'Movement ('+t+', '+(-t)+') · Sum = 0'],
 [-3,7,1,5,t=>'Coordinates in (u, v) = ('+(t-2)+', 2)'],
 [-4,4,1,-2,t=>'Image = ('+(2+t)+', 0)'],
 [-2,5,.1,2,t=>'Distance to (3, 1) = '+f(Math.hypot(3-t,1-t))],
 [-1,4,.1,1.5,t=>'Sum of squared errors = '+f((t-1)**2+1+(2-t)**2)],
 [0,6,1,2,t=>'Starting at (1, 0) → ('+(3**t+1)/2+', '+(3**t-1)/2+')'],
 [0,4,.1,2,t=>'Retained energy = '+f(1600/(16+t*t))+'%'],
 [1,2,.01,1.1,t=>t===1?'Duplicate rows · no unique solution':'A 0.01 meter error changes y by '+f(.01/(t-1))]
][n-1];
const el=id=>document.getElementById(id),slider=el('vary');
Object.assign(slider,{min,max,step,value});
slider.oninput=()=>{el('parameter').textContent=slider.value;el('result').textContent=calc(+slider.value)};
slider.oninput();
if(!el('plane'))return;
const c=el('plane').getContext('2d'),I=[1,0,0,1],R=[0,-1,1,0],A=[2,0,0,1];
const presets=[A,R,[1,1,0,0],[2,1,1,2],[1,1,0,1],[1,0,0,-1],I];
function apply([a,b,c,d],[x,y]){return [a*x+b*y,c*x+d*y]}
function product(M,N){return [0,1].flatMap(i=>[0,1].map(j=>M[i*2]*N[j]+M[i*2+1]*N[2+j]))}
const vec=v=>'('+v.join(', ')+')';
function draw(){
 const M=presets[+el('m').value],N=presets[+el('n').value],rev=el('swap').checked;
 const P=rev?product(N,M):product(M,N),v=[+el('vx').value,+el('vy').value],w=apply(P,v);
 const [a,b,d,e]=P,det=a*e-b*d;
 el('coords').textContent=vec(v);
 const size=Math.max(4,...w.map(Math.abs),Math.abs(a)+Math.abs(b),Math.abs(d)+Math.abs(e)),r=320/size;
 function line(x,y,color,width=2,arrow=false){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x[0]*r,-x[1]*r);c.lineTo(y[0]*r,-y[1]*r);c.stroke();
  if(arrow&&y.some(Boolean)){c.save();c.translate(y[0]*r,-y[1]*r);c.rotate(Math.atan2(-y[1],y[0]));c.fillStyle=color;c.beginPath();c.moveTo(0,0);c.lineTo(-20,10);c.lineTo(-20,-10);c.fill();c.restore()}
 }
 c.setTransform(1,0,0,1,380,380);c.fillStyle='#102a47';c.fillRect(-380,-380,760,760);
 for(let j=-size;j<=size;j++){line([j,-size],[j,size],'#284764');line([-size,j],[size,j],'#284764')}
 c.setLineDash([4,8]);line([-size,0],[size,0],'white',3,true);line([0,-size],[0,size],'white',3,true);c.setLineDash([]);
 c.font='32px system-ui';c.fillStyle='white';c.fillText('x',334,8);c.fillText('y',-6,-337);
 c.fillText('Grid step = 1',-350,356);
 const square=[[0,0],[1,0],[1,1],[0,1]];
 for(const [corners,color] of [[square,'#b2a4ff'],[square.map(p=>apply(P,p)),'#4de4cd']]){
  c.beginPath();corners.forEach(([x,y])=>c.lineTo(r*x,-r*y));c.closePath();c.fillStyle=color+'42';c.fill();c.strokeStyle=color;c.lineWidth=5;c.stroke()
 }
 line([0,0],v,'#c3adff',17,true);line([0,0],w,'#ffdb68',6,true);
 const aligned=v.some(Boolean)&&v[0]*w[1]===v[1]*w[0];
 const k=v[0]?w[0]/v[0]:v[1]?w[1]/v[1]:0;
 const result=(rev?'BA':'AB')+' = [ '+a+'  '+b+' ; '+d+'  '+e+' ]';
 el('product').textContent=result+' · det = '+det;
 el('output').textContent=vec(v)+' → '+vec(w)+' · '+(aligned?'Eigenvector with λ = '+k:!v.some(Boolean)?'Zero is excluded from eigenvectors.':'The input is not an eigenvector.');
 el('area').textContent='Image area = '+Math.abs(det)+(det===0?' · The square collapses.':det<0?' · Orientation reverses.':' · Orientation is preserved.');
}
el('explorer').oninput=draw;
el('default').onclick=()=>{
 el('m').value=n===8?'3':n===5?'2':'0';el('n').value=n===2?'1':'6';
 el('swap').checked=false;el('vx').value=1;el('vy').value=n===8?1:0;draw();
};
el('default').click();
})();
