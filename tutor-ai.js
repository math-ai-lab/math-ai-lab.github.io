(()=>{
 const $=id=>document.getElementById(id),form=$('ai-form');if(!form)return;
 const endpoint=window.MATHAI_TUTOR_ENDPOINT||'';
 const valid=(()=>{try{const u=new URL(endpoint);return u.protocol==='https:'&&u.pathname==='/ask'&&!u.username&&!u.password&&!u.search&&!u.hash;}catch{return false;}})();
 const state=$('ai-state'),submit=$('ai-submit'),notice=$('ai-notice'),feedback=$('ai-feedback'),transcript=$('ai-transcript'),links=$('ai-resources');
 let last=null,working=false,controller=null;
 state.textContent=valid?'Private pilot':'Setup pending';submit.disabled=!valid;
 notice.textContent=valid?'Enter the access code supplied by the lab. The guided tutor below is always available.':'AI pilot activation is pending. You can continue using all 58 guided topics below; no AI request will be sent.';
 function add(parent,tag,value){const node=document.createElement(tag);node.textContent=value;parent.append(node);return node;}
 function message(role,value){const box=add(transcript,'article','');box.className='ai-message';add(box,'h3',role);add(box,'p',value);}
 function clear(){last=null;transcript.replaceChildren();links.replaceChildren();feedback.textContent='';$('ai-question').value='';$('ai-solution').value='';}
 $('ai-clear').onclick=()=>{if(working)return;clear();$('ai-question').focus();};
 form.onsubmit=async e=>{
  e.preventDefault();if(!valid||working)return;
  const question=$('ai-question').value.trim(),attempt=$('ai-solution').value.trim(),code=$('ai-code').value.trim();
  if(!question||!code){feedback.textContent='Enter a question and an access code.';return;}
  working=true;submit.disabled=true;$('ai-clear').disabled=true;form.setAttribute('aria-busy','true');feedback.textContent='Preparing your tutoring response…';links.replaceChildren();
  const payload={question,attempt,mode:$('ai-mode').value,level:$('ai-level').value,topic:$('topics')?.value||'',previous:last};
  controller=new AbortController();const timer=setTimeout(()=>controller.abort(),55000);
  try{
   const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+code},body:JSON.stringify(payload),signal:controller.signal,cache:'no-store',credentials:'omit'});
   const data=await response.json();if(!response.ok)throw new Error(data.error||'The AI service is unavailable.');
   if(typeof data.answer!=='string'||!data.answer.trim())throw new Error('The AI tutor did not return an answer.');
   message('You',question+(attempt?'\nMy attempt: '+attempt:''));message('AI Tutor',data.answer);
   last={question:question.slice(0,700),answer:data.answer.slice(0,1800)};
   if(Array.isArray(data.resources)&&data.resources.length){add(links,'h3','Related Math & AI Lab resources');for(const r of data.resources){if(typeof r.path!=='string'||!r.path.startsWith('/')||r.path.startsWith('//')||r.path.includes('\\'))continue;const u=new URL(r.path,location.origin);if(u.origin!==location.origin)continue;const a=add(links,'a',String(r.title||'Open resource'));a.href=u.href;a.target='_blank';a.rel='noopener';}}
   $('ai-question').value='';$('ai-solution').value='';feedback.textContent='Response received. You can ask a follow-up question.';
  }catch(err){feedback.textContent=err.name==='AbortError'?'The request timed out. Try a shorter question.':String(err.message||'The AI tutor could not connect.');}
  finally{clearTimeout(timer);working=false;controller=null;submit.disabled=!valid;$('ai-clear').disabled=false;form.removeAttribute('aria-busy');}
 };
})();
