(() => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!button || !nav) return;
  const links = [["/","Home"],["/research.html","Research"],["/courses.html","Learning"],["/artifacts.html","Interactive Labs"],["/collaborations.html","People"],["/research.html#publications","Publications"],["/contact.html","Contact"]];
  const page = location.pathname.replace(/\/index\.html$/, '/');
  function current(href) {
    if (page === '/research.html' && location.hash === '#publications') return href === '/research.html#publications';
    if (page.startsWith('/courses/')) return href === '/courses.html';
    if (page.startsWith('/research-mini-labs/')) return href === '/artifacts.html';
    return href === page;
  }
  const existing = Array.from(nav.querySelectorAll('a'));
  if (existing.length !== links.length || existing.some((a,i)=>a.getAttribute('href')!==links[i][0] || a.textContent.trim()!==links[i][1])) {
    nav.replaceChildren(...links.map(([href,label])=>{const a=document.createElement('a');a.href=href;a.textContent=label;return a;}));
  }
  function markCurrent(){Array.from(nav.querySelectorAll('a')).forEach(a=>{if(current(a.getAttribute('href')))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
  markCurrent(); window.addEventListener('hashchange',markCurrent);
  function setMenu(open){button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Close menu':'Open menu');}
  button.addEventListener('click',()=>setMenu(button.getAttribute('aria-expanded')==='false'));
  nav.addEventListener('click',event=>{if(event.target.closest('a'))setMenu(false);});
  document.addEventListener('click',event=>{if(!event.target.closest('header'))setMenu(false);});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){setMenu(false);button.focus();}});
})();
