(function(root){
const trips=[
 {id:'A',x:1,y:1,vehicle:'Bike'},{id:'B',x:2,y:2.5,vehicle:'Bike'},
 {id:'C',x:3,y:2,vehicle:'Bike'},{id:'D',x:4,y:4,vehicle:'Van'},
 {id:'E',x:5,y:3,vehicle:'Bike'},{id:'F',x:6,y:5.5,vehicle:'Van'},
 {id:'G',x:7,y:7,vehicle:'Van'},{id:'H',x:8,y:6,vehicle:'Van'}
];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const classify=p=>{
 const neighbours=trips.map(t=>({...t,d:dist(t,p)})).sort((a,b)=>a.d-b.d||a.id.localeCompare(b.id)).slice(0,3);
 const bike=neighbours.filter(t=>t.vehicle==='Bike').length;
 return {neighbours,vehicle:bike>=2?'Bike':'Van',votes:Math.max(bike,3-bike)};
};
const pairs=trips.flatMap((a,i)=>trips.slice(i+1).map(b=>({a,b,d:dist(a,b)}))).sort((a,b)=>a.d-b.d);
function connect(r){
 const parents=new Map(trips.map(t=>[t.id,t.id]));
 const find=id=>parents.get(id)===id?id:find(parents.get(id));
 const edges=pairs.filter(e=>e.d<=r+1e-10);
 edges.forEach(({a,b})=>parents.set(find(a.id),find(b.id)));
 const groups=new Map();
 for(const t of trips){const key=find(t.id);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(t.id)}
 return {edges,groups:[...groups.values()]};
}
const minimum=pairs.find(({d})=>connect(d).groups.length===1).d;
const average=arr=>arr.reduce((a,b)=>a+b,0)/arr.length;
const mx=average(trips.map(t=>t.x)),my=average(trips.map(t=>t.y));
const slope=trips.reduce((s,t)=>s+(t.x-mx)*(t.y-my),0)/trips.reduce((s,t)=>s+(t.x-mx)**2,0);
const predict=(m,x)=>my+m*(x-mx);
const mse=m=>average(trips.map(t=>(t.y-predict(m,t.x))**2));
const api={trips,dist,classify,connect,minimum,mx,my,slope,predict,mse}; if(typeof module==='object')module.exports=api;else root.CampusMath=api;
})(globalThis);
