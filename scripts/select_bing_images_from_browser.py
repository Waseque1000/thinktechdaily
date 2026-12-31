#!/usr/bin/env python3
"""Validate & assign unique, topic-relevant direct Bing image URLs from Chrome extractions."""

from __future__ import annotations

import concurrent.futures
import hashlib
import html as html_mod
import json
import os
import re
import ssl
import subprocess
import tempfile
import threading
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path("/Users/wasee/Desktop/Wasee/Think-tech-Main")
ARTICLES_DIR = ROOT / "articles"
EXISTING_CP = ROOT / "scripts/checkpoint.jsonl"
CANDS_FILE = ROOT / "scripts/bing_browser_candidates.json"
OUT_JSON = ROOT / "deliverables/old_posts_bing_images.json"

SSL_CTX = ssl.create_default_context()

BAD_PATTERNS = (
    "bing.com", "mm.bing.net", "bing.net", "/wm/",
    "shutterstock", "gettyimages", "istockphoto", "alamy", "123rf",
    "depositphotos", "dreamstime", "vecteezy", "stock.adobe", "freepik",
    "plus.unsplash.com", "stockcake", "pond5", "canstockphoto", "bigstockphoto",
    "megapixl", "colourbox", "storyblocks", "dissolve.com", "vectortoons",
    "clipart", "pngtree", "rawpixel", "123freevectors", "midjourney",
    "lexica.art", "civitai", "prompthero", "lookaside.fbsbx.com",
    "fbcdn.net", "ytimg.com", "licdn.com", "pinimg.com",
    "imgur.com", "daumcdn.net", "slideshare", "researchgate.net",
)

PERMISSIVE_DOMAINS = (
    "images.unsplash.com", "unsplash.com", "images.pexels.com", "pexels.com",
    "cdn.pixabay.com", "pixabay.com", "upload.wikimedia.org", "commons.wikimedia.org",
    "live.staticflickr.com", "flickr.com", "nasa.gov", "nist.gov", "nih.gov",
)

# NO Referer header — exact match for <img referrerpolicy="no-referrer">
IMG_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    ),
    "Accept": "image/webp,image/apng,image/jpeg,image/png,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}

# Exact topic bucket mapping for all 97 old posts (strictly topic-relevant, primary -> related)
SLUG_BUCKETS: dict[str, list[str]] = {
    # Batch 1: Photos, Media, Storage
    "immich-setup-guide-photos-backup-remote-access": ["immich self hosted photo library server", "photo backup external hard drive nas"],
    "best-self-hosted-photo-backup-options": ["photo backup external hard drive nas", "immich self hosted photo library server"],
    "self-hosted-photo-media-libraries": ["immich self hosted photo library server", "jellyfin home theater media server", "photo backup external hard drive nas"],
    "how-to-set-up-jellyfin-home-server": ["jellyfin home theater media server", "plex vs jellyfin tv streaming server"],
    "jellyfin-vs-plex-media-server": ["plex vs jellyfin tv streaming server", "jellyfin home theater media server"],
    "how-to-install-nextcloud-safely-docker": ["nextcloud private cloud storage server", "docker containers linux developer terminal"],
    "nextcloud-vs-synology-drive-self-host": ["nextcloud private cloud storage server", "synology nas hard drive bays homelab"],
    "how-to-choose-nas-for-self-hosting": ["synology nas hard drive bays homelab", "server backup hard drives raid storage"],
    "3-2-1-backup-strategy-home-server": ["server backup hard drives raid storage", "synology nas hard drive bays homelab", "photo backup external hard drive nas"],
    "how-to-back-up-self-hosted-server-properly": ["server backup hard drives raid storage", "self hosted homelab server cabinet"],

    # Batch 2: Hardware, Proxmox, Self-Hosting Basics
    "best-mini-pc-home-server-2026": ["intel mini pc home server desk", "self hosted homelab server cabinet"],
    "raspberry-pi-vs-mini-pc-self-hosting": ["raspberry pi 5 single board computer homelab", "intel mini pc home server desk"],
    "proxmox-and-virtualization-for-home-labs": ["proxmox virtualization homelab server rack", "self hosted homelab server cabinet"],
    "what-is-self-hosting-beginners-guide": ["self hosted homelab server cabinet", "intel mini pc home server desk"],
    "is-self-hosting-safe-risks-benefits": ["home server firewall router ethernet cables", "self hosted homelab server cabinet"],
    "practical-self-hosting-for-non-developers": ["intel mini pc home server desk", "synology nas hard drive bays homelab", "self hosted homelab server cabinet"],
    "self-hosted-apps-worth-running-2026": ["self hosted homelab server cabinet", "nextcloud private cloud storage server", "jellyfin home theater media server"],
    "vaultwarden-vs-bitwarden-password-manager-guide": ["password manager encryption cybersecurity laptop", "wordpress website security code laptop"],
    "open-source-alternatives-to-paid-saas": ["self hosted homelab server cabinet", "nextcloud private cloud storage server", "invoicing billing software laptop desk"],
    "senior-friendly-technology-and-digital-safety": ["senior using laptop safe internet home", "password manager encryption cybersecurity laptop"],

    # Batch 3: Tunnels, Proxies, Docker, Security
    "cloudflare-tunnel-self-hosted-apps-setup-limits": ["cloudflare network security server edge", "home server firewall router ethernet cables"],
    "nginx-proxy-manager-vs-caddy-beginners": ["nginx caddy reverse proxy server config", "cloudflare network security server edge"],
    "tailscale-vs-wireguard-home-server-access": ["vpn wireguard tailscale network security", "home server firewall router ethernet cables"],
    "home-server-security-and-remote-access": ["home server firewall router ethernet cables", "vpn wireguard tailscale network security"],
    "how-to-secure-docker-ports-home-server": ["home server firewall router ethernet cables", "docker containers linux developer terminal"],
    "docker-compose-beginners-safe-template": ["docker containers linux developer terminal", "vps linux cloud server rack datacenter"],
    "docker-troubleshooting-for-homelabs": ["server logs debugging terminal screen", "docker containers linux developer terminal"],
    "docker-ufw-firewall-ubuntu-fix": ["home server firewall router ethernet cables", "docker containers linux developer terminal"],
    "how-many-docker-apps-4gb-ram-vps": ["vps linux cloud server rack datacenter", "docker containers linux developer terminal"],
    "wordpress-security-for-small-businesses": ["wordpress website security code laptop", "password manager encryption cybersecurity laptop"],

    # Batch 4: Coolify, Dokploy, InvoiceShelf, Paperless
    "coolify-4-2-security-update-checklist": ["coolify dokploy self hosted paas deployment", "wordpress website security code laptop", "vps linux cloud server rack datacenter"],
    "coolify-503-no-available-server-fix": ["server logs debugging terminal screen", "coolify dokploy self hosted paas deployment"],
    "coolify-server-crash-build": ["server logs debugging terminal screen", "vps linux cloud server rack datacenter"],
    "install-coolify-hostinger-vps": ["coolify dokploy self hosted paas deployment", "vps linux cloud server rack datacenter"],
    "migrate-vercel-to-coolify-nextjs": ["nextjs web developer coding monitor", "coolify dokploy self hosted paas deployment"],
    "install-dokploy-hetzner-ubuntu": ["coolify dokploy self hosted paas deployment", "vps linux cloud server rack datacenter"],
    "dokploy-0-31-build-secrets-leak-fix": ["password manager encryption cybersecurity laptop", "coolify dokploy self hosted paas deployment", "server logs debugging terminal screen"],
    "invoiceshelf-docker-compose": ["invoicing billing software laptop desk", "docker containers linux developer terminal"],
    "paperless-ngx-consumer-not-picking-up-files": ["digital document scanner paperless office", "nextcloud private cloud storage server"],

    # Batch 5: n8n Deployment & Troubleshooting
    "deploy-n8n-hetzner-coolify": ["n8n workflow automation dashboard laptop", "coolify dokploy self hosted paas deployment"],
    "self-hosted-n8n-backup-s3": ["server backup hard drives raid storage", "n8n workflow automation dashboard laptop"],
    "n8n-credentials-lost-after-restart": ["password manager encryption cybersecurity laptop", "n8n workflow automation dashboard laptop", "server logs debugging terminal screen"],
    "n8n-econnrefused-vs-timeout-fix": ["server logs debugging terminal screen", "n8n workflow automation dashboard laptop"],
    "n8n-google-oauth-token-expired-7-days": ["vpn wireguard tailscale network security", "n8n workflow automation dashboard laptop", "password manager encryption cybersecurity laptop"],
    "n8n-javascript-heap-out-of-memory-docker": ["server logs debugging terminal screen", "docker containers linux developer terminal", "vps linux cloud server rack datacenter"],
    "n8n-webhook-404-not-registered-fix": ["software architecture api webhook diagram screen", "n8n workflow automation dashboard laptop", "server logs debugging terminal screen"],
    "n8n-webhook-413-payload-too-large": ["cloudflare network security server edge", "nginx caddy reverse proxy server config", "software architecture api webhook diagram screen"],
    "n8n-webhook-524-timeout-cloudflare": ["cloudflare network security server edge", "software architecture api webhook diagram screen"],
    "n8n-webhook-duplicate": ["software architecture api webhook diagram screen", "n8n workflow automation dashboard laptop"],

    # Batch 6: n8n Workflows, Local AI, Automation
    "n8n-dataforseo-nocodb-keyword-workflow": ["n8n workflow automation dashboard laptop", "b2b sales crm analytics dashboard laptop"],
    "n8n-ollama-local-ai-workflow": ["local ai gpu workstation llm server", "n8n workflow automation dashboard laptop"],
    "n8n-pdf-invoice-extraction": ["digital document scanner paperless office", "invoicing billing software laptop desk"],
    "automate-client-onboarding-self-hosted": ["n8n workflow automation dashboard laptop", "customer discovery interview startup office"],
    "small-business-automation-without-code": ["n8n workflow automation dashboard laptop", "startup mvp product design wireframe laptop"],
    "self-hosted-ai-on-consumer-hardware": ["local ai gpu workstation llm server", "intel mini pc home server desk"],
    "ai-agents-vs-traditional-automation-businesses": ["artificial intelligence workflow automation code", "n8n workflow automation dashboard laptop"],
    "automate-business-workflows-ai-no-code-tools": ["artificial intelligence workflow automation code", "n8n workflow automation dashboard laptop"],
    "building-intelligent-ai-workflows-apis-webhooks": ["software architecture api webhook diagram screen", "artificial intelligence workflow automation code"],

    # Batch 7: AI Engineering, MCP, B2B AI, CRM
    "rag-llms-mcp-ai-agents-modern-ai-products": ["artificial intelligence workflow automation code", "local ai gpu workstation llm server"],
    "build-production-ready-ai-apps-full-stack": ["artificial intelligence workflow automation code", "software engineering team code review office"],
    "how-to-build-ai-powered-saas-product": ["nextjs web developer coding monitor", "artificial intelligence workflow automation code"],
    "automated-b2b-lead-generation-system-ai": ["b2b sales crm analytics dashboard laptop", "artificial intelligence workflow automation code"],
    "buying-signals-intent-data-high-quality-leads": ["b2b sales crm analytics dashboard laptop", "saas pricing analytics metrics dashboard laptop"],
    "clay-apollo-hubspot-n8n-gtm-engineering-stack": ["b2b sales crm analytics dashboard laptop", "n8n workflow automation dashboard laptop"],
    "integrate-ai-into-crm-systems-smarter-sales": ["b2b sales crm analytics dashboard laptop", "go to market growth strategy presentation office"],
    "mvp-to-production-software-real-world": ["software engineering team code review office", "vps linux cloud server rack datacenter"],
    "from-idea-to-mvp-market-ready-product": ["startup mvp product design wireframe laptop", "tech startup founders product strategy meeting"],

    # Batch 8: FDE Core
    "rise-of-forward-deployed-engineering-palantir-to-ai": ["forward deployed engineer factory industrial operations", "enterprise software engineers whiteboard collaboration"],
    "fde-business-model-ai-companies-billions": ["enterprise software engineers whiteboard collaboration", "forward deployed engineer factory industrial operations"],
    "fde-minded-full-stack-engineer": ["software engineering team code review office", "enterprise software engineers whiteboard collaboration"],
    "fde-minded-vs-conventional-full-stack": ["enterprise software engineers whiteboard collaboration", "software engineering team code review office"],
    "fde-vs-full-stack-vs-product-engineer": ["software engineering team code review office", "tech startup founders product strategy meeting"],
    "become-fde-minded-full-stack-engineer-roadmap": ["nextjs web developer coding monitor", "enterprise software engineers whiteboard collaboration"],
    "essential-technical-skills-tools-fde-full-stack": ["software engineering team code review office", "docker containers linux developer terminal"],
    "fde-capability-model": ["enterprise software engineers whiteboard collaboration", "go to market growth strategy presentation office"],
    "fde-readiness-assessment": ["software engineering team code review office", "customer discovery interview startup office"],
    "fde-skill-development": ["nextjs web developer coding monitor", "software engineering team code review office"],

    # Batch 9: FDE Delivery & Execution
    "beyond-coding-fde-solve-business-problems": ["forward deployed engineer factory industrial operations", "customer discovery interview startup office"],
    "fde-problem-solving-ambiguous-requests": ["enterprise software engineers whiteboard collaboration", "tech startup founders product strategy meeting"],
    "fde-responsibilities-delivery-lifecycle": ["software engineering team code review office", "forward deployed engineer factory industrial operations"],
    "t-shaped-fde-capability-plan": ["enterprise software engineers whiteboard collaboration", "software engineering team code review office"],
    "adapting-delivery-client-context": ["forward deployed engineer factory industrial operations", "customer discovery interview startup office"],
    "balancing-technical-quality-client-value": ["software engineering team code review office", "tech startup founders product strategy meeting"],
    "changing-requirements-responsibility": ["enterprise software engineers whiteboard collaboration", "customer discovery interview startup office"],
    "decisions-incomplete-information": ["tech startup founders product strategy meeting", "enterprise software engineers whiteboard collaboration"],
    "hypothesis-driven-client-investigation": ["customer discovery interview startup office", "enterprise software engineers whiteboard collaboration"],
    "separating-symptoms-requests-root-problems": ["server logs debugging terminal screen", "enterprise software engineers whiteboard collaboration"],

    # Batch 10: SaaS Strategy, GTM, Pricing, PMF
    "what-is-go-to-market-gtm-strategy-guide": ["go to market growth strategy presentation office", "tech startup founders product strategy meeting"],
    "how-to-launch-saas-product-gtm-plan": ["go to market growth strategy presentation office", "startup mvp product design wireframe laptop"],
    "scalable-gtm-strategy-ai-saas-startup": ["go to market growth strategy presentation office", "saas pricing analytics metrics dashboard laptop"],
    "scalable-sales-distribution-system-saas": ["b2b sales crm analytics dashboard laptop", "go to market growth strategy presentation office"],
    "how-to-find-ideal-customer-profile-icp": ["customer discovery interview startup office", "b2b sales crm analytics dashboard laptop"],
    "how-to-position-saas-product-competitive-market": ["tech startup founders product strategy meeting", "go to market growth strategy presentation office"],
    "product-market-fit-build-product-people-want": ["customer discovery interview startup office", "startup mvp product design wireframe laptop"],
    "saas-pricing-strategies-choose-pricing-model": ["saas pricing analytics metrics dashboard laptop", "invoicing billing software laptop desk"],
    "turn-early-users-into-paying-customers-saas": ["saas pricing analytics metrics dashboard laptop", "customer discovery interview startup office"],
    "validate-saas-business-idea-before-development": ["startup mvp product design wireframe laptop", "customer discovery interview startup office"],
}


class Registry:
    def __init__(self):
        self.lock = threading.Lock()
        self.used_urls: set[str] = set()
        self.used_norm: set[str] = set()
        self.used_sha: set[str] = set()
        self.used_dhash: list[int] = []

    @staticmethod
    def norm(url: str) -> str:
        p = urllib.parse.urlsplit(url.strip())
        return f"{p.scheme.lower()}://{p.netloc.lower()}{p.path}"

    def preload(self, url: str, sha: str | None, dhash: int | None):
        if not url:
            return
        with self.lock:
            self.used_urls.add(url)
            self.used_norm.add(self.norm(url))
            if sha:
                self.used_sha.add(sha)
            if isinstance(dhash, int) and dhash != 0:
                self.used_dhash.append(dhash)

    def is_used(self, url: str) -> bool:
        n = self.norm(url)
        with self.lock:
            return url in self.used_urls or n in self.used_norm

    def try_claim(self, url: str, sha: str, dhash: int) -> bool:
        n = self.norm(url)
        with self.lock:
            if url in self.used_urls or n in self.used_norm or sha in self.used_sha:
                return False
            if dhash != 0:
                for ex in self.used_dhash:
                    if bin(dhash ^ ex).count("1") <= 4:
                        return False
            self.used_urls.add(url)
            self.used_norm.add(n)
            self.used_sha.add(sha)
            if dhash != 0:
                self.used_dhash.append(dhash)
            return True


def is_bad(murl: str, purl: str, title: str) -> bool:
    if not murl or not murl.startswith("https://"):
        return True
    c = f"{murl} {purl} {title}".lower()
    if any(b in c for b in BAD_PATTERNS):
        return True
    path_low = urllib.parse.urlsplit(murl).path.lower()
    if any(path_low.endswith(ext) for ext in (".svg", ".gif", ".ico", ".avif", ".bmp", ".tiff")):
        return True
    if "watermark" in c or "ai-generated" in c:
        return True
    return False


def infer_license(murl: str, purl: str) -> str:
    c = f"{murl} {purl}".lower()
    if "unsplash.com" in c:
        return "Unsplash License"
    if "pexels.com" in c:
        return "Pexels License"
    if "pixabay.com" in c:
        return "Pixabay License"
    if "wikimedia.org" in c or "wikipedia.org" in c:
        return "Wikimedia Commons"
    if "flickr.com" in c or "staticflickr.com" in c:
        return "Creative Commons (Flickr)"
    return "Editorial Web Source (Bing Image Search)"


def get_dims(path: str) -> tuple[int, int]:
    res = subprocess.run(
        ["sips", "-g", "pixelWidth", "-g", "pixelHeight", path],
        capture_output=True, text=True, timeout=8
    )
    w = h = 0
    for line in res.stdout.splitlines():
        if "pixelWidth:" in line:
            w = int(line.split(":")[-1].strip())
        elif "pixelHeight:" in line:
            h = int(line.split(":")[-1].strip())
    return w, h


def compute_dhash(path: str, tmp: str) -> int:
    bmp = os.path.join(tmp, "t.bmp")
    subprocess.run(
        ["sips", "-z", "8", "9", "-s", "format", "bmp", path, "--out", bmp],
        capture_output=True, timeout=8
    )
    if not os.path.exists(bmp):
        return 0
    data = Path(bmp).read_bytes()
    off = int.from_bytes(data[10:14], "little")
    bpp = int.from_bytes(data[28:30], "little")
    if bpp not in (24, 32):
        return 0
    rb = ((9 * bpp + 31) // 32) * 4
    vals = []
    for y in range(8):
        rs = off + y * rb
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


def validate_one(cand: dict, min_w: int, min_h: int) -> dict | None:
    murl = cand.get("murl", "").strip()
    purl = cand.get("purl", "").strip()
    t = cand.get("t", "").strip()
    if is_bad(murl, purl, t):
        return None
    try:
        req = urllib.request.Request(murl, headers=IMG_HEADERS)
        with urllib.request.urlopen(req, timeout=8, context=SSL_CTX) as resp:
            if resp.status != 200:
                return None
            ct = (resp.headers.get("Content-Type") or "").lower()
            if not ct.startswith("image/") or "svg" in ct or "gif" in ct:
                return None
            raw = resp.read(10 * 1024 * 1024)
        if len(raw) < 25_000:
            return None
    except Exception:
        return None

    sha = hashlib.sha256(raw).hexdigest()
    with tempfile.TemporaryDirectory() as tmp:
        sp = os.path.join(tmp, "i.img")
        Path(sp).write_bytes(raw)
        try:
            w, h = get_dims(sp)
        except Exception:
            return None
        if w < min_w or h < min_h or w <= h:
            return None
        ratio = w / h
        if ratio < 1.25 or ratio > 2.5:
            return None
        dh = compute_dhash(sp, tmp)
    return {
        "image_url": murl,
        "source_url": purl,
        "title": t,
        "license": infer_license(murl, purl),
        "width": w,
        "height": h,
        "sha256": sha,
        "dhash": dh,
        "used_query": cand.get("query", ""),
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
        tm = re.search(r"<title>([^<]+)</title>", t)
        title = html_mod.unescape(tm.group(1).replace(" | Think Tech Daily", "").strip()) if tm else slug
        hm = re.search(r'<figure class="article-hero-figure".*?<img[^>]+alt="([^"]*)"(?:.*?<figcaption>(.*?)</figcaption>)?', t, re.S)
        halt = html_mod.unescape(hm.group(1)) if hm else title
        hcap = html_mod.unescape(re.sub(r"<[^>]+>", "", hm.group(2)).strip()) if (hm and hm.group(2)) else halt
        slots.append({"slug": slug, "role": "hero", "title": title, "alt": halt, "caption": hcap})
        pm = re.search(r'<div class="article-prose"[^>]*>(.*?)<div class="article-tags">', t, re.S)
        prose = pm.group(1) if pm else ""
        for idx, fig in enumerate(re.findall(r'<figure class="article-inline-figure">(.*?)</figure>', prose, re.S), 1):
            am = re.search(r'alt="([^"]*)"', fig)
            cm = re.search(r'<figcaption>(.*?)</figcaption>', fig, re.S)
            slots.append({
                "slug": slug, "role": f"inline_{idx}", "title": title,
                "alt": html_mod.unescape(am.group(1)) if am else title,
                "caption": html_mod.unescape(re.sub(r"<[^>]+>", "", cm.group(1)).strip()) if cm else title,
            })
    return slots


def main():
    raw_buckets: dict[str, list[dict]] = json.loads(CANDS_FILE.read_text(encoding="utf-8"))
    reg = Registry()
    if EXISTING_CP.exists():
        for line in EXISTING_CP.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            r = json.loads(line)
            if r.get("image_url"):
                reg.preload(r["image_url"], r.get("sha256"), r.get("dhash"))
    print(f"Preloaded {len(reg.used_urls)} existing site URLs into dedupe registry.")

    # Deduplicate raw candidates and validate all of them once (no Referer!)
    unique_cands: list[tuple[str, dict]] = []
    seen_murl = set()
    for q, items in raw_buckets.items():
        for it in items:
            u = (it.get("murl") or "").strip()
            if not u or u in seen_murl or reg.is_used(u):
                continue
            seen_murl.add(u)
            unique_cands.append((q, {**it, "query": q}))

    print(f"Validating {len(unique_cands)} unique Bing browser candidates with no Referer...")
    validated_by_q: dict[str, list[dict]] = {q: [] for q in raw_buckets}

    def _job(pair):
        q, cand = pair
        res = validate_one(cand, 800, 450)
        return (q, res)

    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
        for q, res in pool.map(_job, unique_cands):
            if res is not None:
                validated_by_q[q].append(res)

    # Sort each bucket: permissive hosts first, then larger resolution first
    for q in validated_by_q:
        validated_by_q[q].sort(key=lambda r: (
            0 if any(p in (r["image_url"] + r["source_url"]).lower() for p in PERMISSIVE_DOMAINS) else 1,
            -r["width"]
        ))
        print(f"  Bucket {q!r}: {len(validated_by_q[q])} validated direct images")

    slots = collect_slots()
    # Assign HEROES first so every article gets the best >=1200x675 image in its primary topic bucket
    heroes = [s for s in slots if s["role"] == "hero"]
    inlines = [s for s in slots if s["role"] != "hero"]

    assigned: dict[str, dict] = {}
    missing = []

    def assign(slot: dict, min_w: int, min_h: int):
        buckets = SLUG_BUCKETS.get(slot["slug"], [])
        for bq in buckets:
            for c in validated_by_q.get(bq, []):
                if c["width"] < min_w or c["height"] < min_h:
                    continue
                if reg.try_claim(c["image_url"], c["sha256"], c["dhash"]):
                    assigned[f"{slot['slug']}::{slot['role']}"] = {
                        "slug": slot["slug"],
                        "role": slot["role"],
                        "image_url": c["image_url"],
                        "source_url": c["source_url"],
                        "license": c["license"],
                        "width": c["width"],
                        "height": c["height"],
                        "used_query": c["used_query"],
                        "alt_text": slot["alt"],
                        "image_title": c["title"] or f"{slot['title']} — Featured Image",
                        "caption": slot["caption"],
                        "sha256": c["sha256"],
                        "dhash": c["dhash"],
                        "status": "Success",
                    }
                    return True
        missing.append(f"{slot['slug']}::{slot['role']} (buckets={buckets})")
        return False

    for s in heroes:
        assign(s, 1200, 675)
    for s in inlines:
        assign(s, 800, 450)

    by_slug: dict[str, dict] = {}
    for s in slots:
        slug = s["slug"]
        by_slug.setdefault(slug, {"slug": slug, "title": s["title"], "hero": None, "inlines": []})
        rec = assigned.get(f"{slug}::{s['role']}")
        if s["role"] == "hero":
            by_slug[slug]["hero"] = rec
        elif rec is not None:
            by_slug[slug]["inlines"].append(rec)

    hero_ok = sum(1 for v in by_slug.values() if v["hero"])
    inline_ok = sum(len(v["inlines"]) for v in by_slug.values())
    OUT_JSON.write_text(json.dumps({
        "total_articles": len(by_slug),
        "hero_success": hero_ok,
        "hero_total": len(heroes),
        "inline_success": inline_ok,
        "inline_total": len(inlines),
        "missing": missing,
        "articles": by_slug,
    }, indent=2), encoding="utf-8")

    print(f"\nDONE -> Heroes: {hero_ok}/{len(heroes)} | Inlines: {inline_ok}/{len(inlines)} | Missing: {len(missing)}")
    for m in missing[:25]:
        print("  MISS:", m)


if __name__ == "__main__":
    main()
