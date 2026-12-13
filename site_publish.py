"""Synchronize shared static page elements; run after build.py or page edits."""
from datetime import datetime, timezone
from html import escape, unescape
from pathlib import Path
from urllib.parse import urljoin, urlsplit
import json
import re
from xml.sax.saxutils import escape as xml_escape

ROOT = Path(__file__).resolve().parent
BASE = 'https://mathailab.pk/'
ORG = BASE + '#organization'
PERSON = 'https://drhirabenish.github.io/#person'
PREVIEW = BASE + 'assets/share-preview.png'
YOUTUBE = 'https://www.youtube.com/@DrHiraBenish'
LINKEDIN = 'https://www.linkedin.com/company/maths-ai-lab/'
GITHUB = 'https://github.com/math-ai-lab'
COURSES = {
    'discrete-structures': 'Foundational logic, proofs, relations and discrete structures for computer science, including algorithms, data structures and databases.',
    'discrete-mathematics-for-ai': 'A first-semester course for BS Artificial Intelligence students covering logic, proofs, sets, relations and graphs, with AI scenarios and selected Python examples.',
    'linear-algebra': 'A general introduction to linear systems, vector spaces, matrices and linear transformations.',
    'linear-algebra-for-ml': 'Linear algebra foundations for machine learning, including orthogonality, least squares and model fitting.',
    'linear-algebra-for-data-science': 'Linear algebra for representing and manipulating data, with projections, feature engineering and dimensionality reduction.',
    'multivariable-calculus': 'Fundamentals of multivariable calculus, covering partial derivatives, integration and the geometry of surfaces.',
}
TAG = re.compile(r'<meta\b[^>]*>', re.I)
ANCHOR = re.compile(r'<a\b[^>]*>', re.I)
HREF = re.compile(r'\bhref\s*=\s*(["\'])(.*?)\1', re.I | re.S)
JSONLD = re.compile(r'<script\b[^>]*type=["\']application/ld\+json["\'][^>]*>\s*(.*?)\s*</script>', re.I | re.S)
FOOTER = re.compile(r'(?:\s*<p class="lab-closing">.*?</p>\s*)?<footer\b[^>]*>.*?</footer>', re.I | re.S)
SITE_FOOTER_STYLE = re.compile(r'<link\b[^>]*href=["\'](?:https://mathailab\.pk/|/)?footer\.css(?:\?[^"\']*)?["\'][^>]*>\n?', re.I)
attr = lambda k: re.compile(r'(?<![\w-])'+k+r'\s*=\s*(["\'])(.*?)\1', re.I | re.S)

def page_paths(root=ROOT):
    return sorted(p for p in root.rglob('*.html') if '.git' not in p.parts
                  and re.search(r'<html(?:\s|>)', p.read_text(), re.I))

def canonical(path):
    slug = path.relative_to(ROOT).as_posix()
    if slug == 'learning.html':
        return BASE+'courses.html'
    return BASE + (slug[:-len('index.html')] if slug.endswith('index.html') else slug)

def meta(html, key, attribute='name'):
    for tag in TAG.findall(html):
        n,c=attr(attribute).search(tag),attr('content').search(tag)
        if n and n[2].lower()==key and c:
            return unescape(c[2])
    return ''

def labels(html, base):
    html = re.sub(r'Digital Artifacts', 'Interactive Tools', html, flags=re.I)
    def home(m):
        tag=m[0]
        hit=HREF.search(tag)
        if not hit:
            return tag
        url=urlsplit(urljoin(base,unescape(hit[2])))
        if url.hostname=='mathailab.pk' and url.path in ('/','/index.html') and not (url.query or url.fragment):
            return tag[:hit.start(2)] + BASE + tag[hit.end(2):]
        return tag
    return ANCHOR.sub(home,html)

def seed_feeds(html):
    catalog=json.loads((ROOT/'lab-publications.json').read_text())
    snapshot=json.loads((ROOT/'video-snapshot.json').read_text())
    types={'artifacts':'Artifact','blogs':'Blog','projects':'Project'}
    videos=[{**v,'type':'Video','url':'https://www.youtube.com/watch?v='+v['id'],
             'thumbnail':'https://i.ytimg.com/vi/'+v['id']+'/hqdefault.jpg'} for v in snapshot]
    all_entries=[{**row,'type':type_} for group,type_ in types.items() for row in catalog[group]]
    now=datetime.now(timezone.utc)
    def time(entry):
        value=datetime.fromisoformat(entry['date'].replace('Z','+00:00'))
        return value if value.tzinfo else value.replace(tzinfo=timezone.utc)
    def feed(m):
        mode=m[2]
        entries=videos if mode=='videos' else all_entries+videos
        entries=sorted((e for e in entries if time(e)<=now),
                       key=lambda e:(mode=='news' and bool(e.get('featured')), time(e)),reverse=True)[:3]
        cards=[]
        for e in entries:
            if e.get('thumbnail'):
                visual=f'<img src="{escape(e["thumbnail"],quote=True)}" alt="" loading="lazy">'
            else:
                icon={'Project':'▥','Blog':'ŷ = wx + b'}.get(e['type'],'∑')
                visual=f'<div class="feed-art" aria-hidden="true">{icon}</div>'
            cards.append(f'<a class="feed-card" href="{escape(e["url"],quote=True)}">{visual}<small>{e["type"]} · {e["date"][:10]}</small><strong>{escape(e["title"])}</strong></a>')
        if not cards:
            cards=[f'<a class="feed-card" href="{YOUTUBE}"><strong>Browse the YouTube channel</strong></a>'] if mode=='videos' else ['<a class="feed-card" href="blogs.html"><strong>Browse the latest lab articles</strong></a>']
        return m[1]+''.join(cards)+m[4]
    return re.sub(r'(<section\b[^>]*\bdata-feed="(news|videos)"[^>]*>[\s\S]*?<div\b[^>]*class="feed-rail"[^>]*>)([\s\S]*?)(</div>\s*</section>)',feed,html)

def schema_for(path, title):
    slug=path.relative_to(ROOT).as_posix()
    if slug=='index.html':
        return [
            {'@type':'WebSite','@id':BASE+'#website','name':'Math & AI Lab','alternateName':['Mathematics & Artificial Intelligence Lab','mathailab.pk'],'url':BASE,'publisher':{'@id':ORG}},
            {'@type':'Organization','@id':ORG,'name':'Math & AI Lab','url':BASE,'founder':{'@type':'Person','@id':PERSON,'name':'Dr. Hira Benish','jobTitle':'Founder & Director','url':'https://drhirabenish.github.io/','sameAs':['https://www.linkedin.com/in/dr-hira-benish/','https://github.com/DrHiraBenish']},'sameAs':[GITHUB,LINKEDIN,YOUTUBE]},
            {'@type':'WebPage','@id':BASE+'#webpage','url':BASE,'name':'Math & AI Lab','isPartOf':{'@id':BASE+'#website'},'about':{'@id':ORG}},
        ]
    if slug=='about.html':
        return [{'@type':'Person','@id':PERSON,'name':'Dr. Hira Benish','url':'https://drhirabenish.github.io/',
                 'jobTitle':'Founder & Director, Math & AI Lab','knowsAbout':['Graph theory','Mathematics','Artificial intelligence'],
                 'sameAs':['https://www.linkedin.com/in/dr-hira-benish/','https://github.com/DrHiraBenish']}]
    if slug=='research.html':
        return [{'@type':'ScholarlyArticle','@id':'https://doi.org/10.55016/ojs/cdm.v19i3.62807',
                 'headline':'The Fractional Local Metric Dimension of Graphs',
                 'url':'https://doi.org/10.55016/ojs/cdm.v19i3.62807',
                 'author':[{'@type':'Person','name':'Imran Javaid'},{'@type':'Person','name':'Hira Benish','@id':PERSON},{'@type':'Person','name':'Muhammad Murtaza'}],
                 'isPartOf':{'@type':'PublicationIssue','issueNumber':'3',
                             'isPartOf':{'@type':'PublicationVolume','volumeNumber':'19',
                                         'isPartOf':{'@type':'Periodical','name':'Contributions to Discrete Mathematics'}}},
                 'pageStart':'163','pageEnd':'177'}]
    if len(path.relative_to(ROOT).parts)==3 and path.name=='index.html' and path.parent.name in COURSES:
        name=title.split(' | ')[0]
        return [{'@type':'Course','@id':canonical(path)+'#course','url':canonical(path),'name':name,
                 'description':COURSES[path.parent.name],
                 'provider':{'@type':'Organization','@id':ORG,'name':'Math & AI Lab','url':BASE}}]
    return []

def shared_footer(html, footer):
    old=FOOTER.findall(html)
    # Keep existing teaching document credits as part of the document, separate from the shared site footer.
    for existing in old:
        m=re.search(r'<footer class="(course-foot|page-footer)">(.*?)</footer>',existing,re.S)
        if m:
            html=html.replace(existing,f'<div class="{m[1]}">{m[2]}</div>',1)
        elif 'class="course-footer"' in existing:
            html=html.replace(existing,'<p class="course-note">Independent Faculty Course Resource</p>',1)
        else:
            html=html.replace(existing,'\n',1)
    return re.sub(r'\s*</body\s*>',lambda m:'\n'+footer+'\n</body>',html,count=1,flags=re.I)

def transform(path, html, footer):
    url=canonical(path)
    html=labels(html,url)
    html=shared_footer(html,footer)
    html=SITE_FOOTER_STYLE.sub('',html)
    if 'data-feed="news"' in html or 'data-feed="videos"' in html:
        html=re.sub(r'lab-feed\.js\?v=(?:latest2|static-1|static-2)', 'lab-feed.js?v=static-2', html)
    else:
        html=html.replace('lab-feed.js?v=latest2','lab-feed.js?v=static-1')
    html=seed_feeds(html)
    if path.name in ('courses.html','learning.html'):
        html=re.sub(r'<title>.*?</title>','<title>Courses &amp; Learning | Math &amp; AI Lab</title>',html,count=1,flags=re.I|re.S)
    if path.name=='artifacts.html':
        html=re.sub(r'<title>.*?</title>','<title>Interactive Tools | Math &amp; AI Lab</title>',html,count=1,flags=re.I|re.S)
    title_match=re.search(r'<title>(.*?)</title>',html,re.I|re.S)
    title=' '.join(unescape(title_match[1]).split()) if title_match else 'Math & AI Lab'
    # Preserve user-facing title and description metadata already present, when available.
    desc=meta(html,'description')
    og_title=meta(html,'og:title','property') or title
    if path.name in ('courses.html','learning.html','artifacts.html','index.html'):
        og_title=title
    og_desc=meta(html,'og:description','property') or desc
    image=meta(html,'og:image','property') or PREVIEW
    image_alt=meta(html,'og:image:alt','property') or (
        'It Sounds Like Your Sister. Is It Really Her?' if path.name=='ai-voice-scam-test.html' else 'Math & AI Lab: Mathematical Foundations. Intelligent Future.')
    def drop_share(m):
        if any((n:=attr(key).search(m[0])) and n[2].lower().startswith(prefix)
               for key,prefix in [('property','og:'),('name','twitter:')]):
            return ''
        return m[0]
    html=TAG.sub(drop_share,html)
    html=re.sub(r'<link\b[^>]*rel=["\']canonical["\'][^>]*>\n?','',html,flags=re.I)
    graphs=schema_for(path,title)
    if graphs:
        def drop_graph(m):
            try:
                kind=json.loads(m[1]).get('@type')
            except (ValueError,AttributeError):
                return m[0]
            return '' if kind in {v['@type'] for v in graphs} else m[0]
        html=JSONLD.sub(drop_graph,html)
    share={'og:type':'article' if path.name in ('ai-voice-scam-test.html','what-does-gpt-learn.html') else 'website',
           'og:site_name':'Math & AI Lab','og:url':url,'og:title':og_title,
           'og:description':og_desc,'og:image':image,'og:image:width':'1200','og:image:height':'630',
           'og:image:alt':image_alt}
    head=[f'<link rel="canonical" href="{escape(url,quote=True)}">']
    head += [f'<meta property="{key}" content="{escape(value,quote=True)}">' for key,value in share.items() if value]
    for key,value in {'card':'summary_large_image','title':og_title,'description':og_desc,'image':image,'image:alt':image_alt}.items():
        if value:
            head.append(f'<meta name="twitter:{key}" content="{escape(value,quote=True)}">')
    for graph in graphs:
        head.append('<script type="application/ld+json">'+json.dumps({'@context':'https://schema.org',**graph},ensure_ascii=False)+'</script>')
    head.append('<link rel="stylesheet" href="https://mathailab.pk/footer.css?v=shared-1">')
    return re.sub(r'\s*</head>',lambda m:'\n'+'\n'.join(head)+'\n</head>',html,count=1,flags=re.I)

def add_tutor(path,html):
    if path==ROOT/'tutor.html' or 'src="/tutor-launch.js"' in html:
        return html
    return re.sub(r'</body>', '<script defer src="/tutor-launch.js"></script>\n</body>', html, count=1, flags=re.I)

def sync():
    footer=(ROOT/'footer.html').read_text().strip()
    paths=page_paths()
    for path in paths:
        path.write_text(add_tutor(path,transform(path,path.read_text(),footer)))
    urls=dict.fromkeys(canonical(path) for path in paths)
    previous=(ROOT/'sitemap.xml').read_text() if (ROOT/'sitemap.xml').exists() else ''
    order=re.findall(r'<loc>(.*?)</loc>',previous)
    ordered=list(dict.fromkeys([u for u in order if u in urls]+list(urls)))
    (ROOT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
        ''.join(f'  <url><loc>{xml_escape(u)}</loc></url>\n' for u in ordered)+'</urlset>\n')
    robots=ROOT/'robots.txt'
    body=robots.read_text() if robots.exists() else 'User-agent: *\nAllow: /\n\n'
    if re.search(r'^Sitemap:',body,re.I|re.M):
        body=re.sub(r'^Sitemap:[^\n]*','Sitemap: '+BASE+'sitemap.xml',body,count=1,flags=re.I|re.M)
    else:
        body=body.rstrip()+'\n\nSitemap: '+BASE+'sitemap.xml\n'
    robots.write_text(body)
    return len(paths),len(ordered)

if __name__=='__main__':
    print('Synchronized public HTML documents and canonical sitemap URLs:', *sync())
