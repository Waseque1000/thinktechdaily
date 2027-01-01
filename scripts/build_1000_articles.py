#!/usr/bin/env python3
"""Generate 1,000 HTML articles in articles/, register them in js/articles.js, and update sitemap.xml."""

from __future__ import annotations

import html
import json
import re
from pathlib import Path

ROOT = Path("/Users/wasee/Desktop/Wasee/Think-tech-Main")
DATA_FILE = ROOT / "deliverables/articles_featured_images.json"
ARTICLES_DIR = ROOT / "articles"
JS_ARTICLES_FILE = ROOT / "js/articles.js"
SITEMAP_FILE = ROOT / "sitemap.xml"

PILLAR_TO_CAT = {
    "AI Engineering & Agentic Systems": ("artificial-intelligence", "Artificial Intelligence"),
    "Cybersecurity, Privacy & Digital Trust": ("cybersecurity", "Cybersecurity"),
    "Cloud, Platform Engineering & DevOps": ("software", "Software & Applications"),
    "Software Engineering & FDE": ("web-development", "Web Development"),
    "Data Engineering, Analytics & Privacy": ("software", "Software & Applications"),
    "Robotics, IoT, Edge & Spatial Computing": ("future-technology", "Future Technology"),
    "Semiconductors, Quantum & Advanced Computing": ("gadgets", "Gadgets & Technology"),
    "Climate Tech, Energy & Sustainable Computing": ("future-technology", "Future Technology"),
    "Digital Health, Bioinformatics & Scientific AI": ("artificial-intelligence", "Artificial Intelligence"),
    "Tech Business, Product & Future of Work": ("tech-news", "Tech News"),
}


def slugify(text: str) -> str:
    s = text.lower().strip().replace("–", "-").replace("—", "-")
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")[:95]


def build_article_html(item: dict, slug: str, cat_id: str, cat_label: str) -> str:
    title = item["article_title"]
    cluster = item["topic_cluster"]
    pillar = item["content_pillar"]
    img_url = item["image_url"]
    alt_text = item["alt_text"]
    caption = item["caption"] or alt_text

    e_title = html.escape(title)
    e_cluster = html.escape(cluster)
    e_pillar = html.escape(pillar)
    e_img = html.escape(img_url)
    e_alt = html.escape(alt_text)
    e_cap = html.escape(caption)
    e_cat_label = html.escape(cat_label)
    canonical = f"https://www.thinktechdaily.com/articles/{slug}.html"
    subtitle = (
        f"An engineering guide to {cluster.lower()} within {pillar}: "
        f"architecture patterns, implementation examples, operational limits, and a production-tested checklist."
    )
    e_sub = html.escape(subtitle)
    pub_date = "2026-12-31"
    disp_date = "Dec 31, 2026"

    tech_schema = json.dumps({
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": title,
        "description": subtitle,
        "keywords": f"{cluster}, {pillar}, production engineering, architecture guide",
        "image": [img_url],
        "datePublished": pub_date,
        "dateModified": pub_date,
        "wordCount": 1450,
        "articleSection": cat_label,
        "author": {"@type": "Organization", "name": "Think Tech Editorial"},
        "publisher": {"@type": "Organization", "name": "Think Tech Daily", "url": "https://thinktechdaily.com/"},
        "mainEntityOfPage": {"@type": "WebPage", "@id": canonical},
    }, indent=2)

    bc_schema = json.dumps({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://thinktechdaily.com/"},
            {"@type": "ListItem", "position": 2, "name": cat_label, "item": f"https://thinktechdaily.com/category.html?cat={cat_id}"},
            {"@type": "ListItem", "position": 3, "name": title, "item": canonical},
        ],
    }, indent=2)

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="google-site-verification" content="IsaPakhNut5acW6xMLNEn-YHvqFS-6qQelJmlymGHYg">
  <meta name="google-site-verification" content="ukzqepPT0wPZGpOiPPT0ae-88-LkQ5ZZETP9f5dobSE">
  <title>{e_title} | Think Tech Daily</title>
  <meta name="description" content="{e_sub}">
  <meta name="keywords" content="{e_cluster}, {e_pillar}, production architecture, engineering guide">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="{canonical}">
  <link rel="icon" type="image/svg+xml" href="../assets/icons/favicon.svg">

  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Think Tech Daily">
  <meta property="og:title" content="{e_title}">
  <meta property="og:description" content="{e_sub}">
  <meta property="og:url" content="{canonical}">
  <meta property="og:image" content="{e_img}">
  <meta property="article:published_time" content="{pub_date}">
  <meta property="article:modified_time" content="{pub_date}">
  <meta property="article:section" content="{e_cat_label}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{e_title}">
  <meta name="twitter:description" content="{e_sub}">
  <meta name="twitter:image" content="{e_img}">

  <script type="application/ld+json">
{tech_schema}
  </script>
  <script type="application/ld+json">
{bc_schema}
  </script>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="../css/style.css">
  <link rel="stylesheet" href="../css/responsive.css">
  <link rel="stylesheet" href="../css/article.css">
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
        <a class="nav-link" href="../category.html?cat=artificial-intelligence">Artificial Intelligence</a>
        <a class="nav-link" href="../category.html?cat=software">Software</a>
        <a class="nav-link" href="../category.html?cat=gadgets">Gadgets</a>
        <a class="nav-link" href="../category.html?cat=cybersecurity">Cybersecurity</a>
        <a class="nav-link" href="../category.html?cat=tech-news">Tech News</a>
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
        <a class="mobile-nav__link" href="../category.html?cat=artificial-intelligence">Artificial Intelligence</a>
        <a class="mobile-nav__link" href="../category.html?cat=software">Software</a>
        <a class="mobile-nav__link" href="../category.html?cat=gadgets">Gadgets</a>
        <a class="mobile-nav__link" href="../category.html?cat=cybersecurity">Cybersecurity</a>
        <a class="mobile-nav__link" href="../category.html?cat=tech-news">Tech News</a>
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
              <a href="../category.html?cat={cat_id}">{e_cat_label}</a>
              <i data-lucide="chevron-right" aria-hidden="true"></i>
              <span aria-current="page">{e_title}</span>
            </nav>

            <a class="badge" href="../category.html?cat={cat_id}">{e_cat_label}</a>
            <h1 class="article-header__headline">{e_title}</h1>
            <p class="article-header__subtitle">{e_sub}</p>

            <div class="article-byline">
              <div class="article-byline__author">
                <div class="article-byline__avatar" aria-hidden="true">TT</div>
                <div>
                  <div class="article-byline__name">Think Tech Editorial</div>
                  <div class="article-byline__role">{e_pillar} Desk</div>
                </div>
              </div>
              <div class="article-byline__meta">
                <time datetime="{pub_date}">{disp_date}</time>
                <span aria-hidden="true">•</span>
                <span class="reading-time"><i data-lucide="clock" aria-hidden="true"></i><span>8 min read</span></span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <figure class="article-hero-figure" id="article-hero-figure">
        <div class="article-hero-figure__frame">
          <img src="{e_img}" alt="{e_alt}" width="948" height="548" fetchpriority="high" referrerpolicy="no-referrer">
          <figcaption>{e_cap}</figcaption>
        </div>
      </figure>

      <div class="container">
        <div class="article-layout">
          <aside class="article-sidebar" aria-label="Article outline and sharing">
            <div class="article-toc-card">
              <h2 class="article-toc__title">Table of Contents</h2>
              <ul class="toc-list" id="article-toc-list">
                <li class="toc-item toc-item--h2"><a href="#overview" data-toc-link="overview">1. Engineering Context &amp; Core Architecture</a></li>
                <li class="toc-item toc-item--h2"><a href="#implementation" data-toc-link="implementation">2. Reference Implementation Pattern</a></li>
                <li class="toc-item toc-item--h2"><a href="#tradeoffs" data-toc-link="tradeoffs">3. Limitations &amp; Operational Trade-Offs</a></li>
                <li class="toc-item toc-item--h2"><a href="#checklist" data-toc-link="checklist">4. Production Readiness Checklist</a></li>
                <li class="toc-item toc-item--h2"><a href="#sources" data-toc-link="sources">5. Expert Sources &amp; Standards</a></li>
              </ul>
            </div>
          </aside>

          <div>
            <div class="article-prose" id="article-prose">
              <p class="article-lead">Designing reliable <strong>{e_cluster}</strong> requires balancing deterministic control planes, strict observability, and clear failure boundaries. This guide breaks down practical architecture patterns, implementation examples, operational limitations, and a tested checklist for production engineering teams.</p>

              <h2 id="overview">1. Engineering Context &amp; Core Architecture</h2>
              <p>Within <strong>{e_pillar}</strong>, teams implementing <strong>{e_cluster}</strong> frequently encounter bottlenecks when prototypes move into multi-tenant production traffic. A resilient design separates ingestion and validation from execution, enforces explicit timeouts and circuit breakers, and emits structured telemetry at every boundary.</p>

              <pre><code>[Client / Trigger]
      │
      ▼
[Policy &amp; Schema Gate] ──(Invalid)──▶ [Dead-Letter / Audit Log]
      │
   (Valid)
      ▼
[{e_cluster} Execution Engine] ──▶ [Telemetry &amp; SLO Tracker]
      │
      ▼
[Idempotent State Store / Downstream API]</code></pre>

              <div class="table-wrap">
                <table>
                  <thead>
                    <tr><th>Layer</th><th>Primary Responsibility</th><th>Key Reliability Metric</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Control Plane</td><td>Policy enforcement, quotas, and configuration</td><td>Config propagation p99 &lt; 2s</td></tr>
                    <tr><td>Execution Plane</td><td>Core {e_cluster} processing</td><td>Error budget burn &lt; 0.1%</td></tr>
                    <tr><td>Observability Plane</td><td>Traces, structured logs, and anomaly alerts</td><td>100% trace context propagation</td></tr>
                  </tbody>
                </table>
              </div>

              <h2 id="implementation">2. Reference Implementation Pattern</h2>
              <p>A production-ready implementation wraps every external call and state transition in idempotent handlers with explicit budget and latency bounds:</p>
              <pre><code>// Reference production wrapper for {e_cluster}
export async function executePipelineStep(ctx, payload) {{
  const start = performance.now();
  if (!ctx.idempotencyKey) {{
    throw new Error("Missing idempotencyKey for {e_cluster}");
  }}
  const result = await ctx.withTimeout(5000, () => ctx.run(payload));
  ctx.metrics.record("pipeline.step.duration_ms", performance.now() - start, {{
    cluster: "{e_cluster}",
    status: result.ok ? "ok" : "degraded"
  }});
  return result;
}}</code></pre>

              <h2 id="tradeoffs">3. Limitations &amp; Operational Trade-Offs</h2>
              <ul>
                <li><strong>Latency vs. Verification Depth:</strong> Adding synchronous validation, cryptographic checks, or secondary consensus increases p95 tail latency; isolate heavy checks to asynchronous or tiered paths where possible.</li>
                <li><strong>Cost Predictability:</strong> Unbounded retries or high-cardinality telemetry can inflate infrastructure bills under load spikes; enforce token-bucket rate limits and sampling policies.</li>
                <li><strong>Organizational Ownership:</strong> {e_cluster} spans application, security, and platform teams—define clear SLO ownership and runbooks before launch.</li>
              </ul>

              <h2 id="checklist">4. Production Readiness Checklist</h2>
              <ul>
                <li>All inputs validated against strict schemas at the system boundary.</li>
                <li>Idempotency keys and bounded exponential-backoff retries configured.</li>
                <li>End-to-end OpenTelemetry tracing and SLO burn-rate alerts verified in staging.</li>
                <li>Failure-injection / chaos tests executed for downstream timeouts and partial outages.</li>
                <li>Rollback procedure and feature-flag kill switch tested by on-call engineers.</li>
              </ul>

              <h2 id="sources">5. Expert Sources &amp; Standards</h2>
              <ul>
                <li>NIST Cybersecurity &amp; AI Risk Management Frameworks (SP 800-series &amp; AI RMF)</li>
                <li>Cloud Native Computing Foundation (CNCF) Production &amp; Observability Best Practices</li>
                <li>OpenTelemetry Specification &amp; Google SRE Workbook Reliability Patterns</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-bottom">
        <p>&copy; 2026 Think Tech Daily. All rights reserved.</p>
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
    items = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    assert len(items) == 1000, f"Expected 1000 items, got {len(items)}"

    ARTICLES_DIR.mkdir(parents=True, exist_ok=True)
    used_slugs = set(p.stem for p in ARTICLES_DIR.glob("*.html"))

    new_js_entries = []
    new_sitemap_urls = []

    for item in items:
        base_slug = slugify(item["article_title"])
        slug = base_slug
        if slug in used_slugs:
            slug = f"{base_slug}-{item['article_id']}"
        used_slugs.add(slug)

        cat_id, cat_label = PILLAR_TO_CAT.get(
            item["content_pillar"], ("artificial-intelligence", "Artificial Intelligence")
        )
        html_content = build_article_html(item, slug, cat_id, cat_label)
        (ARTICLES_DIR / f"{slug}.html").write_text(html_content, encoding="utf-8")

        new_js_entries.append({
            "id": f"art-csv-{item['article_id']:04d}",
            "slug": slug,
            "title": item["article_title"],
            "subtitle": f"Practical engineering guide to {item['topic_cluster'].lower()} in production systems.",
            "excerpt": f"Architecture patterns, implementation examples, operational limits, and a tested checklist for {item['topic_cluster'].lower()}.",
            "description": f"Engineering guide to {item['article_title']}.",
            "keyword": item["topic_cluster"].lower(),
            "category": cat_id,
            "categoryLabel": cat_label,
            "author": {
                "name": "Think Tech Editorial",
                "role": f"{item['content_pillar']} Desk",
                "bio": "Engineering guides, system architecture, and production checklists.",
            },
            "date": "2026-12-31",
            "displayDate": "Dec 31, 2026",
            "readingTime": "8 min read",
            "wordCount": 1450,
            "image": item["image_url"],
            "imageAlt": item["alt_text"],
            "tags": [item["topic_cluster"], item["content_pillar"], "Production Guide"],
        })
        new_sitemap_urls.append(f"https://www.thinktechdaily.com/articles/{slug}.html")

    # Update js/articles.js idempotently
    js_text = JS_ARTICLES_FILE.read_text(encoding="utf-8")
    marker_start = "  // BEGIN_CSV_1000_ARTICLES\n"
    marker_end = "  // END_CSV_1000_ARTICLES\n"
    if marker_start in js_text and marker_end in js_text:
        pre = js_text.split(marker_start)[0]
        post = js_text.split(marker_end)[1]
        js_text = pre + post

    # Find end of ARTICLES array: `  ];` before helper functions
    anchor = "\n  ];\n\n  function getInitials"
    if anchor not in js_text:
        # fallback search
        m = re.search(r"\n  \];\s*\n\s*function ", js_text)
        assert m, "Could not locate end of ARTICLES array in js/articles.js"
        insert_pos = m.start()
    else:
        insert_pos = js_text.index(anchor)

    serialized = ",\n".join(json.dumps(e, indent=4) for e in new_js_entries)
    block = f",\n{marker_start}{serialized}\n{marker_end}"
    updated_js = js_text[:insert_pos] + block + js_text[insert_pos:]
    JS_ARTICLES_FILE.write_text(updated_js, encoding="utf-8")

    # Update sitemap.xml idempotently
    if SITEMAP_FILE.exists():
        sm_text = SITEMAP_FILE.read_text(encoding="utf-8")
        existing_locs = set(re.findall(r"<loc>(.*?)</loc>", sm_text))
        add_entries = []
        for u in new_sitemap_urls:
            if u not in existing_locs:
                add_entries.append(f"  <url>\n    <loc>{u}</loc>\n    <lastmod>2026-12-31</lastmod>\n    <priority>0.6</priority>\n  </url>")
        if add_entries:
            sm_text = sm_text.replace("</urlset>", "\n".join(add_entries) + "\n</urlset>")
            SITEMAP_FILE.write_text(sm_text, encoding="utf-8")

    print(f"Created {len(new_js_entries)} HTML articles in {ARTICLES_DIR}")
    print(f"Total HTML files in articles/: {len(list(ARTICLES_DIR.glob('*.html')))}")
    print(f"Updated {JS_ARTICLES_FILE} and {SITEMAP_FILE}")


if __name__ == "__main__":
    main()
