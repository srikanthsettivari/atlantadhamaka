"""Refresh YouTube Shorts + Instagram reels into data/feeds.json.

Google reviews are shown on the site via the Elfsight embed (no API keys).
"""
import html
import json
import re
import subprocess
import time
import unicodedata
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime
from pathlib import Path
from typing import Callable, Optional, TypeVar

T = TypeVar("T")

ROOT = Path(__file__).resolve().parents[1]
FEEDS = ROOT / "data" / "feeds.json"
REELS_DIR = ROOT / "images" / "instagram" / "reels"
LOG = ROOT / "data" / "update.log"
EDGE_CANDIDATES = [
    Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"),
    Path(r"C:\Program Files\Microsoft\Edge\Application\msedge.exe"),
]
YT_FEED = "https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH7zGHhmGlkoaEtG-ShNotfQ"
REELS_URL = "https://www.instagram.com/atlanta_dhamaka_events/reels/"
ATOM = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}


def log(message: str) -> None:
    line = datetime.now().astimezone().strftime("%Y-%m-%d %H:%M:%S %z") + " " + message
    LOG.parent.mkdir(parents=True, exist_ok=True)
    with LOG.open("a", encoding="utf-8") as handle:
        handle.write(line + "\n")
    print(line)


def with_retries(fn: Callable[[], T], label: str, attempts: int = 10, delay_seconds: float = 3.0) -> T:
    last: Optional[Exception] = None
    for i in range(1, attempts + 1):
        try:
            return fn()
        except Exception as error:  # noqa: BLE001
            last = error
            log(f"{label} attempt {i}/{attempts} failed: {error}")
            if i < attempts:
                time.sleep(delay_seconds)
    raise last if last else RuntimeError(f"{label} failed")


def card_title(title: str) -> str:
    text = re.sub(r"@\s*AtlantaDhamaka", " ", title, flags=re.I)
    text = re.sub(r"to book ur events with us", "", text, flags=re.I)
    text = re.sub(r"943[\s\-]*238[\s\-]*5942", "", text)
    text = "".join(ch for ch in text if unicodedata.category(ch) not in {"So", "Sk", "Cf"})
    text = " ".join(text.split()).strip(" -")
    return text or title


def latest_shorts():
    req = urllib.request.Request(YT_FEED, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as response:
        root = ET.fromstring(response.read())
    shorts = []
    for entry in root.findall("a:entry", ATOM):
        video_id = entry.find("yt:videoId", ATOM).text
        title = card_title(entry.find("a:title", ATOM).text)
        published = entry.find("a:published", ATOM).text
        shorts.append({"id": video_id, "title": title, "published": published})
        if len(shorts) == 8:
            break
    if len(shorts) < 1:
        raise RuntimeError(f"YouTube feed returned {len(shorts)} shorts")
    return shorts


def edge_path() -> Path:
    for path in EDGE_CANDIDATES:
        if path.exists():
            return path
    raise RuntimeError("Microsoft Edge not found for Instagram scrape")


def latest_reels():
    edge = edge_path()
    proc = subprocess.run(
        [
            str(edge),
            "--headless",
            "--disable-gpu",
            "--virtual-time-budget=25000",
            "--dump-dom",
            REELS_URL,
        ],
        capture_output=True,
        timeout=90,
        check=False,
    )
    page = proc.stdout.decode("utf-8", "replace")
    if "/atlanta_dhamaka_events/reel/" not in page:
        raise RuntimeError("Instagram reels page did not include this account's reels")
    found = []
    seen = set()
    pattern = re.compile(
        r'href="/atlanta_dhamaka_events/reel/([A-Za-z0-9_-]+)/".{0,1500}?background-image:\s*url\(&quot;(.*?)&quot;',
        re.S,
    )
    for reel_id, src in pattern.findall(page):
        if reel_id in seen:
            continue
        seen.add(reel_id)
        found.append({"id": reel_id, "src": html.unescape(src)})
        if len(found) == 8:
            break
    if len(found) < 1:
        for reel_id in re.findall(r"/atlanta_dhamaka_events/reel/([A-Za-z0-9_-]+)/", page):
            if reel_id in seen:
                continue
            seen.add(reel_id)
            found.append({"id": reel_id, "src": ""})
            if len(found) == 8:
                break
    if len(found) < 1:
        raise RuntimeError(f"Instagram page listed {len(found)} reels")
    stats = None
    match = re.search(r"([\d,]+) Followers, ([\d,]+) Following, ([\d,]+) Posts", page)
    if match:
        stats = {"followers": match.group(1), "following": match.group(2), "posts": match.group(3)}
    return found, stats


def save_thumbnail(reel_id: str, src: str) -> None:
    if not src:
        raise RuntimeError("no thumbnail URL")
    dest = REELS_DIR / f"{reel_id}.jpg"
    req = urllib.request.Request(
        src,
        headers={"User-Agent": "Mozilla/5.0", "Referer": "https://www.instagram.com/"},
    )
    with urllib.request.urlopen(req, timeout=30) as response:
        data = response.read()
    if len(data) < 1000:
        raise RuntimeError("thumbnail too small")
    dest.write_bytes(data)


def main() -> None:
    feeds = {
        "updated": None,
        "instagram": {"followers": "0", "following": "0", "posts": "0"},
        "shorts": [],
        "reels": [],
    }
    if FEEDS.exists():
        feeds.update(json.loads(FEEDS.read_text(encoding="utf-8")))

    previous_alts = {
        reel["id"]: reel.get("alt", "Atlanta Dhamaka Events reel")
        for reel in feeds.get("reels", [])
        if reel.get("id")
    }

    try:
        feeds["shorts"] = latest_shorts()
        log("youtube " + ", ".join(item["id"] for item in feeds["shorts"]))
    except Exception as error:
        log("youtube kept previous: " + str(error))

    try:
        def fetch_instagram_bundle():
            found, stats = latest_reels()
            REELS_DIR.mkdir(parents=True, exist_ok=True)
            reels = []
            for item in found:
                try:
                    save_thumbnail(item["id"], item["src"])
                except Exception as error:
                    if not (REELS_DIR / f"{item['id']}.jpg").exists():
                        log(f"instagram skip {item['id']}: {error}")
                        continue
                    log(f"instagram kept existing thumbnail for {item['id']}")
                reels.append(
                    {
                        "id": item["id"],
                        "alt": previous_alts.get(item["id"], "Atlanta Dhamaka Events reel"),
                    }
                )
            if not reels:
                raise RuntimeError("no reels with thumbnails")
            return reels, stats

        reels, stats = with_retries(fetch_instagram_bundle, "instagram")
        feeds["reels"] = reels
        if stats:
            feeds["instagram"] = stats
        log("instagram " + ", ".join(item["id"] for item in reels))
    except Exception as error:
        log("instagram kept previous: " + str(error))

    feeds.pop("google", None)
    feeds["updated"] = datetime.now().astimezone().isoformat(timespec="seconds")
    FEEDS.parent.mkdir(parents=True, exist_ok=True)
    FEEDS.write_text(json.dumps(feeds, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    log("feeds saved")
    print(f"shorts={len(feeds.get('shorts', []))} reels={len(feeds.get('reels', []))}")


if __name__ == "__main__":
    main()
