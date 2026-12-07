"""Search metadata for the lab's public landing pages."""
from html import escape
import json
import re

BASE = "https://mathailab.pk/"
PAGES = {
    "index": ("Math & AI Lab | Graph Theory, AI Research and Interactive Mathematics", "Explore graph theory, AI research, interactive mathematics tools and courses from Math & AI Lab, an independent initiative founded by Dr. Hira Benish."),
    "about": ("About Math & AI Lab and Dr. Hira Benish", "Meet the founder and director of Math & AI Lab and learn how the independent initiative connects mathematics, research and computational experiments."),
    "research": ("Graph Theory and AI Research | Math & AI Lab", "Explore the lab’s research interests in graph theory, network analysis and the mathematical foundations of artificial intelligence."),
    "artifacts": ("Interactive Mathematics Tools and Digital Artifacts | Math & AI Lab", "Explore mathematical tools from the lab and investigate how graph distances help locate a fault on a transit network."),
    "math-mini-labs": ("Interactive Sets, Functions and Derivatives | Math & AI Lab", "Try three interactive mathematics experiments: combine dinner filters with sets, compare ride fares with functions, and use derivatives to improve an AI prediction."),
    "thinkxp": ("ThinkXP Learning and Assessment Prototype | Math & AI Lab", "Discover ThinkXP, the learning and assessment prototype in development at Math & AI Lab."),
    "courses": ("Mathematics Courses for AI and Data Science | Math & AI Lab", "Browse courses in discrete mathematics, linear algebra and multivariable calculus, including learning materials for AI and data science students."),
    "learning": ("Mathematics Learning Resources | Math & AI Lab", "Explore mathematics learning resources and find courses from Math & AI Lab."),
    "blogs": ("Mathematics and AI Articles | Math & AI Lab", "Read explanations of mathematical ideas behind artificial intelligence, including what language models learn from data."),
    "what-does-gpt-learn": ("What Does GPT Actually Learn? | Math & AI Lab", "Adjust a weight in a five-point prediction experiment and explore how learning model parameters relates to training a language model."),
    "collaborations": ("Research Collaborations | Math & AI Lab", "Explore opportunities to collaborate with Math & AI Lab on mathematical research, computational tools and teaching projects."),
    "contact": ("Contact Math & AI Lab", "Get in touch with Math & AI Lab about a research question, educational project or collaboration."),
    "youtube": ("Mathematics and AI Videos | Math & AI Lab", "Explore mathematics and AI videos from Dr. Hira Benish and find the lab’s latest video lessons.")
}

def add_metadata(file, html):
    key = file.removesuffix(".html")
    title, description = map(escape, PAGES[key])
    url = BASE + ("" if key == "index" else file)
    tags = (f'<title>{title}</title><meta name="description" content="{description}">'
            f'<link rel="canonical" href="{url}"><meta property="og:url" content="{url}">'
            f'<meta property="og:title" content="{title}"><meta property="og:description" content="{description}">')
    if key == "index":
        tags += '<meta property="og:site_name" content="Math &amp; AI Lab"><script type="application/ld+json">{"@context": "https://schema.org", "@type": "WebSite", "name": "Math & AI Lab", "alternateName": ["Mathematics & Artificial Intelligence Lab", "mathailab.pk"], "url": "https://mathailab.pk/"}</script>'
        organization = {"@context":"https://schema.org","@type":"Organization","name":"Math & AI Lab","url":BASE,
                        "founder":{"@type":"Person","@id":BASE+"about.html#founder","name":"Dr. Hira Benish","jobTitle":"Founder & Director","url":BASE+"about.html#founder","sameAs":["https://drhirabenish.github.io/"]},"sameAs":["https://github.com/math-ai-lab"]}
        tags += '<script type="application/ld+json">' + json.dumps(organization) + '</script>'
    return re.sub(r'<title>.*?</title><meta name="description" content="[^"]*">', lambda _: tags, html, count=1)
