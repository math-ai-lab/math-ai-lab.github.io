(()=>{
 if(window!==window.top||document.querySelector('mathai-launch'))return;
 const path=location.pathname;
 const map={
 'linear-algebra':'vectors','linear-algebra-for-ml':'fit','linear-algebra-for-data-science':'matrix','multivariable-calculus':'gradient','discrete-structures':'d9',
 'what-does-gpt-learn':'tokens','ai-voice-scam-test':'evidence','research':'study','graph-reasoning':'counter','landmark-data':'distance','locate-the-fault':'distance','two-step-colour-challenge':'colour','mathematical-workbench':'vectors','prime-lock':'prime','math-mini-labs':'d9','sequence-labs':'d15','number-theory-arcade':'d13','thinkxp':'d23','student-gallery':'study','educator-toolkit':'study','weekly-challenge':'counter','artifacts':'distance','blogs':'tokens','collaborations':'study','youtube':'d1','discrete-mathematics-for-ai':'d1'
 };
 const lecture=path.match(/lecture-(\d+)/);
 const section=path.split('/').filter(s=>s&&s!=='index.html').pop()?.replace('.html','');
 const host=document.createElement('mathai-launch');
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 :host{all:initial;font:600 15px system-ui}
 button,a{font:inherit;cursor:pointer;color:#104655}
 button{border:0;background:none;padding:10px}
 #open{position:fixed;bottom:calc(16px + env(safe-area-inset-bottom));right:16px;z-index:9998;background:#102747;color:white;border:1px solid #81e6da;border-radius:32px;box-shadow:0 4px 18px #11274544;padding:12px 17px}
 span{color:#86efda;margin-right:5px}
 dialog{padding:0;border:0;border-radius:18px;width:min(460px,96vw);height:min(780px,92dvh);margin:auto 2vw auto auto;overflow:hidden}
 dialog::backdrop{background:#08193166}
 div{display:flex;justify-content:space-between;align-items:center;padding:0 15px;height:48px}
 iframe{border:0;display:block;width:100%;height:calc(100% - 48px)}
 @media(max-width:600px){#open{font-size:13px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));padding:12px}}
 @media print{ :host{display:none} }
 </style><button id="open" aria-haspopup="dialog"><span>✦</span>MathAI Tutor</button>
 <dialog aria-label="MathAI Tutor"><div><a target="_blank" rel="noopener">Full page ↗</a><button autofocus>Close ×</button></div><iframe title="MathAI Tutor practice"></iframe></dialog>`;
 const dialog=root.querySelector('dialog'),frame=root.querySelector('iframe');
 root.querySelector('#open').onclick=()=>{
  let topic=lecture?'d'+(2*Number(lecture[1])-1):map[section];
  if(path.includes('/discrete-mathematics-for-ai/'))topic=topic||'d1';
  if(section==='math-mini-labs'&&location.hash==='#functions')topic='d10';
  if(section==='number-theory-arcade'&&location.hash==='#scan')topic='d14';
  const url='/tutor.html'+(topic?'?topic='+topic:'');
  if(frame.getAttribute('src')!==url)frame.src=url;
  root.querySelector('a').href=url;
  dialog.showModal();
 };
 root.querySelector('dialog button').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 window.addEventListener("message",e=>{
  if(e.origin===location.origin&&e.source===frame.contentWindow&&/^[a-z0-9]+$/.test(e.data?.mathaiTopic||""))root.querySelector("a").href="/tutor.html?topic="+e.data.mathaiTopic;
 });
 document.body.append(host);
})();
