#!/usr/bin/env python3
"""Bulk Bing Image Search, validation, deduplication, and WebP optimization pipeline."""

from __future__ import annotations

import argparse
import concurrent.futures
import csv
import hashlib
import html as html_mod
import json
import os
import random
import re
import subprocess
import tempfile
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path("/Users/wasee/Desktop/Wasee/Think-tech-Main")
QUERIES_FILE = ROOT / "scripts/articles_queries.json"
CHECKPOINT_FILE = ROOT / "scripts/checkpoint.jsonl"
OUTPUT_DIR = ROOT / "assets/images"
DELIVERABLES_DIR = ROOT / "deliverables"

BAD_DOMAINS = (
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
    "pixabay.com", "upload.wikimedia.org", "commons.wikimedia.org",
    "live.staticflickr.com", "flickr.com", "nasa.gov", "nist.gov", "nih.gov",
    "energy.gov", "cern.ch", "esa.int",
)

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
    "Cookie": "SRCHHPGUSR=SRCHLANG=en&ADLT=MODERATE&NRSLT=50;",
}


class Registry:
    def __init__(self):
        self.lock = threading.Lock()
        self.used_urls = set()
        self.used_norm_urls = set()
        self.used_hashes = set()
        self.used_dhashes = set()
        self.duplicate_events = []

    @staticmethod
    def normalize_url(url: str) -> str:
        p = urllib.parse.urlsplit(url.strip())
        return f"{p.scheme.lower()}://{p.netloc.lower()}{p.path}"

    def is_url_used(self, url: str) -> bool:
        norm = self.normalize_url(url)
        with self.lock:
            return url in self.used_urls or norm in self.used_norm_urls

    def try_claim(self, article_id: int, url: str, sha256: str, dhash: int) -> tuple[bool, str]:
        norm = self.normalize_url(url)
        with self.lock:
            if url in self.used_urls or norm in self.used_norm_urls:
                self.duplicate_events.append((article_id, "url_duplicate", url))
                return False, "url_duplicate"
            if sha256 in self.used_hashes:
                self.duplicate_events.append((article_id, "sha256_duplicate", url))
                return False, "sha256_duplicate"
            # Check perceptual dHash Hamming distance <= 4
            for existing in self.used_dhashes:
                if bin(dhash ^ existing).count("1") <= 4:
                    self.duplicate_events.append((article_id, "visual_dhash_duplicate", url))
                    return False, "visual_dhash_duplicate"
            self.used_urls.add(url)
            self.used_norm_urls.add(norm)
            self.used_hashes.add(sha256)
            self.used_dhashes.add(dhash)
            return True, "ok"

    def preload(self, url: str, sha256: str, dhash: int):
        if not url:
            return
        norm = self.normalize_url(url)
        with self.lock:
            self.used_urls.add(url)
            self.used_norm_urls.add(norm)
            if sha256:
                self.used_hashes.add(sha256)
            if dhash is not None:
                self.used_dhashes.add(dhash)


def bing_search(query: str, license_filter: bool = True, first: int = 1) -> list[dict]:
    q_enc = urllib.parse.quote(query)
    qft = "+filterui:imagesize-wallpaper+filterui:aspect-wide+filterui:photo-photo"
    if license_filter:
        qft = "+filterui:license-L2_L3_L4_L5_L6_L7" + qft
    url = (
        f"https://www.bing.com/images/async?q={q_enc}&first={first}&count=35"
        f"&qft={qft}&setlang=en&cc=US"
    )
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=15) as resp:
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


def is_bad_candidate(murl: str, purl: str, title: str) -> bool:
    combined = f"{murl} {purl} {title}".lower()
    if any(b in combined for b in BAD_DOMAINS):
        return True
    if any(ext in murl.lower() for ext in (".svg", ".gif", ".ico", ".avif")):
        return True
    if "watermark" in combined or "ai-generated" in combined or "ai generated" in combined:
        return True
    return False


def infer_license(murl: str, purl: str, used_cc_filter: bool) -> str:
    combined = f"{murl} {purl}".lower()
    if "unsplash.com" in combined:
        return "Unsplash License (Free to use)"
    if "pexels.com" in combined:
        return "Pexels License (Free to use)"
    if "pixabay.com" in combined:
        return "Pixabay License (Free to use)"
    if "wikimedia.org" in combined or "wikipedia.org" in combined:
        return "Wikimedia Commons (CC / Public Domain)"
    if "flickr.com" in combined or "staticflickr.com" in combined:
        return "Creative Commons (Flickr)"
    if any(g in combined for g in (".gov", "nasa.gov", "nist.gov", "nih.gov")):
        return "Public Domain (US Government)"
    if used_cc_filter:
        return "Creative Commons / Public Domain (Bing License Filter)"
    return "Editorial Web Source (Verify Attribution)"


def get_image_dims_sips(path: str) -> tuple[int, int]:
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


def compute_dhash_sips(path: str, tmp_dir: str) -> int:
    bmp_path = os.path.join(tmp_dir, "tiny.bmp")
    subprocess.run(
        ["sips", "-z", "8", "9", "-s", "format", "bmp", path, "--out", bmp_path],
        capture_output=True, timeout=10
    )
    data = Path(bmp_path).read_bytes()
    # BMP pixel offset is at bytes 10..14 (little endian)
    offset = int.from_bytes(data[10:14], "little")
    bpp = int.from_bytes(data[28:30], "little")
    row_bytes = ((9 * bpp + 31) // 32) * 4
    vals = []
    for y in range(8):
        row_start = offset + y * row_bytes
        for x in range(9):
            px = row_start + x * (bpp // 8)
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


def convert_to_16_9_webp(src_path: str, w: int, h: int, dst_webp: Path, tmp_dir: str) -> tuple[int, int]:
    # Crop to 16:9 without upscaling
    target_ratio = 16.0 / 9.0
    cur_ratio = w / h
    if cur_ratio > target_ratio:
        crop_h = h
        crop_w = int(round(h * target_ratio))
    else:
        crop_w = w
        crop_h = int(round(w / target_ratio))

    if crop_w >= 1920 and crop_h >= 1080:
        out_w, out_h = 1920, 1080
    else:
        out_w = crop_w - (crop_w % 2)
        out_h = int(round(out_w / target_ratio))
        out_h -= (out_h % 2)

    cropped_png = os.path.join(tmp_dir, "cropped.png")
    subprocess.run(
        ["sips", "-c", str(crop_h), str(crop_w), src_path, "--out", cropped_png],
        capture_output=True, check=True, timeout=15
    )
    subprocess.run(
        ["sips", "-z", str(out_h), str(out_w), cropped_png, "--out", cropped_png],
        capture_output=True, check=True, timeout=15
    )
    subprocess.run(
        ["cwebp", "-quiet", "-q", "82", "-m", "4", cropped_png, "-o", str(dst_webp)],
        capture_output=True, check=True, timeout=20
    )
    return out_w, out_h


def download_and_validate(
    article: dict,
    candidates: list[dict],
    used_cc_filter: bool,
    registry: Registry,
) -> dict | None:
    for d in candidates:
        murl = d.get("murl", "").strip()
        purl = d.get("purl", "").strip()
        img_title = d.get("t", "").strip()
        if not murl or is_bad_candidate(murl, purl, img_title):
            continue
        if registry.is_url_used(murl):
            continue

        try:
            req = urllib.request.Request(
                murl,
                headers={
                    "User-Agent": HEADERS["User-Agent"],
                    "Accept": "image/avif,image/webp,image/apng,image/jpeg,image/png,*/*;q=0.8",
                    "Referer": purl or "https://www.bing.com/",
                },
            )
            with urllib.request.urlopen(req, timeout=12) as resp:
                ctype = (resp.headers.get("Content-Type") or "").lower()
                if ctype and not ctype.startswith("image/"):
                    continue
                if "svg" in ctype or "gif" in ctype:
                    continue
                raw = resp.read(15 * 1024 * 1024)
            if len(raw) < 25_000:
                continue
        except Exception:
            continue

        sha256 = hashlib.sha256(raw).hexdigest()
        with tempfile.TemporaryDirectory() as tmp_dir:
            src_path = os.path.join(tmp_dir, "src.img")
            Path(src_path).write_bytes(raw)
            try:
                w, h = get_image_dims_sips(src_path)
            except Exception:
                continue

            if w < 1200 or h < 675 or w <= h:
                continue
            ratio = w / h
            if ratio < 1.3 or ratio > 2.4:
                continue

            try:
                dhash = compute_dhash_sips(src_path, tmp_dir)
            except Exception:
                dhash = 0

            claimed, _ = registry.try_claim(article["id"], murl, sha256, dhash)
            if not claimed:
                continue

            dst_webp = OUTPUT_DIR / article["filename"]
            try:
                out_w, out_h = convert_to_16_9_webp(src_path, w, h, dst_webp, tmp_dir)
            except Exception:
                continue

            lic = infer_license(murl, purl, used_cc_filter)
            return {
                "id": article["id"],
                "pillar": article["pillar"],
                "cluster": article["cluster"],
                "title": article["title"],
                "query": article["query"],
                "image_url": murl,
                "source_url": purl,
                "filename": article["filename"],
                "alt_text": article["alt_text"],
                "image_title": f"{article['title']} — Featured Image",
                "caption": f"{article['alt_text']}.",
                "resolution": f"{out_w}x{out_h}",
                "source_resolution": f"{w}x{h}",
                "license": lic,
                "status": "Success",
                "sha256": sha256,
                "dhash": dhash,
            }
    return None


def process_article(article: dict, registry: Registry) -> dict:
    time.sleep(random.uniform(0.05, 0.20))

    # Tier 1: Primary query with CC/PD license filter
    # Tier 2: Fallback query with CC/PD license filter
    # Tier 3: Alt query with CC/PD license filter
    # Tier 4: Primary query without license filter (still filtering stock/watermarks)
    # Tier 5: Fallback query without license filter (page 1 & 2)
    attempts = [
        (article["query"], True, 1),
        (article["query"], False, 1),
        (article["fallback_query"], True, 1),
        (article["fallback_query"], False, 36),
        (article["alt_query"], False, 1),
    ]

    for q, lic_filter, first in attempts:
        candidates = bing_search(q, license_filter=lic_filter, first=first)
        if not candidates:
            continue
        # Prioritize permissive domains first
        candidates.sort(
            key=lambda d: 0 if any(
                p in (d.get("murl", "") + d.get("purl", "")).lower()
                for p in PERMISSIVE_DOMAINS
            ) else 1
        )
        res = download_and_validate(article, candidates, lic_filter, registry)
        if res is not None:
            res["used_query"] = q
            return res

    return {
        "id": article["id"],
        "pillar": article["pillar"],
        "cluster": article["cluster"],
        "title": article["title"],
        "query": article["query"],
        "image_url": "",
        "source_url": "",
        "filename": article["filename"],
        "alt_text": article["alt_text"],
        "image_title": f"{article['title']} — Featured Image",
        "caption": "",
        "resolution": "",
        "source_resolution": "",
        "license": "",
        "status": "Needs Review",
        "sha256": "",
        "dhash": 0,
        "used_query": article["query"],
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--workers", type=int, default=6)
    parser.add_argument("--limit", type=int, default=0)
    args = parser.parse_args()

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    DELIVERABLES_DIR.mkdir(parents=True, exist_ok=True)

    articles = json.loads(QUERIES_FILE.read_text(encoding="utf-8"))
    if args.limit > 0:
        articles = articles[: args.limit]

    registry = Registry()
    completed = {}
    if CHECKPOINT_FILE.exists():
        for line in CHECKPOINT_FILE.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            rec = json.loads(line)
            if rec.get("status") == "Success" and (OUTPUT_DIR / rec["filename"]).exists():
                completed[rec["id"]] = rec
                registry.preload(rec["image_url"], rec.get("sha256", ""), rec.get("dhash"))

    todo = [a for a in articles if a["id"] not in completed]
    print(f"Total target: {len(articles)} | Already completed: {len(completed)} | Remaining: {len(todo)}")

    cp_lock = threading.Lock()
    done_count = len(completed)
    success_count = sum(1 for r in completed.values() if r["status"] == "Success")

    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        futures = {pool.submit(process_article, a, registry): a["id"] for a in todo}
        for fut in concurrent.futures.as_completed(futures):
            rec = fut.result()
            with cp_lock:
                with CHECKPOINT_FILE.open("a", encoding="utf-8") as f:
                    f.write(json.dumps(rec) + "\n")
                completed[rec["id"]] = rec
                done_count += 1
                if rec["status"] == "Success":
                    success_count += 1
                if done_count % 25 == 0 or done_count == len(articles):
                    print(f"Progress: {done_count}/{len(articles)} | Success: {success_count} | Dupes skipped: {len(registry.duplicate_events)}")


if __name__ == "__main__":
    main()
