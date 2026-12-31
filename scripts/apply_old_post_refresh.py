#!/usr/bin/env python3
"""Deterministic builder: applies all 97 refreshed JSON articles to HTML, js/articles.js, sitemap.xml, and robots.txt."""

from __future__ import annotations

import datetime
import html as html_mod
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path("/Users/wasee/Desktop/Wasee/Think-tech-Main")
ARTICLES_DIR = ROOT / "articles"
REFRESHED_DIR = ROOT / "scripts/refreshed_old_posts"
IMAGES_JSON = ROOT / "deliverables/old_posts_bing_images.json"
JS_ARTICLES_FILE = ROOT / "js/articles.js"
SITEMAP_FILE = ROOT / "sitemap.xml"
ROBOTS_FILE = ROOT / "robots.txt"

DOMAIN = "https://www.thinktechdaily.com"

CAT_NAV = [
    ("artificial-intelligence", "Artificial Intelligence"),
    ("software", "Software"),
    ("gadgets", "Gadgets"),
    ("cybersecurity", "Cybersecurity"),
    ("tech-news", "Tech News"),
]

# Dynamic system date
TODAY = datetime.date.today()
TODAY_ISO = TODAY.isoformat()
TODAY_DISP = TODAY.strftime("%b %-d, %Y")


def fmt_date(iso: str) -> str:
    d = datetime.date.fromisoformat(iso)
    return d.strftime("%b %-d, %Y")


def strip_tags(s: str) -> str:
    return html_mod.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s)).strip())


def extract_toc(content_html: str) -> list[dict]:
    items = []
    for m in re.finditer(r'<(h[23])\s+[^>]*id="([^"]+)"[^>]*>(.*?)</\1>', content_html, re.S):
        tag, hid, inner = m.group(1), m.group(2), m.group(3)
        items.append({"id": hid, "title": strip_tags(inner), "level": 2 if tag == "h2" else 3})
    return items


def build_toc_html(toc: list[dict]) -> str:
    lines = []
    for it in toc:
        lvl = it["level"]
        eid = html_mod.escape(it["id"])
        et = html_mod.escape(it["title"])
        lines.append(f'<li class="toc-item toc-item--h{lvl}"><a href="#{eid}" data-toc-link="{eid}">{et}</a></li>')
    return "\n".join(lines)


def build_related_card(r: dict) -> str:
    slug = r["slug"]
    cat_id = r["category"]
    cat_label = html_mod.escape(r["categoryLabel"])
    title = html_mod.escape(r["title"])
    excerpt = html_mod.escape(r["excerpt"][:200] + ("..." if len(r["excerpt"]) > 200 else ""))
    img = html_mod.escape(r["image"])
    alt = html_mod.escape(r["imageAlt"])
    w = r.get("imageWidth", 1200)
    h = r.get("imageHeight", 675)
    pub_disp = html_mod.escape(r["displayDate"])
    rt = html_mod.escape(r["readingTime"])
    author = html_mod.escape(r["author"]["name"])
    initials = "".join(p[0].upper() for p in r["author"]["name"].split()[:2]) or "TT"
    return (
        f'<article class="article-card" data-category="{html_mod.escape(cat_id)}">'
        f'<a class="article-card__media" href="{slug}.html" aria-label="Read {title}">'
        f'<img src="{img}" alt="{alt}" width="{w}" height="{h}" loading="lazy" referrerpolicy="no-referrer">'
        f'</a><div class="article-card__body"><div class="article-card__top">'
        f'<a class="badge" href="../category.html?cat={html_mod.escape(cat_id)}">{cat_label}</a>'
        f'<span class="reading-time"><i data-lucide="clock" aria-hidden="true"></i>{rt}</span>'
        f'</div><h3 class="article-card__title"><a href="{slug}.html">{title}</a></h3>'
        f'<p class="article-card__excerpt">{excerpt}</p>'
        f'<div class="article-card__footer"><div class="author-inline">'
        f'<span class="author-avatar author-avatar--sm" aria-hidden="true">{initials}</span>'
        f'<div class="author-meta"><span class="author-name">{author}</span>'
        f'<span class="publish-date">Updated {html_mod.escape(TODAY_DISP)}</span></div></div>'
        f'<a class="section-link" href="{slug}.html">Read <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>'
        f'</div></div></article>'
    )


def render_html(r: dict, prev_r: dict, next_r: dict, related: list[dict]) -> str:
    slug = r["slug"]
    canonical = f"{DOMAIN}/articles/{slug}.html"
    cat_id = r["category"]
    cat_label = r["categoryLabel"]
    title = r["title"]
    seo_title = r.get("seoTitle") or title
    if "Think Tech Daily" not in seo_title:
        full_title_tag = f"{seo_title} | Think Tech Daily"
    else:
        full_title_tag = seo_title

    e_title = html_mod.escape(title)
    e_full_title = html_mod.escape(full_title_tag)
    e_desc = html_mod.escape(r["description"])
    e_kw = html_mod.escape(", ".join(r.get("keywords") or r.get("tags") or [r.get("keyword", "")]))
    e_cat = html_mod.escape(cat_label)
    e_sub = html_mod.escape(r["subtitle"])
    e_img = html_mod.escape(r["image"])
    e_alt = html_mod.escape(r["imageAlt"])
    e_ititle = html_mod.escape(r.get("imageTitle", title))
    e_cap = html_mod.escape(r.get("imageCaption", r["imageAlt"]))
    iw = r.get("imageWidth", 1200)
    ih = r.get("imageHeight", 675)

    pub_iso = r["date"]
    pub_disp = r["displayDate"]
    upd_iso = TODAY_ISO
    upd_disp = TODAY_DISP
    author_name = r["author"]["name"]
    author_role = r["author"]["role"]
    author_bio = r["author"]["bio"]
    initials = "".join(p[0].upper() for p in author_name.split()[:2]) or "TT"

    tech_schema = json.dumps({
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": title,
        "description": r["description"],
        "keywords": ", ".join(r.get("keywords") or r.get("tags") or [r.get("keyword", "")]),
        "image": [r["image"]],
        "datePublished": pub_iso,
        "dateModified": upd_iso,
        "wordCount": r["wordCount"],
        "articleSection": cat_label,
        "author": {"@type": "Organization", "name": author_name},
        "publisher": {"@type": "Organization", "name": "Think Tech Daily", "url": f"{DOMAIN}/"},
        "mainEntityOfPage": {"@type": "WebPage", "@id": canonical},
    }, indent=2)

    bc_schema = json.dumps({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{DOMAIN}/"},
            {"@type": "ListItem", "position": 2, "name": cat_label, "item": f"{DOMAIN}/category.html?cat={cat_id}"},
            {"@type": "ListItem", "position": 3, "name": title, "item": canonical},
        ],
    }, indent=2)

    faq_schema_block = ""
    if r.get("faqs"):
        faq_obj = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": fq["question"],
                    "acceptedAnswer": {"@type": "Answer", "text": fq["answer"]},
                }
                for fq in r["faqs"]
            ],
        }
        faq_schema_block = f'\n  <script type="application/ld+json">\n{json.dumps(faq_obj, indent=2)}\n  </script>'

    nav_links = "\n".join(
        f'        <a class="nav-link{" is-active" if cid == cat_id else ""}" href="../category.html?cat={cid}">{html_mod.escape(clbl)}</a>'
        for cid, clbl in CAT_NAV
    )
    mob_links = "\n".join(
        f'        <a class="mobile-nav__link{" is-active" if cid == cat_id else ""}" href="../category.html?cat={cid}">{html_mod.escape(clbl)}</a>'
        for cid, clbl in CAT_NAV
    )
    tags_html = "".join(f'<span class="badge badge--navy">{html_mod.escape(t)}</span>' for t in r.get("tags", []))
    toc_html = build_toc_html(r["toc"])
    rel_html = "\n".join(build_related_card(x) for x in related)

    from urllib.parse import quote
    tw_url = f"https://twitter.com/intent/tweet?text={quote(title)}&amp;url={quote(canonical)}"
    li_url = f"https://www.linkedin.com/sharing/share-offsite/?url={quote(canonical)}"

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="google-site-verification" content="IsaPakhNut5acW6xMLNEn-YHvqFS-6qQelJmlymGHYg">
  <meta name="google-site-verification" content="ukzqepPT0wPZGpOiPPT0ae-88-LkQ5ZZETP9f5dobSE">
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MLC58JGV"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){{dataLayer.push(arguments);}}
    gtag('js', new Date());
  </script>
  <title>{e_full_title}</title>
  <meta name="description" content="{e_desc}">
  <meta name="keywords" content="{e_kw}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="{canonical}">
  <link rel="icon" type="image/svg+xml" href="../assets/icons/favicon.svg">

  <!-- Open Graph & Twitter -->
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Think Tech Daily">
  <meta property="og:title" content="{e_title}">
  <meta property="og:description" content="{e_desc}">
  <meta property="og:url" content="{canonical}">
  <meta property="og:image" content="{e_img}">
  <meta property="article:published_time" content="{pub_iso}">
  <meta property="article:modified_time" content="{upd_iso}">
  <meta property="article:section" content="{e_cat}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{e_title}">
  <meta name="twitter:description" content="{e_desc}">
  <meta name="twitter:image" content="{e_img}">

  <script type="application/ld+json">
{tech_schema}
  </script>
  <script type="application/ld+json">
{bc_schema}
  </script>{faq_schema_block}

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">

  <!-- Stylesheets -->
  <link rel="stylesheet" href="../css/style.css">
  <link rel="stylesheet" href="../css/responsive.css">
  <link rel="stylesheet" href="../css/article.css">

  <!-- Lucide Icons -->
  <script defer src="https://unpkg.com/lucide@latest"></script>
  <meta name="google-adsense-account" content="ca-pub-5309951566661761">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5309951566661761"
     crossorigin="anonymous"></script>
</head>
<body data-static-article="true">
  <a class="skip-link" href="#article-page-root">Skip to article</a>

  <header class="site-header" id="site-header">
    <div class="container header-inner">
      <a class="brand-logo" href="../index.html" aria-label="Think Tech Daily Home">
        <span class="brand-wordmark">
          Think<span class="brand-wordmark__accent">Tech</span>
          <span class="brand-wordmark__tag">Daily</span>
        </span>
      </a>

      <nav class="main-nav" aria-label="Primary Navigation">
        <a class="nav-link" href="../index.html">Home</a>
{nav_links}
      </nav>

      <div class="header-actions">
        <button class="search-trigger" type="button" data-search-open aria-label="Search articles">
          <i data-lucide="search" aria-hidden="true"></i>
          <span class="search-trigger__label">Search</span>
          <span class="search-trigger__kbd" aria-hidden="true">/</span>
        </button>

        <button class="mobile-menu-btn" id="mobile-menu-btn" type="button" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobile-nav">
          <i data-lucide="menu" aria-hidden="true"></i>
        </button>
      </div>
    </div>

    <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile Navigation">
      <div class="mobile-nav__list">
        <a class="mobile-nav__link" href="../index.html">Home</a>
{mob_links}
      </div>
      <div class="mobile-nav__footer">
        <a class="btn btn--secondary" style="flex: 1;" href="../about.html">About Us</a>
        <a class="btn btn--primary" style="flex: 1;" href="../contact.html">Contact</a>
      </div>
    </nav>
  </header>

  <div class="reading-progress" aria-hidden="true">
    <div class="reading-progress__bar" id="reading-progress-bar"></div>
  </div>

  <main id="article-page-root">
    <article id="article-reading-area">
      <header class="article-header">
        <div class="container">
          <div class="article-header__inner">
            <nav class="breadcrumbs" aria-label="Breadcrumb">
              <a href="../index.html">Home</a>
              <i data-lucide="chevron-right" aria-hidden="true"></i>
              <a href="../category.html?cat={html_mod.escape(cat_id)}">{e_cat}</a>
              <i data-lucide="chevron-right" aria-hidden="true"></i>
              <span aria-current="page">{e_title}</span>
            </nav>

            <a class="badge" href="../category.html?cat={html_mod.escape(cat_id)}">{e_cat}</a>
            <h1 class="article-header__headline">{e_title}</h1>
            <p class="article-header__subtitle">{e_sub}</p>

            <div class="article-byline">
              <div class="article-byline__author">
                <div class="article-byline__avatar" aria-hidden="true">{initials}</div>
                <div>
                  <div class="article-byline__name">{html_mod.escape(author_name)}</div>
                  <div class="article-byline__role">{html_mod.escape(author_role)}</div>
                </div>
              </div>

              <div class="article-byline__meta">
                <time datetime="{pub_iso}">Published {html_mod.escape(pub_disp)}</time>
                <span aria-hidden="true">•</span>
                <time datetime="{upd_iso}" class="article-updated-date">Updated {html_mod.escape(upd_disp)}</time>
                <span aria-hidden="true">•</span>
                <span class="reading-time"><i data-lucide="clock" aria-hidden="true"></i><span>{html_mod.escape(r['readingTime'])}</span></span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <figure class="article-hero-figure" id="article-hero-figure">
        <div class="article-hero-figure__frame">
          <img src="{e_img}" alt="{e_alt}" title="{e_ititle}" width="{iw}" height="{ih}" fetchpriority="high" referrerpolicy="no-referrer">
          <figcaption>{e_cap}</figcaption>
        </div>
      </figure>

      <div class="container">
        <div class="article-layout">
          <aside class="article-sidebar" aria-label="Article outline and sharing">
            <div class="article-toc-card">
              <h2 class="article-toc__title">Table of Contents</h2>
              <ul class="toc-list" id="article-toc-list">
                {toc_html}
              </ul>

              <div class="article-share-box">
                <span class="article-share-box__label">Share this guide</span>
                <div class="share-buttons">
                  <a class="share-btn" href="{tw_url}" target="_blank" rel="noopener noreferrer" aria-label="Share on X">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> X
                  </a>
                  <a class="share-btn" href="{li_url}" target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg> LinkedIn
                  </a>
                  <button class="share-btn" id="share-copy-link" type="button">
                    <i data-lucide="link" aria-hidden="true"></i> Copy Link
                  </button>
                </div>
                <span class="share-copy-status" id="share-copy-status" role="status" aria-live="polite"></span>
              </div>
            </div>
          </aside>

          <div>
            <div class="article-prose" id="article-prose">
{r['contentHtml']}
              <div class="article-tags">{tags_html}</div>
            </div>

            <section class="author-box" aria-label="About the author">
              <div class="author-box__avatar" aria-hidden="true">{initials}</div>
              <div>
                <div class="author-box__role">{html_mod.escape(author_role)}</div>
                <h2 class="author-box__name">{html_mod.escape(author_name)}</h2>
                <p class="author-box__bio">{html_mod.escape(author_bio)}</p>
              </div>
            </section>

            <nav class="prev-next-grid" aria-label="Article navigation">
              <a class="prev-next-card" href="{prev_r['slug']}.html">
                <span class="prev-next-card__label"><i data-lucide="arrow-left" aria-hidden="true"></i> Previous Article</span>
                <span class="prev-next-card__title">{html_mod.escape(prev_r['title'])}</span>
              </a>
              <a class="prev-next-card prev-next-card--next" href="{next_r['slug']}.html">
                <span class="prev-next-card__label">Next Article <i data-lucide="arrow-right" aria-hidden="true"></i></span>
                <span class="prev-next-card__title">{html_mod.escape(next_r['title'])}</span>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </article>

    <section class="section section--surface" id="related-articles-section" aria-labelledby="related-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-eyebrow">Continue Reading</span>
            <h2 class="section-title" id="related-heading">Related Articles</h2>
          </div>
          <a class="section-link" href="../category.html">
            All stories <i data-lucide="arrow-right" aria-hidden="true"></i>
          </a>
        </div>

        <div class="articles-grid">
          {rel_html}
        </div>
      </div>
    </section>

    <section class="section section--tight" id="newsletter" aria-labelledby="article-newsletter-heading">
      <div class="container">
        <div class="newsletter-box">
          <div>
            <span class="newsletter-box__eyebrow">
              <i data-lucide="mail" aria-hidden="true" style="width:14px;height:14px;"></i>
              Daily Morning Briefing
            </span>
            <h2 class="newsletter-box__title" id="article-newsletter-heading">Stay Ahead of Technology.</h2>
            <p class="newsletter-box__desc">Get the latest technology insights, AI updates, and expert guides delivered straight to your inbox.</p>
          </div>

          <form class="newsletter-form" data-newsletter-form novalidate>
            <label class="sr-only" for="article-newsletter-email">Email address</label>
            <div class="newsletter-form__row">
              <input class="newsletter-form__input" id="article-newsletter-email" type="email" name="email" placeholder="Enter your email address" autocomplete="email" required>
              <button class="btn btn--accent" type="submit">
                Subscribe <i data-lucide="send" aria-hidden="true"></i>
              </button>
            </div>
            <p class="newsletter-form__hint">Curated every weekday morning. Zero spam, unsubscribe in one click.</p>
            <div class="newsletter-form__feedback" data-newsletter-feedback role="status" aria-live="polite"></div>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand-logo" href="../index.html">
            <span class="brand-wordmark">
              Think<span class="brand-wordmark__accent">Tech</span>
              <span class="brand-wordmark__tag">Daily</span>
            </span>
          </a>
          <p class="footer-brand__desc">Independent guides on self-hosting, DevOps, AI engineering, automation, and modern SaaS architecture.</p>
        </div>
        <div>
          <h2 class="footer-col__title">Topics</h2>
          <ul class="footer-links">
            <li><a href="../category.html?cat=artificial-intelligence">Artificial Intelligence</a></li>
            <li><a href="../category.html?cat=software">Software &amp; Applications</a></li>
            <li><a href="../category.html?cat=cybersecurity">Cybersecurity</a></li>
            <li><a href="../category.html?cat=web-development">Web Development</a></li>
          </ul>
        </div>
        <div>
          <h2 class="footer-col__title">Publication</h2>
          <ul class="footer-links">
            <li><a href="../about.html">About Us</a></li>
            <li><a href="../contact.html">Contact</a></li>
            <li><a href="../about.html#privacy-policy">Privacy Policy</a></li>
            <li><a href="../about.html#terms-conditions">Terms &amp; Conditions</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; {TODAY.year} Think Tech Daily. All rights reserved.</p>
        <div class="footer-legal">
          <a href="../about.html#privacy-policy">Privacy Policy</a>
          <a href="../about.html#terms-conditions">Terms &amp; Conditions</a>
        </div>
      </div>
    </div>
  </footer>

  <div class="search-modal" id="search-modal" role="dialog" aria-modal="true" aria-labelledby="search-modal-title" aria-hidden="true">
    <div class="search-modal__dialog">
      <div class="search-modal__bar">
        <i data-lucide="search" aria-hidden="true"></i>
        <h2 class="sr-only" id="search-modal-title">Search Think Tech Daily</h2>
        <input class="search-modal__input" id="search-modal-input" type="search" placeholder="Search articles, topics, or tags..." autocomplete="off">
        <button class="search-modal__close" type="button" data-search-close>ESC</button>
      </div>
      <div class="search-modal__body">
        <div class="search-modal__status" id="search-results-status"></div>
        <div class="search-results-list" id="search-results-list"></div>
      </div>
    </div>
  </div>

  <button class="back-to-top" id="back-to-top" type="button" aria-label="Back to top">
    <i data-lucide="arrow-up" aria-hidden="true"></i>
  </button>

  <script src="../js/articles.js"></script>
  <script src="../js/search.js"></script>
  <script src="../js/main.js"></script>
</body>
</html>
"""


def main():
    img_manifest = json.loads(IMAGES_JSON.read_text(encoding="utf-8"))["articles"]
    json_files = sorted(REFRESHED_DIR.glob("*.json"))
    print(f"Found {len(json_files)} refreshed article JSON files. System date: {TODAY_ISO} ({TODAY_DISP})")
    assert len(json_files) == 97, f"Expected 97 refreshed JSON files, found {len(json_files)}"

    records: list[dict] = []
    for jf in json_files:
        data = json.loads(jf.read_text(encoding="utf-8"))
        slug = data["slug"]
        html_path = ARTICLES_DIR / f"{slug}.html"
        assert html_path.exists(), f"Missing original HTML for {slug}"

        # ALWAYS preserve original datePublished from existing HTML JSON-LD
        orig_html = html_path.read_text(encoding="utf-8", errors="ignore")
        dp_m = re.search(r'"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})"', orig_html)
        assert dp_m, f"Missing original datePublished in {slug}.html"
        orig_pub = dp_m.group(1)

        im = img_manifest.get(slug, {})
        hero = im.get("hero")
        assert hero and hero.get("image_url"), f"Missing verified hero image for {slug}"

        content_html = data["contentHtml"].strip()
        wc = len(strip_tags(content_html).split())
        rt = f"{max(3, round(wc / 220))} min read"
        toc = extract_toc(content_html)

        rec = {
            "slug": slug,
            "title": data["title"],
            "seoTitle": data.get("seoTitle", data["title"]),
            "subtitle": data["subtitle"],
            "description": data["description"],
            "excerpt": data["excerpt"],
            "keyword": data.get("keyword", ""),
            "keywords": data.get("keywords", data.get("tags", [])),
            "category": data["category"],
            "categoryLabel": data["categoryLabel"],
            "author": data["author"],
            "date": orig_pub,
            "displayDate": fmt_date(orig_pub),
            "updatedAt": TODAY_ISO,
            "displayUpdatedDate": TODAY_DISP,
            "readingTime": rt,
            "wordCount": wc,
            "image": hero["image_url"],
            "imageAlt": data.get("heroAlt") or hero["alt_text"],
            "imageTitle": data.get("heroTitle") or hero.get("image_title") or data["title"],
            "imageCaption": data.get("heroCaption") or hero.get("caption") or data["title"],
            "imageWidth": hero.get("width", 1200),
            "imageHeight": hero.get("height", 675),
            "tags": data.get("tags", []),
            "toc": toc,
            "faqs": data.get("faqs", []),
            "contentHtml": content_html,
        }
        records.append(rec)

    # Sort deterministically for prev/next navigation
    records.sort(key=lambda x: (x["date"], x["slug"]))
    by_slug = {r["slug"]: r for r in records}

    # Pick 3 same-category (fallback other) related articles for each
    for i, r in enumerate(records):
        same_cat = [x for x in records if x["slug"] != r["slug"] and x["category"] == r["category"]]
        others = [x for x in records if x["slug"] != r["slug"] and x["category"] != r["category"]]
        pool = same_cat + others
        # Deterministic rotation so not every article links the exact same 3 cards
        start = i % max(1, len(pool))
        related = [pool[(start + k) % len(pool)] for k in range(3)]
        prev_r = records[(i - 1) % len(records)]
        next_r = records[(i + 1) % len(records)]
        out_html = render_html(r, prev_r, next_r, related)
        (ARTICLES_DIR / f"{r['slug']}.html").write_text(out_html, encoding="utf-8")

    print(f"Wrote {len(records)} refreshed HTML files to {ARTICLES_DIR}")

    # Update js/articles.js safely via Node.js
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8") as tf:
        json.dump(records, tf)
        recs_tmp = tf.name

    node_script = f"""
const fs = require("fs");
const vm = require("vm");
const jsPath = {json.dumps(str(JS_ARTICLES_FILE))};
const raw = fs.readFileSync(jsPath, "utf8");
const sandbox = {{ window: {{ location: {{ pathname: "/" }} }} }};
vm.runInNewContext(raw, sandbox);
const existing = sandbox.window.THINK_TECH_DATA.articles;
const refreshed = JSON.parse(fs.readFileSync({json.dumps(recs_tmp)}, "utf8"));
const bySlug = new Map(refreshed.map(r => [r.slug, r]));

// Split existing around CSV 1000 markers so we keep original structure intact
const existingUpdated = [];
const seenSlugs = new Set();
let maxId = 0;
for (const a of existing) {{
  const m = /^art-(\\d+)$/.exec(a.id || "");
  if (m) maxId = Math.max(maxId, parseInt(m[1], 10));
  seenSlugs.add(a.slug);
  if (bySlug.has(a.slug)) {{
    const r = bySlug.get(a.slug);
    const updated = {{
      id: a.id,
      slug: r.slug,
      title: r.title,
      subtitle: r.subtitle,
      excerpt: r.excerpt,
      description: r.description,
      keyword: r.keyword,
      category: r.category,
      categoryLabel: r.categoryLabel,
      author: r.author,
      date: r.date,
      displayDate: r.displayDate,
      updatedAt: r.updatedAt,
      displayUpdatedDate: r.displayUpdatedDate,
      readingTime: r.readingTime,
      wordCount: r.wordCount,
      image: r.image,
      imageAlt: r.imageAlt,
      tags: r.tags,
      toc: r.toc,
      faqs: r.faqs,
      contentHtml: r.contentHtml,
    }};
    if (a.heroRole !== undefined) updated.heroRole = a.heroRole;
    if (a.trendingRank !== undefined) updated.trendingRank = a.trendingRank;
    if (a.popularRank !== undefined) updated.popularRank = a.popularRank;
    existingUpdated.push(updated);
  }} else {{
    existingUpdated.push(a);
  }}
}}

// Insert orphaned articles right before art-csv-0001
const csvStartIdx = existingUpdated.findIndex(a => String(a.id || "").startsWith("art-csv-"));
const orphans = [];
for (const r of refreshed) {{
  if (!seenSlugs.has(r.slug)) {{
    maxId += 1;
    orphans.push({{
      id: "art-" + maxId,
      slug: r.slug,
      title: r.title,
      subtitle: r.subtitle,
      excerpt: r.excerpt,
      description: r.description,
      keyword: r.keyword,
      category: r.category,
      categoryLabel: r.categoryLabel,
      author: r.author,
      date: r.date,
      displayDate: r.displayDate,
      updatedAt: r.updatedAt,
      displayUpdatedDate: r.displayUpdatedDate,
      readingTime: r.readingTime,
      wordCount: r.wordCount,
      image: r.image,
      imageAlt: r.imageAlt,
      tags: r.tags,
      toc: r.toc,
      faqs: r.faqs,
      contentHtml: r.contentHtml,
    }});
  }}
}}

let finalArr;
if (csvStartIdx >= 0) {{
  finalArr = [
    ...existingUpdated.slice(0, csvStartIdx),
    ...orphans,
    ...existingUpdated.slice(csvStartIdx),
  ];
}} else {{
  finalArr = [...existingUpdated, ...orphans];
}}

// Replace only the ARTICLES = [ ... ]; block in js/articles.js
const startMarker = "  const ARTICLES = [";
const endMarker = "\\n  ];\\n\\n  function getInitials";
const sIdx = raw.indexOf(startMarker);
const eIdx = raw.indexOf(endMarker);
if (sIdx < 0 || eIdx < 0) {{
  throw new Error("Could not locate ARTICLES array boundaries in js/articles.js");
}}
const serialized = finalArr.map(item => JSON.stringify(item, null, 2).split("\\n").map(l => "    " + l).join("\\n")).join(",\\n");
const nextRaw = raw.slice(0, sIdx) + "  const ARTICLES = [\\n" + serialized + "\\n  ];" + raw.slice(eIdx + 5);
fs.writeFileSync(jsPath, nextRaw, "utf8");
console.log("Updated js/articles.js -> total:", finalArr.length, "| orphans added:", orphans.length);
"""
    res = subprocess.run(["node", "-e", node_script], capture_output=True, text=True)
    os.unlink(recs_tmp)
    if res.returncode != 0:
        raise SystemExit(f"Node update failed:\n{res.stderr}")
    print(res.stdout.strip())

    # Update sitemap.xml (standardize to https://www.thinktechdaily.com/, add 20 orphans, update lastmod on 97)
    sm = SITEMAP_FILE.read_text(encoding="utf-8")
    sm = sm.replace("https://thinktechdaily.com/", f"{DOMAIN}/")
    refreshed_urls = {f"{DOMAIN}/articles/{r['slug']}.html": r["updatedAt"] for r in records}

    # Update existing <lastmod> for refreshed URLs
    def _update_entry(m):
        block = m.group(0)
        lm = re.search(r"<loc>([^<]+)</loc>", block)
        if lm and lm.group(1) in refreshed_urls:
            if "<lastmod>" in block:
                block = re.sub(r"<lastmod>[^<]+</lastmod>", f"<lastmod>{TODAY_ISO}</lastmod>", block)
            else:
                block = block.replace("</url>", f"    <lastmod>{TODAY_ISO}</lastmod>\n  </url>")
        return block

    sm = re.sub(r"<url>.*?</url>", _update_entry, sm, flags=re.S)
    existing_locs = set(re.findall(r"<loc>([^<]+)</loc>", sm))
    add_blocks = []
    for u, mod in sorted(refreshed_urls.items()):
        if u not in existing_locs:
            add_blocks.append(f"  <url>\n    <loc>{u}</loc>\n    <lastmod>{mod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>")
    if add_blocks:
        sm = sm.replace("</urlset>", "\n".join(add_blocks) + "\n</urlset>")
    SITEMAP_FILE.write_text(sm, encoding="utf-8")
    print(f"Updated sitemap.xml -> added {len(add_blocks)} orphans, total <loc>: {len(re.findall(r'<loc>', sm))}")

    # Update robots.txt to canonical www host
    ROBOTS_FILE.write_text(f"User-agent: *\nAllow: /\n\nSitemap: {DOMAIN}/sitemap.xml\n", encoding="utf-8")
    print(f"Updated robots.txt -> {DOMAIN}/sitemap.xml")


if __name__ == "__main__":
    main()
