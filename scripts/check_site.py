"""Read-only checks of sitemap pages and course mini-lab destinations."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import xml.etree.ElementTree as ET
import sys

ROOT = Path(__file__).resolve().parents[1]
DOMAIN = "mathailab.pk"

class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.links = []
        self.canonical = []
        self.feed(text)
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag == "link" and "canonical" in attrs.get("rel", "").split():
            self.canonical.append(attrs.get("href", ""))

def local_page(path):
    path = unquote(path).lstrip("/")
    dest = ROOT / path
    if not path or dest.is_dir() or path.endswith("/"):
        dest = dest / "index.html"
    return dest

errors, warnings = [], []
urls = [e.text.strip() for e in ET.parse(ROOT / "sitemap.xml").getroot().iter()
        if e.tag.rsplit("}", 1)[-1] == "loc" and e.text]
if len(urls) != len(set(urls)):
    errors.append("Duplicate sitemap URLs")
cache = {}
def parse(dest):
    if dest not in cache:
        cache[dest] = Page(dest.read_text(encoding="utf-8"))
    return cache[dest]

for url in urls:
    u = urlsplit(url)
    if u.scheme != "https" or u.netloc != DOMAIN:
        errors.append(f"Unexpected sitemap domain: {url}")
        continue
    dest = local_page(u.path)
    if not dest.is_file():
        errors.append(f"Missing sitemap page: {url}")
    elif dest.suffix == ".html":
        canonical = parse(dest).canonical
        if canonical != [url]:
            warnings.append(f"Review canonical: {url} -> {canonical}")

lab = parse(ROOT / "math-mini-labs.html")
links = sorted(set(h for h in lab.links if urlsplit(h).path.lstrip("/").startswith("courses/")
                   and urlsplit(h).fragment))
for href in links:
    u = urlsplit(href)
    dest = local_page(u.path)
    if not dest.is_file():
        errors.append(f"Missing course link: {href}")
    elif unquote(u.fragment) not in parse(dest).ids:
        errors.append(f"Missing course section: {href}")

print(f"Checked {len(urls)} sitemap URLs and {len(links)} course lab links.")
for issue in warnings:
    print("WARNING:", issue)
for issue in errors:
    print("ERROR:", issue)
print(f"{len(errors)} errors; {len(warnings)} canonical warnings.")
sys.exit(bool(errors))
