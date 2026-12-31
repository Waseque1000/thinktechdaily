#!/usr/bin/env python3
"""Direct Bing Image Search, no-Referer validation & deduplication for all 97 old posts."""

from __future__ import annotations

import argparse
import concurrent.futures
import hashlib
import html as html_mod
import json
import os
import random
import re
import ssl
import subprocess
import tempfile
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path("/Users/wasee/Desktop/Wasee/Think-tech-Main")
ARTICLES_DIR = ROOT / "articles"
EXISTING_CP = ROOT / "scripts/checkpoint.jsonl"
OUT_CP = ROOT / "scripts/old_posts_images_checkpoint.jsonl"
OUT_JSON = ROOT / "deliverables/old_posts_bing_images.json"

SSL_CTX = ssl.create_default_context()

BAD_DOMAINS = (
    "bing.com", "mm.bing.net", "bing.net",
    "shutterstock", "gettyimages", "istockphoto", "alamy", "123rf",
    "depositphotos", "dreamstime", "vecteezy", "stock.adobe", "freepik",
    "plus.unsplash.com", "stockcake", "pond5", "canstockphoto", "bigstockphoto",
    "megapixl", "colourbox", "storyblocks", "dissolve.com", "vectortoons",
    "clipart", "pngtree", "rawpixel", "123freevectors", "midjourney",
    "lexica.art", "civitai", "prompthero", "lookaside.fbsbx.com",
    "fbcdn.net", "ytimg.com", "licdn.com", "pinimg.com",
    "imgur.com", "daumcdn.net", "slideshare", "researchgate.net",
    "static.wixstatic.com", "wixmp.com", "squarespace-cdn.com",
)

PERMISSIVE_DOMAINS = (
    "images.unsplash.com", "unsplash.com", "images.pexels.com", "pexels.com",
    "cdn.pixabay.com", "pixabay.com", "upload.wikimedia.org", "commons.wikimedia.org",
    "live.staticflickr.com", "flickr.com", "nasa.gov", "nist.gov", "nih.gov",
    "energy.gov", "cern.ch", "esa.int",
)

SEARCH_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
    "Cookie": "SRCHHPGUSR=SRCHLANG=en&ADLT=MODERATE&NRSLT=50;",
}

# Exact browser-like fetch with NO Referer header (matches referrerpolicy="no-referrer")
IMG_FETCH_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    ),
    "Accept": "image/webp,image/apng,image/jpeg,image/png,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}

CAT_FALLBACK_QUERY = {
    "Software & Applications": "software engineer workstation modern office desk laptop code",
    "Artificial Intelligence": "artificial intelligence neural network server rack data center technology",
    "Web Development": "web developer coding laptop dual monitor office workspace",
    "Gadgets & Technology": "mini pc homelab hardware ethernet cables tech desk setup",
    "Cybersecurity": "cybersecurity network operations center server room fiber optic",
}

STOPWORDS = {
    "the", "and", "for", "with", "from", "into", "your", "that", "this", "how",
    "why", "what", "when", "which", "best", "guide", "complete", "practical",
    "setup", "without", "safe", "safely", "properly", "real", "world", "modern",
    "beginners", "beginner", "fix", "fixes", "tips", "worth", "choose", "should",
    "you", "can", "all", "one", "two", "new", "vs", "over", "under", "after",
    "before", "during", "across", "build", "turn", "make", "find", "rise",
}


class Registry:
    def __init__(self):
        self.lock = threading.Lock()
        self.used_urls: set[str] = set()
        self.used_norm: set[str] = set()
        self.used_sha: set[str] = set()
        self.used_dhash: list[int] = []
        self.dupes = 0

    @staticmethod
    def norm(url: str) -> str:
        p = urllib.parse.urlsplit(url.strip())
        return f"{p.scheme.lower()}://{p.netloc.lower()}{p.path}"

    def is_used(self, url: str) -> bool:
        n = self.norm(url)
        with self.lock:
            return url in self.used_urls or n in self.used_norm

    def preload(self, url: str, sha: str | None, dhash: int | None):
        if not url:
            return
        n = self.norm(url)
        with self.lock:
            self.used_urls.add(url)
            self.used_norm.add(n)
            if sha:
                self.used_sha.add(sha)
            if isinstance(dhash, int) and dhash != 0:
                self.used_dhash.append(dhash)

    def try_claim(self, url: str, sha: str, dhash: int) -> bool:
        n = self.norm(url)
        with self.lock:
            if url in self.used_urls or n in self.used_norm:
                self.dupes += 1
                return False
            if sha in self.used_sha:
                self.dupes += 1
                return False
            if dhash != 0:
                for ex in self.used_dhash:
                    if bin(dhash ^ ex).count("1") <= 4:
                        self.dupes += 1
                        return False
            self.used_urls.add(url)
            self.used_norm.add(n)
            self.used_sha.add(sha)
            if dhash != 0:
                self.used_dhash.append(dhash)
            return True


def clean_terms(text: str, max_words: int = 7) -> str:
    words = re.findall(r"[A-Za-z0-9]+", text)
    out = []
    seen = set()
    for w in words:
        wl = w.lower()
        if len(wl) <= 1 or wl in STOPWORDS or wl in seen:
            continue
        seen.add(wl)
        out.append(w)
        if len(out) >= max_words:
            break
    return " ".join(out)


def topic_photo_hint(slug: str, cat: str) -> str:
    s = slug.lower()
    if any(k in s for k in ("immich", "photo-backup", "photo-media")):
        return "photo library digital storage NAS backup server laptop"
    if any(k in s for k in ("jellyfin", "plex")):
        return "home theater media server streaming living room tv nas"
    if any(k in s for k in ("nextcloud", "synology")):
        return "nas storage bay hard drives office cloud server"
    if any(k in s for k in ("backup", "3-2-1", "nas")):
        return "hard drives raid server storage backup data center"
    if any(k in s for k in ("mini-pc", "raspberry-pi", "proxmox", "home-server")):
        return "homelab mini pc server rack ethernet switch desk"
    if any(k in s for k in ("vaultwarden", "bitwarden", "password")):
        return "password security laptop encryption lock cybersecurity"
    if any(k in s for k in ("cloudflare", "nginx", "caddy", "tailscale", "wireguard", "ufw", "docker-ports")):
        return "network server rack ethernet firewall router cables"
    if any(k in s for k in ("docker", "coolify", "dokploy", "4gb-ram", "vercel")):
        return "cloud server deployment developer terminal laptop code"
    if any(k in s for k in ("wordpress", "digital-safety", "senior-friendly")):
        return "laptop security web browser workspace desk"
    if any(k in s for k in ("invoiceshelf", "paperless")):
        return "digital document scanner office desk laptop organization"
    if any(k in s for k in ("n8n", "automation", "onboarding", "lead-generation", "no-code")):
        return "workflow automation software engineer laptop dashboard office"
    if any(k in s for k in ("ollama", "consumer-hardware", "ai-agents", "rag-llms", "ai-powered", "production-ready-ai")):
        return "gpu workstation local ai machine learning developer desk"
    if any(k in s for k in ("crm", "clay-apollo", "buying-signals", "gtm", "launch-saas", "sales-distribution", "icp", "position-saas", "product-market-fit", "pricing", "paying-customers", "validate-saas", "mvp")):
        return "startup team product strategy meeting laptop analytics office"
    if any(k in s for k in ("fde", "forward-deployed", "adapting-delivery", "balancing-technical", "changing-requirements", "decisions-incomplete", "hypothesis-driven", "separating-symptoms", "beyond-coding")):
        return "software engineers collaborating enterprise office whiteboard laptops"
    return CAT_FALLBACK_QUERY.get(cat, "technology engineering laptop office workspace")


def build_queries(slug: str, title: str, alt: str, cat: str, role: str) -> list[tuple[str, bool, int]]:
    t_clean = clean_terms(title, 6)
    a_clean = clean_terms(alt, 6)
    hint = topic_photo_hint(slug, cat)
    cat_q = CAT_FALLBACK_QUERY.get(cat, "technology office laptop server")

    if role == "hero":
        q1 = f"{t_clean} photography"
        q2 = f"{hint}"
        q3 = f"{a_clean} {t_clean.split()[0] if t_clean else ''} photo".strip()
        q4 = f"{cat_q}"
    elif role == "inline_1":
        q1 = f"{a_clean} technology photo"
        q2 = f"{t_clean} engineering workspace"
        q3 = f"{hint} desk"
        q4 = f"{cat_q} hardware"
    else:
        q1 = f"{a_clean} laptop server"
        q2 = f"{hint} network architecture"
        q3 = f"{t_clean} infrastructure"
        q4 = f"{cat_q} analytics"

    return [
        (q1, True, 1),
        (q1, False, 1),
        (q2, True, 1),
        (q2, False, 1),
        (q3, False, 1),
        (q4, False, 1),
        (q2, False, 36),
    ]


def bing_search(query: str, license_filter: bool, first: int, is_hero: bool) -> list[dict]:
    q_enc = urllib.parse.quote(query)
    size_f = "filterui:imagesize-wallpaper" if is_hero else "filterui:imagesize-large"
    qft = f"+{size_f}+filterui:aspect-wide+filterui:photo-photo"
    if license_filter:
        qft = "+filterui:license-L2_L3_L4_L5_L6_L7" + qft
    url = (
        f"https://www.bing.com/images/async?q={q_enc}&first={first}&count=35"
        f"&qft={qft}&setlang=en&cc=US"
    )
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers=SEARCH_HEADERS)
            with urllib.request.urlopen(req, timeout=15, context=SSL_CTX) as resp:
                raw = resp.read().decode("utf-8", "ignore")
            matches = re.findall(r'm="({&quot;[^"]+)"', raw)
            results = []
            for m in matches:
                try:
                    d = json.loads(html_mod.unescape(m))
                    if d.get("murl"):
                        results.append(d)
                except Exception:
                    continue
            return results
        except urllib.error.HTTPError as e:
            if e.code in (429, 503):
                time.sleep(2.0 * (attempt + 1) + random.random())
            else:
                return []
        except Exception:
            time.sleep(0.5 * (attempt + 1))
    return []


def is_bad(murl: str, purl: str, title: str) -> bool:
    if not murl.startswith("https://"):
        return True
    combined = f"{murl} {purl} {title}".lower()
    if any(b in combined for b in BAD_DOMAINS):
        return True
    path_low = urllib.parse.urlsplit(murl).path.lower()
    if any(path_low.endswith(ext) for ext in (".svg", ".gif", ".ico", ".avif", ".bmp", ".tiff")):
        return True
    if "watermark" in combined or "ai-generated" in combined or "ai generated" in combined:
        return True
    return False


def infer_license(murl: str, purl: str, cc_filter: bool) -> str:
    c = f"{murl} {purl}".lower()
    if "unsplash.com" in c:
        return "Unsplash License (Free to use)"
    if "pexels.com" in c:
        return "Pexels License (Free to use)"
    if "pixabay.com" in c:
        return "Pixabay License (Free to use)"
    if "wikimedia.org" in c or "wikipedia.org" in c:
        return "Wikimedia Commons (CC / Public Domain)"
    if "flickr.com" in c or "staticflickr.com" in c:
        return "Creative Commons (Flickr)"
    if any(g in c for g in (".gov", "nasa.gov", "nist.gov", "nih.gov")):
        return "Public Domain (US Government)"
    if cc_filter:
        return "Creative Commons / Public Domain (Bing License Filter)"
    return "Editorial Web Source (Verify Attribution)"


def get_dims(path: str) -> tuple[int, int]:
    res = subprocess.run(
        ["sips", "-g", "pixelWidth", "-g", "pixelHeight", path],
        capture_output=True, text=True, timeout=10
    )
    w = h = 0
    for line in res.stdout.splitlines():
        if "pixelWidth:" in line:
            w = int(line.split(":")[-1].strip())
        elif "pixelHeight:" in line:
            h = int(line.split(":")[-1].strip())
    return w, h


def compute_dhash(path: str, tmp_dir: str) -> int:
    bmp = os.path.join(tmp_dir, "tiny.bmp")
    subprocess.run(
        ["sips", "-z", "8", "9", "-s", "format", "bmp", path, "--out", bmp],
        capture_output=True, timeout=10
    )
    if not os.path.exists(bmp):
        return 0
    data = Path(bmp).read_bytes()
    offset = int.from_bytes(data[10:14], "little")
    bpp = int.from_bytes(data[28:30], "little")
    if bpp not in (24, 32):
        return 0
    row_bytes = ((9 * bpp + 31) // 32) * 4
    vals = []
    for y in range(8):
        rs = offset + y * row_bytes
        for x in range(9):
            px = rs + x * (bpp // 8)
            if px + 2 < len(data):
                b, g, r = data[px], data[px + 1], data[px + 2]
                vals.append((r * 299 + g * 587 + b * 114) // 1000)
            else:
                vals.append(0)
    h = 0
    bit = 0
    for y in range(8):
        for x in range(8):
            if vals[y * 9 + x] > vals[y * 9 + x + 1]:
                h |= (1 << bit)
            bit += 1
    return h


def try_candidates(slot: dict, candidates: list[dict], cc_filter: bool, reg: Registry) -> dict | None:
    is_hero = slot["role"] == "hero"
    min_w, min_h = (1200, 675) if is_hero else (800, 450)
    min_r, max_r = (1.3, 2.4) if is_hero else (1.25, 2.5)

    for d in candidates:
        murl = d.get("murl", "").strip()
        purl = d.get("purl", "").strip()
        t_img = d.get("t", "").strip()
        if not murl or is_bad(murl, purl, t_img):
            continue
        if reg.is_used(murl):
            continue

        # Validate WITHOUT Referer header (matches referrerpolicy="no-referrer")
        try:
            req = urllib.request.Request(murl, headers=IMG_FETCH_HEADERS)
            with urllib.request.urlopen(req, timeout=10, context=SSL_CTX) as resp:
                if resp.status != 200:
                    continue
                ctype = (resp.headers.get("Content-Type") or "").lower()
                if not ctype.startswith("image/") or "svg" in ctype or "gif" in ctype:
                    continue
                raw = resp.read(12 * 1024 * 1024)
            if len(raw) < 25_000:
                continue
        except Exception:
            continue

        sha = hashlib.sha256(raw).hexdigest()
        with tempfile.TemporaryDirectory() as tmp:
            sp = os.path.join(tmp, "src.img")
            Path(sp).write_bytes(raw)
            try:
                w, h = get_dims(sp)
            except Exception:
                continue
            if w < min_w or h < min_h or w <= h:
                continue
            ratio = w / h
            if ratio < min_r or ratio > max_r:
                continue
            try:
                dh = compute_dhash(sp, tmp)
            except Exception:
                dh = 0

            if not reg.try_claim(murl, sha, dh):
                continue

            return {
                "key": slot["key"],
                "slug": slot["slug"],
                "role": slot["role"],
                "title": slot["title"],
                "image_url": murl,
                "source_url": purl,
                "license": infer_license(murl, purl, cc_filter),
                "width": w,
                "height": h,
                "alt_text": slot["orig_alt"],
                "image_title": t_img or f"{slot['title']} — {slot['role']}",
                "caption": slot["orig_caption"],
                "sha256": sha,
                "dhash": dh,
                "status": "Success",
            }
    return None


def process_slot(slot: dict, reg: Registry) -> dict:
    time.sleep(random.uniform(0.04, 0.15))
    is_hero = slot["role"] == "hero"
    queries = build_queries(slot["slug"], slot["title"], slot["orig_alt"], slot["category"], slot["role"])
    for q, cc, first in queries:
        cands = bing_search(q, cc, first, is_hero)
        if not cands:
            continue
        cands.sort(
            key=lambda d: 0 if any(
                p in (d.get("murl", "") + d.get("purl", "")).lower()
                for p in PERMISSIVE_DOMAINS
            ) else 1
        )
        res = try_candidates(slot, cands, cc, reg)
        if res is not None:
            res["used_query"] = q
            return res

    return {
        "key": slot["key"],
        "slug": slot["slug"],
        "role": slot["role"],
        "title": slot["title"],
        "image_url": "",
        "source_url": "",
        "license": "",
        "width": 0,
        "height": 0,
        "alt_text": slot["orig_alt"],
        "image_title": f"{slot['title']} — {slot['role']}",
        "caption": slot["orig_caption"],
        "sha256": "",
        "dhash": 0,
        "used_query": queries[0][0],
        "status": "Needs Review",
    }


def collect_slots() -> list[dict]:
    slots = []
    for fname in sorted(os.listdir(ARTICLES_DIR)):
        if not fname.endswith(".html"):
            continue
        t = (ARTICLES_DIR / fname).read_text(encoding="utf-8", errors="ignore")
        dp = re.search(r'"datePublished"\s*:\s*"([^"]+)"', t)
        if not dp or dp.group(1) > "2026-12-07":
            continue
        slug = fname[:-5]
        title_m = re.search(r"<title>([^<]+)</title>", t)
        title = html_mod.unescape(title_m.group(1).replace(" | Think Tech Daily", "").strip()) if title_m else slug
        sec_m = re.search(r'"articleSection"\s*:\s*"([^"]+)"', t)
        cat = sec_m.group(1) if sec_m else "Software & Applications"

        hero_m = re.search(r'<figure class="article-hero-figure".*?<img[^>]+alt="([^"]*)"(?:.*?<figcaption>(.*?)</figcaption>)?', t, re.S)
        hero_alt = html_mod.unescape(hero_m.group(1)) if hero_m else title
        hero_cap = html_mod.unescape(re.sub(r"<[^>]+>", "", hero_m.group(2)).strip()) if (hero_m and hero_m.group(2)) else hero_alt
        slots.append({
            "key": f"{slug}::hero",
            "slug": slug,
            "role": "hero",
            "title": title,
            "category": cat,
            "orig_alt": hero_alt,
            "orig_caption": hero_cap,
        })

        prose_m = re.search(r'<div class="article-prose"[^>]*>(.*?)<div class="article-tags">', t, re.S)
        prose = prose_m.group(1) if prose_m else ""
        inlines = re.findall(r'<figure class="article-inline-figure">(.*?)</figure>', prose, re.S)
        for idx, fig in enumerate(inlines, 1):
            am = re.search(r'alt="([^"]*)"', fig)
            cm = re.search(r'<figcaption>(.*?)</figcaption>', fig, re.S)
            alt = html_mod.unescape(am.group(1)) if am else title
            cap = html_mod.unescape(re.sub(r"<[^>]+>", "", cm.group(1)).strip()) if cm else alt
            slots.append({
                "key": f"{slug}::inline_{idx}",
                "slug": slug,
                "role": f"inline_{idx}",
                "title": title,
                "category": cat,
                "orig_alt": alt,
                "orig_caption": cap,
            })
    return slots


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--workers", type=int, default=8)
    ap.add_argument("--retry-failed", action="store_true")
    args = ap.parse_args()

    slots = collect_slots()
    reg = Registry()

    # Preload ALL 1,000 existing article images from scripts/checkpoint.jsonl
    if EXISTING_CP.exists():
        loaded_existing = 0
        for line in EXISTING_CP.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            r = json.loads(line)
            if r.get("image_url"):
                reg.preload(r["image_url"], r.get("sha256"), r.get("dhash"))
                loaded_existing += 1
        print(f"Preloaded {loaded_existing} existing site images into deduplication registry.")

    completed: dict[str, dict] = {}
    if OUT_CP.exists():
        for line in OUT_CP.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            r = json.loads(line)
            if r.get("status") == "Success" and r.get("image_url"):
                completed[r["key"]] = r
                reg.preload(r["image_url"], r.get("sha256"), r.get("dhash"))
            elif not args.retry_failed:
                completed[r["key"]] = r

    todo = [s for s in slots if s["key"] not in completed]
    print(f"Total slots: {len(slots)} | Already done: {len(completed)} | To fetch: {len(todo)}")

    cp_lock = threading.Lock()
    done = len(completed)
    ok = sum(1 for r in completed.values() if r.get("status") == "Success")

    if todo:
        with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
            futs = {pool.submit(process_slot, s, reg): s["key"] for s in todo}
            for fut in concurrent.futures.as_completed(futs):
                rec = fut.result()
                with cp_lock:
                    with OUT_CP.open("a", encoding="utf-8") as f:
                        f.write(json.dumps(rec) + "\n")
                    completed[rec["key"]] = rec
                    done += 1
                    if rec["status"] == "Success":
                        ok += 1
                    if done % 20 == 0 or done == len(slots):
                        print(f"Progress: {done}/{len(slots)} | Success: {ok} | Dupes skipped: {reg.dupes}", flush=True)

    # Export clean manifest grouped by slug
    by_slug: dict[str, dict] = {}
    for s in slots:
        slug = s["slug"]
        by_slug.setdefault(slug, {"slug": slug, "title": s["title"], "hero": None, "inlines": []})
        rec = completed.get(s["key"])
        if s["role"] == "hero":
            by_slug[slug]["hero"] = rec
        else:
            by_slug[slug]["inlines"].append(rec)

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps({
        "total_articles": len(by_slug),
        "total_slots": len(slots),
        "success_count": sum(1 for r in completed.values() if r.get("status") == "Success"),
        "failed_count": sum(1 for r in completed.values() if r.get("status") != "Success"),
        "articles": by_slug,
    }, indent=2), encoding="utf-8")

    print(f"Wrote {OUT_JSON} | Success: {ok}/{len(slots)} | Failed: {len(slots) - ok}")


if __name__ == "__main__":
    main()
