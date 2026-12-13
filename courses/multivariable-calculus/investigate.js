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
