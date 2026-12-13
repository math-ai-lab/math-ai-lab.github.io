(()=>{
 const n=Number(document.querySelector('[data-lesson]').dataset.lesson);
 const [low,high,step,start,fn]=[
 [-4,4,.1,1,x=>'Path limit = '+x/(1+x*x)],
 [-4,4,.25,-2,x=>'Rate in degrees per second = '+(4+3*x)],
 [0,360,1,45,x=>'Slope at (1,2) = '+(2*Math.cos(x*Math.PI/180)+4*Math.sin(x*Math.PI/180))],
 [-3,3,.25,-1,x=>'D = '+4*x+' · '+(x>0?'Minimum':x<0?'Saddle':'A flat line of minima')],
 [0,6,.25,2,x=>'Mass in kg = '+(x+x*x/2)],
 [0,5,.1,2,x=>'Correct area = '+Math.PI*x*x+' · Omitting r gives '+2*Math.PI*x],
 [0,6,.25,1,x=>'Counterclockwise circulation = '+2*x],
 [-3,6,.25,0,x=>x<=-2?'Integral diverges':'Transform = '+1/(x+2)],
 [0,4,.05,0,x=>'Excess temperature = '+8*Math.exp(-2*x)],
 [0,20,1,6,x=>'Frequency in Hz = '+x/2]
 ][n-1];
 const slider=document.getElementById('vary');
 Object.assign(slider,{min:low,max:high,step,value:start});
 slider.oninput=()=>{
  document.getElementById('parameter').textContent=slider.value;
  document.getElementById('result').textContent=fn(+slider.value).replace(/-?\d+\.\d+(?:e[+-]?\d+)?/g,m=>String(Math.round(+m*1000)/1000));
 };
 slider.oninput();
})();

// The course and the Mini Labs player use the same controls and calculations.
(()=>{
 const n=+document.querySelector('[data-lesson]').dataset.lesson;
 const slider=document.getElementById('vary');
 const figure=document.createElement('figure');
 figure.style.cssText='margin:12px 0;background:#f2f8fb;color:#193753;border-radius:14px;padding:10px;font:15px/1.45 system-ui;break-inside:avoid';
 slider.after(figure);
 const deg=Math.PI/180;
 const [title,formula,lo,hi,fn,hint]=[
 ['Limit along y = mx','m / (1 + m²)',-.6,.6,x=>x/(1+x*x),'Compare m = 0 and m = 1. Two different answers rule out a common limit.'],
 ['Temperature rate','4 + 3v',-9,17,x=>4+3*x,'Eastward speed is 1. The rate changes sign at v = −4/3, between two slider positions.'],
 ['Slope by heading','2 cos θ + 4 sin θ',-5,5,x=>2*Math.cos(deg*x)+4*Math.sin(deg*x),'A quarter turn from the steepest ascent gives zero slope.'],
 ['Hessian determinant','D = 4b',-13,13,x=>4*x,'For x² + by², b = 0 leaves an entire line of minima. The determinant alone is inconclusive.'],
 ['Mass of a strip of width w','w + w²/2',0,25,x=>x+x*x/2,'The density increases with position. Equal additions to the width add more mass further along.'],
 ['Disc area','πr²',0,80,x=>Math.PI*x*x,'The dotted comparison 2πr omits the radial factor. The two numbers agree at r = 2.'],
 ['Circulation around a rectangle','2w',-13,13,x=>2*x,'Teal is counterclockwise. The dotted line reverses the path. Height stays at 1.'],
 ['Laplace transform','1 / (s + 2), s > −2',0,4.2,x=>x<=-2?null:1/(x+2),'The shaded region diverges. The curve rises beyond the chart near −2.'],
 ['Excess temperature','8 exp(−2t)',0,8.5,x=>8*Math.exp(-2*x),'Compare successive halvings. Each takes about 0.347 time units.'],
 ['Frequency of each bin','k × 20 / 40',0,10.5,x=>x/2,'Each dot is a bin for 40 samples at 20 Hz. Bin 0 is the constant component.']
 ][n-1];
 const a=+slider.min,b=+slider.max,X=x=>42+248*(x-a)/(b-a),Y=y=>138-116*(y-lo)/(hi-lo);
 const fmt=x=>+x.toFixed(3);
 function draw(){
  const t=+slider.value,v=fn(t);
  const line=(f,alt=false)=>{
   let pts=[];
   for(let j=0;j<=300;j++){
    const x=a+j*(b-a)/300,y=f(x);
    if(y!==null&&y<=hi&&y>=lo)pts.push(fmt(X(x))+','+fmt(Y(y)));
   }
   return '<polyline fill="none" stroke-width="2.6" '+(alt?'stroke="#7752a3" stroke-dasharray="5 4"':'stroke="#08776e"')+' points="'+pts.join(' ')+'"/>';
  };
  const cursor=v===null?'': '<circle cx="'+X(t)+'" cy="'+Y(v)+'" r="5" stroke="#fff" stroke-width="1.5" fill="#c04c14"/>';
  figure.innerHTML='<b>'+title+'</b> · '+formula+
   '<svg style="display:block;width:100%;max-width:460px;margin:auto;font:14px system-ui;fill:#193753" viewBox="0 0 320 167" aria-hidden="true">'+
   (n===8?'<rect x="42" y="22" width="27.56" height="116" fill="#f6d9d1"/>':'')+
   '<path d="M42 22V138H290 M42 '+Y(0)+'H290 M'+X(t)+' 22V138" fill="none" stroke="#7794ad" stroke-dasharray="3 3"/>'+
   '<text x="35" text-anchor="end" y="27">'+hi+'</text><text x="35" text-anchor="end" y="140">'+lo+'</text>'+
   (lo<0?'<text x="35" text-anchor="end" y="'+(Y(0)+4)+'">0</text>':'')+
   '<text x="42" y="157">'+a+'</text><text x="290" y="157" text-anchor="end">'+b+'</text>'+
   (n===6?line(x=>2*Math.PI*x,true):n===7?line(x=>-2*x,true):'')+
   (n===10?Array.from({length:21},(_,x)=>'<circle fill="#08776e" cx="'+X(x)+'" cy="'+Y(fn(x))+'" r="2.7"/>').join(''):line(fn))+
   cursor+'</svg><figcaption style="font:inherit">'+hint+'</figcaption>';
 }
 slider.addEventListener('input',draw);draw();
 document.getElementById('result').setAttribute('aria-live','polite');
})();
