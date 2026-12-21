(() => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!button || !nav) return;
  const links = [["/", "Home"], ["/about.html", "About"], ["/courses.html", "Learning"], ["/artifacts.html", "Interactive Labs"], ["/youtube.html", "Video Library"], ["/research.html", "Research"], ["/blogs.html", "Blogs"], ["/collaborations.html", "Collaborations"], ["/contact.html", "Contact"]];
  const page = location.pathname.replace(/\/index\.html$/, '/');
  function current(href) {
    if (page.startsWith('/blogs/') || ['/what-does-gpt-learn.html','/ai-voice-scam-test.html'].includes(page)) return href === '/blogs.html';
    if (page === '/learning.html' || page.startsWith('/courses/')) return href === '/courses.html';
    if (page.startsWith('/research-mini-labs/') || ["/math-mini-labs.html","/locate-the-fault.html","/mathematical-workbench.html","/prime-lock.html","/number-theory-arcade.html","/sequence-labs.html","/twin-lab.html","/two-step-colour-challenge.html","/thinkxp.html"].includes(page)) return href === '/artifacts.html';
    if (['/weekly-challenge.html','/educator-toolkit.html','/student-gallery.html','/tutor.html'].includes(page)) return href === '/courses.html';
    if (['/graph-reasoning.html','/landmark-data.html'].includes(page)) return href === '/research.html';
    if (page.startsWith('/people/')) return href === '/collaborations.html';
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
  button.closest('header')?.classList.add('menu-enhanced');
})();
