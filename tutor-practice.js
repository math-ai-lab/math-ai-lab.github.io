// Pure practice generators. No network access or arbitrary code evaluation.
const TutorPractice = (() => {
 const rand=(n,rng)=>Math.floor(rng()*n);
 const make=(prompt,answer,wrong,explanation)=>({prompt,answer:String(answer),choices:[String(answer),...wrong.map(String)],explanation});
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 function generate(id,rng=Math.random){
  let a=2+rand(8,rng), b=2+rand(7,rng), c=2+rand(5,rng);
  switch(id){
   case 'algebra': return make('Solve '+a+'x + '+b+' = '+(a*c+b)+'.',c,[c+1,c+2],'Subtract '+b+', then divide by '+a+'. x = '+c+'.');
   case 'vectors':{const v=a*b-c;return make('Find the dot product of ('+a+', 1) and ('+b+', −'+c+').',v,[a*b+c,a*b],'Multiply matching coordinates and add: '+a+' × '+b+' − '+c+' = '+v+'.');}
   case 'matrix':return make('A dataset contains '+(a+20)+' observations and '+b+' features. What is its shape?',(a+20)+' × '+b,[b+' × '+(a+20),((a+20)*b)+' × 1'],'Rows are observations; columns are features.');
   case 'derivative':return make('For f(x) = x², calculate f′('+a+').',2*a,[a,a*2+1],'The power rule gives f′(x)=2x, so f′('+a+')='+2*a+'.');
   case 'integral':return make('Evaluate the integral of 2x from 0 to '+a+'.',a*a,[a*a+1,a*a-1],'Use the antiderivative x², then subtract its value at zero.');
   case 'gradient':return make('For f(x,y)=x²+y², find the gradient at ('+a+', '+b+').','('+2*a+', '+2*b+')',['('+a+', '+b+')','(−'+2*a+', −'+2*b+')'],'Differentiate separately with respect to x and y.');
   case 'fit':return make('Two residuals are −'+a+' and '+b+'. Find the sum of squared residuals.',a*a+b*b,[a*a+b*b+1,a*a+b*b-1],'Square each residual and add: '+a+'² + '+b+'².');
   case 'python':return make('What does list(range('+a+', '+(a+3)+')) produce?','['+a+', '+(a+1)+', '+(a+2)+']',['['+(a+1)+', '+(a+2)+', '+(a+3)+']','['+a+', '+(a+1)+', '+(a+2)+', '+(a+3)+']'],'range includes the start and excludes the stop.');
   case 'pythonlist':return make('Given a=['+a+', '+(a+10)+', '+(a+20)+'], what is a[-1]?',a+20,[a,a+10],'A negative index of −1 selects the last item.');
   case 'pyfunction':return make('If f(x) returns '+a+'*x + '+b+', what does f('+c+') return?',a*c+b,[a*c,a*c+b+1],'Multiply '+a+' by '+c+', then add '+b+'.');
   case 'matrixproduct':return make('What is the product shape of ('+(a+10)+'×'+b+')('+b+'×'+c+')?',(a+10)+' × '+c,[b+' × '+b,c+' × '+(a+10)],'Keep the outer dimensions.');
   case 'd10':return make('For f(x)=x² and g(x)=x+'+b+', find (f ∘ g)('+a+').',(a+b)**2,[a*a+b,a+b],'Evaluate g first, then square its result.');
   case 'd13':{const x=a*b,y=a*c,g=gcd(x,y);return make('Find gcd('+x+', '+y+').',g,[g+1,g+2],'Use repeated remainders or list common divisors; the greatest is '+g+'.');}
   case 'd14':{const n=a*b+1;return make('Find '+n+' mod '+b+'.',1,[0,2],'The remainder after '+a+' complete groups of '+b+' is 1.');}
   case 'd15':return make('A geometric sequence starts at '+a+' with ratio '+b+'. Find the third term.',a*b*b,[a*b,a*b*b+1],'Multiply the first term by the ratio twice.');
   case 'd16':return make('Find '+a+' + '+2*a+' + '+3*a+' + '+4*a+'.',10*a,[4*a,6*a],'There are four terms; their sum is (1+2+3+4)×'+a+'.');
   case 'metricdim':return make('What is the metric dimension of a path on '+(a+2)+' vertices?',1,[2,0],'Distances from an endpoint are all distinct.');
   case 'fixing':return make('Find the fixing number of the complete graph K_'+(a+2)+'.',a+1,[a,a+2],'All but one vertex must be fixed, or two unfixed vertices could be swapped.');
   case 'fractionalmetric':return make('In K_'+(a+2)+', each vertex gets weight 1/2. Find the total weight.',(a+2)/2,[a+2,(a+2)/2+1],'Multiply the number of vertices by one-half.');
   default:return null;
  }
 }
 return {generate};
})();
