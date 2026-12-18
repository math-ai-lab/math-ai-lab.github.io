/* Each section and the homepage read the same published records. */
(async () => {
  const host=document.querySelector('[data-feed]');
  if(!host)return;
  const mode=host.dataset.feed;
  const read=async url=>{const r=await fetch(url,{cache:'no-cache'});if(!r.ok)throw Error(r.status);return r.json()};
  const emptyCatalog={artifacts:[],blogs:[],projects:[]};
  const [data,snapshot]=await Promise.all([
    read('lab-publications.json').catch(()=>null),
    read('video-snapshot.json').catch(()=>[])
  ]);
  const catalog=data||emptyCatalog;
  const validVideo=v=>v&&/^[\w-]{11}$/.test(v.id)&&typeof v.title==='string'&&Number.isFinite(Date.parse(v.date));
  let videos=Array.isArray(snapshot)?snapshot.filter(validVideo):[];
  const channel='UCGt3ddfae13LQoVHRorz73g';
  const key='math-ai-videos-'+channel;
  function safe(url){try{const u=new URL(url,location.href);return u.protocol==='https:'||u.origin===location.origin?u.href:null}catch{return null}}
  function render(){
    if(mode!=='videos'&&!data)return;
    const media=videos.map(v=>({...v,type:v.type==='Short'?'Short':'Video',url:'https://www.youtube.com/'+(v.type==='Short'?'shorts/':'watch?v=')+v.id}));
    const artifacts=(catalog.artifacts||[]).map(v=>({...v,type:'Artifact'}));
    const blogs=(catalog.blogs||[]).map(v=>({...v,type:'Blog'}));
    const projects=(catalog.projects||[]).map(v=>({...v,type:'Project'}));
    const list=mode==='projects'?projects:mode==='videos'?media:mode==='blogs'?blogs:mode==='artifacts'?artifacts:[...projects,...artifacts,...blogs,...media];
    const cards=list.filter(v=>safe(v.url)&&Date.parse(v.date)<=Date.now()).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,mode==='news'?3:mode==='videos'?3:Infinity);
    const rail=host.querySelector('.feed-rail');if(!rail||!cards.length)return;const next=document.createDocumentFragment();
    for(const v of cards){
      const card=document.createElement('a');card.className='feed-card';card.href=safe(v.url);
      if(v.thumbnail || v.id){const img=document.createElement('img');img.src=v.thumbnail || 'https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg';img.alt='';img.loading='lazy';card.append(img)}
      else{const art=document.createElement('div');art.className='feed-art';art.textContent=v.type==='Project'?'▥':v.type==='Blog'?'ŷ = wx + b':'∑';art.setAttribute('aria-hidden','true');card.append(art)}
      const meta=document.createElement('small');meta.textContent=mode==='projects' && v.topic ? v.topic : v.type+' · '+v.date.slice(0,10);
      const title=document.createElement('strong');title.textContent=v.title;
      card.append(meta,title);
      if(v.summary && (mode==='projects'||mode==='blogs')){const p=document.createElement('p');p.textContent=v.summary;card.append(p)}
      if (mode === 'projects' || mode === 'blogs') {
        const action = document.createElement('span');
        action.textContent = mode === 'blogs' ? 'Read article →' : 'Open case study ↗';
        card.append(action);
      }
      next.append(card);
    }
    // A stale catalog must not remove newly published static article cards.
    if(mode==='blogs'){
      const urls=new Set(cards.map(v=>safe(v.url)));
      for(const link of rail.querySelectorAll('a.feed-card')){
        if(!urls.has(link.href)){urls.add(link.href);next.append(link)}
      }
    }
    rail.replaceChildren(next);
  }
  render();
  if(!['news','videos'].includes(mode))return;
  try{
    const cache=JSON.parse(localStorage.getItem(key)||'null');
    if(cache?.videos?.length&&Date.now()-cache.time<900000){const recent=cache.videos.filter(validVideo);if(recent.length===3&&Date.parse(recent[0].date)>=(Date.parse(videos[0]?.date)||0)){videos=recent;render();return}}
  }catch{}
  try{
    const feed=await read('https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent('https://www.youtube.com/feeds/videos.xml?channel_id='+channel));
    const latest=(feed.items||[]).flatMap(item=>{
      try{
        const url=new URL(item.link);
        if(url.hostname!=='www.youtube.com'&&url.hostname!=='youtube.com')return [];
        const short=url.pathname.match(/^\/shorts\/([\w-]{11})\/?$/);
        const id=short?.[1]||url.searchParams.get('v')||item.guid?.split(':').pop();
        const title=item.title.replace(/&(?:amp|quot|apos|lt|gt);/g, entity => ({'&amp;':'&','&quot;':'"','&apos;':"'",'&lt;':'<','&gt;':'>'})[entity]);
        const date=item.pubDate.replace(' ','T')+'Z';
        return [{id,title,date,type:short?'Short':'Video'}];
      }catch{return []}
    }).filter(validVideo).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,3);
    if(latest.length===3&&Date.parse(latest[0].date)>=(Date.parse(snapshot?.[0]?.date)||0)){videos=latest;render();try{localStorage.setItem(key,JSON.stringify({time:Date.now(),videos}))}catch{}}
  }catch{/* The verified snapshot stays visible during a feed outage. */}
})().catch(()=>{});

