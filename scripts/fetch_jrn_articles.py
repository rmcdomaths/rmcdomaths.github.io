#!/usr/bin/env python3
"""Fetch Robert's articles from his JRN author page into _data/jrn_articles.json.

Run by .github/workflows/jrn-articles.yml on a schedule; can also be run locally:
    python3 scripts/fetch_jrn_articles.py
Uses only the Python standard library.
"""
import html
import json
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime
from pathlib import Path

AUTHOR_URL = "https://jrn.news/rowing-expert/robert-a-mcdonald/"
FEED_URL = AUTHOR_URL + "feed/"
OUT = Path(__file__).resolve().parent.parent / "_data" / "jrn_articles.json"
USER_AGENT = "rmcdomaths-site-sync/1.0 (+https://rmcdomaths.github.io)"
EXCERPT_WORDS = 45
MAX_PAGES = 30


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", errors="replace")


def clean(text):
    text = re.sub(r"<[^>]+>", " ", text)
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def attr(tag, name):
    m = re.search(r'\b%s="([^"]*)"' % re.escape(name), tag)
    return html.unescape(m.group(1)) if m else None


def truncate(text, words=EXCERPT_WORDS):
    parts = text.split()
    text = " ".join(parts[:words])
    if len(parts) <= words and text.endswith((".", "!", "?", "…")):
        return text
    return text.rstrip(",;:–- ") + "…"


def parse_listing(page_html):
    articles = []
    for block in re.findall(r"<article\b.*?</article>", page_html, flags=re.S):
        title_m = re.search(
            r'class="elementor-post__title">\s*<a href="([^"]+)"[^>]*>(.*?)</a>', block, flags=re.S
        )
        if not title_m:
            continue
        img_tag = re.search(r"<img\b[^>]*>", block)
        image = None
        if img_tag:
            image = attr(img_tag.group(0), "data-large-file") or attr(img_tag.group(0), "src")
        date_m = re.search(r'class="elementor-post-date">(.*?)</span>', block, flags=re.S)
        date = None
        if date_m:
            try:
                date = datetime.strptime(clean(date_m.group(1)), "%B %d, %Y").date().isoformat()
            except ValueError:
                pass
        excerpt_m = re.search(r'class="elementor-post__excerpt">(.*?)</div>', block, flags=re.S)
        articles.append(
            {
                "title": clean(title_m.group(2)),
                "url": html.unescape(title_m.group(1)),
                "date": date,
                "image": image,
                "excerpt": clean(excerpt_m.group(1)) if excerpt_m else "",
            }
        )
    return articles


def feed_excerpts():
    """The RSS feed has longer excerpts (but no images) for the most recent posts."""
    try:
        xml = fetch(FEED_URL)
    except (urllib.error.URLError, TimeoutError) as e:
        print(f"warning: could not read feed: {e}", file=sys.stderr)
        return {}
    out = {}
    for item in re.findall(r"<item>(.*?)</item>", xml, flags=re.S):
        link = re.search(r"<link>(.*?)</link>", item, flags=re.S)
        desc = re.search(r"<description><!\[CDATA\[(.*?)\]\]></description>", item, flags=re.S)
        if link and desc:
            text = re.sub(r"<p><a [^>]*>Source</a></p>", "", desc.group(1))
            out[link.group(1).strip()] = clean(text)
    return out


def main():
    articles, seen = [], set()
    for n in range(1, MAX_PAGES + 1):
        url = AUTHOR_URL if n == 1 else f"{AUTHOR_URL}page/{n}/"
        try:
            page = fetch(url)
        except urllib.error.HTTPError as e:
            if e.code == 404 and n > 1:
                break
            raise
        found = [a for a in parse_listing(page) if a["url"] not in seen]
        if not found:
            break
        for a in found:
            seen.add(a["url"])
        articles.extend(found)
        if f"{AUTHOR_URL}page/{n + 1}/" not in page:
            break

    if not articles:
        # Never wipe the existing data because JRN changed its layout or was down.
        sys.exit("error: no articles found on JRN author page; leaving data unchanged")

    longer = feed_excerpts()
    for a in articles:
        if len(longer.get(a["url"], "")) > len(a["excerpt"]):
            a["excerpt"] = longer[a["url"]]
        a["excerpt"] = truncate(a["excerpt"])

    articles.sort(key=lambda a: a["date"] or "", reverse=True)
    OUT.write_text(json.dumps(articles, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"wrote {len(articles)} articles to {OUT}")


if __name__ == "__main__":
    main()
