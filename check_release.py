"""Check the built files, or pass --live to check the deployed site."""
import argparse
import json
import re
from pathlib import Path
from urllib.request import urlopen
from xml.etree import ElementTree

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--live", action="store_true")
live = parser.parse_args().live
base = "https://mathailab.pk/"

def read(path):
    if live:
        with urlopen(base + path, timeout=20) as response:
            return response.read().decode()
    return (Path(__file__).parent / (path + "index.html" if path.endswith("/") or not path else path)).read_text()

def require(condition, message):
    if not condition:
        raise SystemExit(message)

home = re.sub(r'(menu\.(?:js|css))\?[^"]+', r'\1', read(""))
nav = home.split('id="primary-nav"', 1)[1].split('</nav>', 1)[0]
require(re.findall(r'<a [^>]*>([^<]+)</a>', nav) == ['Home', 'About', 'Learning', 'Interactive Labs', 'Video Library', 'Research', 'Blogs', 'Collaborations', 'Contact'], "Main menu changed")
for marker in ['href="about.html#founder"', 'aria-controls="primary-nav"', 'src="menu.js"', 'href="menu.css"', 'rel="canonical" href="' + base + '"']:
    require(marker in home, "Missing homepage element: " + marker)
require("setMenu" in read("menu.js"), "Menu script missing")
require(".menu-toggle" in read("menu.css"), "Menu styling missing")
require('id="founder"' in read("about.html"), "Founder section missing")
catalog = json.loads(read("lab-publications.json"))
require(any(a.get("featured") and a["url"] == "thinkxp.html" for a in catalog["artifacts"]), "ThinkXP feature missing")
require("about.html#founder" in read("thinkxp.html"), "ThinkXP credit missing")
archive = read("blogs.html")
urls = {item['url'] for item in catalog['blogs']}
require({'blogs/which-way-should-the-robot-turn.html', 'blogs/gnn-robust-expressivity.html', 'blogs/conformal-forecast-coverage.html', 'ai-voice-scam-test.html', 'what-does-gpt-learn.html'} <= urls, "Missing blog record")
for url in urls:
    require(f'href="{url}"' in archive and '<h1' in read(url), "Missing article or archive link " + url)
locations = ElementTree.fromstring(read("sitemap.xml")).findall(".//{*}loc")
require(any(item.text == base for item in locations), "Homepage missing from sitemap")
for path, hero in [('artifacts.html','class="gallery-hero"'), ('math-mini-labs.html','class="mast"')]:
    page = read(path)
    navs = re.findall(r'<nav class="lab-library-tabs lab-start-links"[^>]*>(.*?)</nav>', page, re.S)
    require(len(navs) == 1 and page.index(hero) < page.index('class="lab-library-tabs lab-start-links"'), "Lab navigation must follow banner: " + path)
    require(navs[0].count('<a ') == 5 and navs[0].count('aria-current="page"') == 1, "Lab navigation links or active tab missing: " + path)
require('href="twin-lab.html"' in read("artifacts.html") and 'href="twin-lab.html"' in read("research.html"), "Twin Lab discovery links missing")
require('name="description"' in read("courses/discrete-mathematics-for-ai/lectures/counting-studio/") and '<h1>Counting, permutations' in read("courses/discrete-mathematics-for-ai/lectures/counting-studio/"), "Counting Studio fallback content missing")
for slug in ('twin-lab.html', 'editorial-policy.html'):
    require(any(item.text == base + slug for item in locations), "Sitemap missing " + slug)
    require('rel="canonical" href="' + base + slug + '"' in read(slug), "Canonical missing for " + slug)
print(f"Release checks passed for {'live site' if live else 'built files'} ({len(locations)} sitemap URLs).")
