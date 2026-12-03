"""Check the built files, or pass --live to check the deployed site."""
import argparse
import json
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
    return (Path(__file__).parent / (path or "index.html")).read_text()

def require(condition, message):
    if not condition:
        raise SystemExit(message)

home = read("")
for marker in ['href="about.html#founder"', 'aria-controls="primary-nav"', 'src="menu.js"', 'href="menu.css"', 'rel="canonical" href="' + base + '"']:
    require(marker in home, "Missing homepage element: " + marker)
require("setMenu" in read("menu.js"), "Menu script missing")
require(".menu-toggle" in read("menu.css"), "Menu styling missing")
require('id="founder"' in read("about.html"), "Founder section missing")
catalog = json.loads(read("lab-publications.json"))
require(any(a.get("featured") and a["url"] == "thinkxp.html" for a in catalog["artifacts"]), "ThinkXP feature missing")
require("about.html#founder" in read("thinkxp.html"), "ThinkXP credit missing")
locations = ElementTree.fromstring(read("sitemap.xml")).findall(".//{*}loc")
require(any(item.text == base for item in locations), "Homepage missing from sitemap")
print(f"Release checks passed for {'live site' if live else 'built files'} ({len(locations)} sitemap URLs).")
