"""Build the offline-compatible review site using the Python standard library."""
from pathlib import Path
from seo import add_metadata
from studio import enrich, learning
from scanner import scanner
from html import escape
root = Path(__file__).resolve().parent
css = """
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#faf9f3;color:#152d2b;font:16px/1.55 system-ui,sans-serif}header,main,footer{max-width:1340px;margin:auto;padding:0 clamp(18px,5vw,76px)}header{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;padding-top:21px;padding-bottom:21px;border-bottom:1px solid #cbd0c4}.brand{font:bold 24px Georgia;letter-spacing:-1px;text-decoration:none}.brand b{font:600 18px monospace;color:#2254ac}nav{display:flex;gap:clamp(10px,1.7vw,26px);flex-wrap:wrap}a{color:inherit;text-underline-offset:4px}nav a{font-size:14px;text-decoration:none}a:hover{text-decoration:underline}.hero,.feature{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:5%;padding:clamp(40px,7vw,100px) 0}.eyebrow{font:600 12px/1.5 monospace;letter-spacing:.12em;text-transform:uppercase;color:#315853}h1,h2,h3{font-family:Georgia,serif;font-weight:normal;line-height:1.06}h1{font-size:clamp(43px,5.2vw,76px);letter-spacing:-.055em;margin:20px 0}h1 i{color:#235da4}h2{font-size:clamp(34px,4vw,56px);margin:14px 0}h3{font-size:26px}p{max-width:58ch}.actions{display:flex;align-items:center;flex-wrap:wrap;gap:20px;margin-top:26px}.button,button{font:600 14px system-ui;border:0;border-radius:5px;padding:13px 17px;background:#194e96;color:white;text-decoration:none;cursor:pointer}button{background:#e1f8ae;color:#102d29}.map{background:#122e32;color:#f1f8ee;border-radius:14px;padding:clamp(16px,3vw,32px);box-shadow:0 12px 40px #1a363214}.map small{color:#adcfbc;font:12px monospace}.map h3{margin:10px 0 4px}.map p{margin:6px 0;color:#d5e4da}.map svg{width:100%;display:block;margin:14px 0}.map output{display:block;min-height:48px;font-size:14px;padding-top:10px}.feature,section.row{border-top:1px solid #bac6bb}.feature{padding:42px 0;gap:8%;}.poster{position:relative;overflow:hidden;min-height:210px;display:grid;place-content:center;background:repeating-radial-gradient(ellipse at 85% 130%,transparent 0 15px,#aacfb933 16px 17px),#193e42;color:#e0f1ae;font:bold clamp(44px,7vw,96px) Georgia;letter-spacing:-.07em;border-radius:8px}.row{padding:34px 0;display:grid;grid-template-columns:1fr 1.25fr;gap:6%;align-items:baseline}.row h2{font-size:34px}.row p{margin:8px 0}footer{border-top:1px solid #bac6bb;padding-top:25px;padding-bottom:35px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px}.skip{position:absolute;left:-10000px}.skip:focus{left:10px;background:white;padding:10px;z-index:2}:focus-visible{outline:3px solid #d68418;outline-offset:3px}[hidden]{display:none!important}@media(max-width:800px){.hero,.feature,.row{grid-template-columns:1fr;gap:20px}.hero{padding:36px 0}.feature{padding:28px 0}nav{gap:10px 16px}.poster{min-height:155px}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
"""
coords = [(45,121),(118,121),(190,65),(265,65),(335,110)]
extra_css="""
.map select{max-width:100%;background:#edf6ed;color:#173233;padding:8px;border:0;border-radius:4px;font:inherit}.map label{display:block;margin:14px 0 5px}.map .commands{display:flex;flex-wrap:wrap;gap:8px}.map button:disabled{background:#345356;color:#d3dbd4;cursor:default}.map .halo{opacity:0}.map .candidate .halo{opacity:1}.map .pin{display:none}.map .target .pin{display:block}.map .route{stroke:#f4d77d;stroke-width:7}.map output{min-height:72px}.map text{font-size:14px}nav a[aria-current]{text-decoration:underline;text-underline-offset:6px}main{min-height:65vh}.inner{padding:48px 0}.inner>p{font-size:18px}.inner a{color:#195396}.map svg{background:radial-gradient(at 75% 55%,#234649,#122e32)}"""
css+=extra_css
segments=''.join(f'<path data-link="{i}" d="M{x} {y} L{u} {v}" fill="none" stroke="#81b7af" stroke-width="4"/>' for i,((x,y),(u,v)) in enumerate(zip(coords,coords[1:])))
nodes=''.join(f'<g data-site="{i}" transform="translate({x} {y})"><circle class="halo" r="13" fill="none" stroke="#d9f2a1" stroke-width="2"/><circle r="6" fill="#e6eee2"/><path class="pin" d="M0 -11Q-22 -38 -5 -42Q6 -46 10 -35Q13 -29 0 -11Z" fill="#e4f5a0"/><text y="31" text-anchor="middle" fill="#fff">{letter}</text></g>' for i,((x,y),letter) in enumerate(zip(coords,'ABCDE')))
mapview=f'''<aside class="map"><small>GRAPH THEORY / INTERACTIVE SIMULATION</small><h3>Find the fault. Send the crew.</h3><p>A station reports a signal fault. Your crew starts at C. Each sensor counts stops to the fault.</p><label for="incident">Simulated incident</label><select id="incident"><option>01 · Morning service</option><option>02 · Midday service</option><option>03 · Evening service</option><option>04 · Night service</option><option>05 · Control-room check</option></select><svg viewBox="0 0 380 174" role="img"><title>Transit line with five stations</title><defs><pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#638183"/></pattern></defs><rect width="380" height="174" fill="url(#grid)"/><g class="scene-buildings"><path d="M8 103V68L24 61 43 69V103ZM51 101V79H73V101ZM105 73V39L119 34 133 40V73ZM149 40V22H165V40ZM276 47V16H291V47ZM300 68V38L314 32 329 40V68ZM345 94V65H367V94Z"/></g><path d="M0 153Q100 90 152 124T380 155" fill="none" stroke="#326085" stroke-width="8"/>{segments}{nodes}</svg><p id="readings"></p><div class="commands"><button type="button" id="sensor">Connect sensor E</button><button type="button" id="dispatch" disabled>Dispatch inspection crew</button></div><output aria-live="polite"></output><noscript>Enable JavaScript to run the simulation. On this line, distances to C and E uniquely identify every station.</noscript></aside>'''
script=(root/'locator.js').read_text()
name='ThinkXP'
purpose='An interactive learning and assessment application that brings questions, gameplay, and learner progress into one experience.'
def row(id,title,body):
    return f'<section class="row" id="{id}"><h2>{title}</h2><div>{body}</div></section>'
def feature():
    return f'<section class="feature"><div class="poster" aria-hidden="true">ThinkXP</div><div><span class="eyebrow">Featured digital artifact · Pilot access by code</span><h2>{name}</h2><p>{purpose}</p><a href="thinkxp.html">Explore ThinkXP →</a></div></section>'
def feed(mode, heading):
    return f'<section class="lab-feed" data-feed="{mode}"><h2>{heading}</h2><div class="feed-rail" tabindex="0" aria-label="{heading}"></div></section>'

def page(file,title,body):
    main_class = ' class="lab-library-main"' if file in ('artifacts.html','math-mini-labs.html') else ''
    links = [('Home', 'index.html'), ('About', 'about.html'), ('Learning', 'courses.html'), ('Interactive Labs', 'artifacts.html'), ('Video Library', 'youtube.html'), ('Research', 'research.html'), ('Blogs', 'blogs.html'), ('Collaborations', 'collaborations.html'), ('Contact', 'contact.html')]
    sections = {'learning.html':'courses.html','what-does-gpt-learn.html':'blogs.html'}
    for tool in ['locate-the-fault','mathematical-workbench','prime-lock','thinkxp','math-mini-labs']:
        sections[tool+'.html']='artifacts.html'
    nav=''
    for label,url in links:
        current = ' aria-current="page"' if file==url else ' aria-current="location"' if sections.get(file)==url else ''
        href='https://mathailab.pk/' if url=='index.html' else url
        nav+=f'<a{current} href="{href}">{label}</a>'
    contact_note = '<p><strong>Lab email:</strong> <a href="mailto:hirabenish71@gmail.com">hirabenish71@gmail.com</a></p>'
    if file == 'contact.html':
        body = body.replace('<a href="https://drhirabenish.github.io/contact.html">',contact_note+'<a href="https://drhirabenish.github.io/contact.html">',1)
    course_link = '<p><a class="button" href="courses.html" style="color:white">Browse courses →</a></p>'
    if file == 'learning.html':
        body = body.replace('</h1>', '</h1>'+course_link, 1)
    body=enrich(file,body)
    html=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{escape(title)} | Math &amp; AI Lab</title><meta name="description" content="Explore digital artifacts, graph experiments and learning resources from Math &amp; AI Lab."><link rel="stylesheet" href="site.css"><link rel="stylesheet" href="studio.css?v=compact-1"><link rel="stylesheet" href="news.css?v=motion2"><link rel="stylesheet" href="cinema.css?v=overview"><link rel="stylesheet" href="footer.css"><link rel="stylesheet" href="menu.css"><script defer src="menu.js"></script></head><body><a class="skip" href="#main">Skip to content</a><header><a class="brand" href="index.html"><svg aria-hidden="true" focusable="false" width="32" height="34" viewBox="0 0 32 34" style="vertical-align:middle;margin-right:3px"><path fill="#27b8be" d="M16 1 30 9 16 17 2 9Z"/><path fill="#235dc0" d="M2 9 16 17V33L2 25Z"/><path fill="#6951c8" d="M16 17 30 9V25L16 33Z"/></svg> Math &amp; AI Lab</a><button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="primary-nav" aria-expanded="false"><span aria-hidden="true">☰</span></button><nav id="primary-nav" aria-label="Primary">{nav}</nav></header><main id="main"{main_class}>{body}</main>{(root/'footer.html').read_text()}<script defer src="locator.js"></script><script defer src="studio.js"></script><script defer src="lab-feed.js?v=latest2"></script></body></html>'''
    (root/file).write_text(add_metadata(file, html))
home = (root/'cinema.html').read_text() + '<script defer src="cinema.js?v=overview"></script>' + (root/'home-paths.html').read_text() + '<div class="lab-trail">'
outputs = [
    ('locate-the-fault.html', 'Interactive experiments', 'Find the fewest sensors needed to pinpoint a fault on three networks.', 'Try the experiment'),
    ('thinkxp.html', 'Learning applications', 'Practise mathematical reasoning with ThinkXP. The full pilot requires an access code.', 'Explore the ThinkXP pilot'),
    ('research.html', 'Computational research', 'We plan to test whether language models mistake local graph evidence for a global conclusion.', 'Explore the investigation'),
    ('courses.html', 'Courses &amp; explainers', 'Study linear algebra, discrete mathematics, and computing through lessons and interactive examples.', 'Browse courses'),
    ("blogs.html", "Lab blog", "Follow a mathematical idea from a question to a worked example, starting with how a model learns its weights.", "Read the blog"),
    ("youtube.html", "Mathematics Behind AI", "On Dr. Hira Benish’s YouTube channel, visual lessons turn abstract ideas into examples you can follow, from Hasse diagrams to the linear algebra of machine learning.", "Watch the latest videos"),
]
items = ''.join(f'<li><h3>{title}</h3><span>{intro}</span><a href="{url}">{action}</a></li>' for url,title,intro,action in outputs)
home += '<section id="about" class="build-story"><div><h2>What we build</h2></div><ul>'+items+'</ul></section>'
home += '<div id="latest">'+feed('news','Latest from the lab')+'</div></div>'
page('index.html','Home',home)
(root/'site.css').write_text(css)
gallery = (root / 'artifact-gallery.html').read_text()
page('artifacts.html', 'Interactive Labs', gallery)
page('math-mini-labs.html', 'Try the Math', (root / 'math-mini-labs-content.html').read_text())
thinkxp_thumbnail = '<img src="assets/thinkxp-thumbnail.svg" width="900" height="600" loading="lazy" alt="ThinkXP with illustrated mathematics and progress tiles" style="display:block;width:100%;height:auto">' 
page('thinkxp.html',name,'<p><a href="artifacts.html">← Interactive Labs</a></p><span class="eyebrow">Educational technology · Pilot access by code</span><h1>ThinkXP</h1><p>'+purpose+'</p>'+thinkxp_thumbnail+row('problem','The learning problem','<p>A single score gives learners little sense of the questions they have worked through. ThinkXP brings assessment activities and progress into the same learning experience.</p>')+row('workflow','How it works','<p>Work through a question, submit a response, and continue through the activity. Learner progress provides a record across the experience.</p>')+row('foundations','Educational foundations','<p>Question-based practice gives learners repeated opportunities to retrieve and apply knowledge. An evaluation of ThinkXP’s learning outcomes remains future work.</p>')+row('status','Development &amp; credits','<p>Developed by <a href="about.html#founder">Dr. Hira Benish</a>. The full pilot requires an access code. Email <a href="mailto:hirabenish71@gmail.com">Dr. Hira Benish</a> to request one.</p>'))
sections={
'learning':('Learning &amp; resources','Mathematics Behind AI connects classroom mathematics to computational examples.','Try graph-based reasoning','Use the Interactive Labs fault locator to compare one sensor with two. Before connecting sensor E, predict which pairs of stations the control room can distinguish. Explore teaching resources through the founder’s academic site.','https://drhirabenish.github.io/teaching.html','Explore teaching resources'),
'contact':('Contact','For collaboration, artifact feedback, or teaching enquiries, contact Dr. Hira Benish, Founder &amp; Director.','Start a conversation','Include the project or resource name and the question you want to explore. For feedback on a digital artifact, include the steps you tried and what you observed.','https://drhirabenish.github.io/contact.html','Open Dr. Hira Benish’s contact page')}
page('about.html','About the lab','<link rel="stylesheet" href="about.css?v=mission-first-3">' + (root / 'about-content.html').read_text())
page('collaborations.html', 'Collaborations', (root / 'collaborations-content.html').read_text())
page('research.html', 'Research', (root / 'research-content.html').read_text())
for slug,(title,intro,heading,detail,url,label) in sections.items():
    page(slug+'.html',title.replace('&amp;','&'),f'<article class="inner"><h1>{title}</h1><p>{intro}</p>'+row('details',heading,f'<p>{detail}</p><a href="{url}">{label} →</a>')+'</article>')

catalog = (root / 'learning-catalog.html').read_text()
catalog = catalog.replace('<!-- CYCLE -->', (root / 'cycle-practice.html').read_text())
catalog = catalog.replace('<!-- SHEAR -->', scanner(True))
catalog = catalog.replace('<!-- ROTATION -->', learning())
page('courses.html', 'Courses & Learning', catalog)

page('youtube.html','Video Library','<article class="inner video-hub">'+(root / 'youtube-playlists.html').read_text()+feed('videos','Latest three uploads')+'</article>')
page('blogs.html','Blogs',(root/'blogs-index.html').read_text())
page('what-does-gpt-learn.html','What Does GPT Actually Learn?',(root/'reader.html').read_text())
(root/'learning.html').write_text((root/'courses.html').read_text())


# Shared footer, preview metadata, seeded feeds and canonical sitemap.
from site_publish import sync
sync()
