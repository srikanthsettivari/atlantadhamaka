"""Refresh YouTube Shorts, Instagram reels, and Google reviews into data/feeds.json."""
import html
import json
import re
import subprocess
import unicodedata
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FEEDS = ROOT / "data" / "feeds.json"
REELS_DIR = ROOT / "images" / "instagram" / "reels"
LOG = ROOT / "data" / "update.log"
CONFIG = ROOT / "cron" / "config.php"
GOOGLE_MAPS_URL = (
    "https://www.google.com/maps/place/Atlanta+Dhamaka+Events/@33.9428254,-84.24944,17z/"
    "data=!4m8!3m7!1s0x88f59b913f3a10d3:0x1b989d77c5ed5214!8m2!3d33.9428254!4d-84.24944"
    "!9m1!1b1!16s%2Fg%2F11ynwrn099"
)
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


def load_php_config() -> dict:
    if not CONFIG.exists():
        return {}
    text = CONFIG.read_text(encoding="utf-8")
    out = {}
    for key in ("google_places_api_key", "google_place_id"):
        match = re.search(rf'"{key}"\s*=>\s*"([^"]*)"', text)
        if match:
            out[key] = match.group(1)
    return out


def latest_google_reviews() -> dict:
    cfg = load_php_config()
    api_key = (cfg.get("google_places_api_key") or "").strip()
    place_id = (cfg.get("google_place_id") or "").strip()
    if not api_key or api_key.startswith("PASTE_"):
        raise RuntimeError("google_places_api_key missing in cron/config.php")
    if not place_id or place_id.startswith("PASTE_"):
        raise RuntimeError("google_place_id missing in cron/config.php")
    query = urllib.parse.urlencode(
        {
            "place_id": place_id,
            "fields": "name,rating,user_ratings_total,reviews,url",
            "reviews_sort": "newest",
            "key": api_key,
        }
    )
    url = "https://maps.googleapis.com/maps/api/place/details/json?" + query
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as response:
        data = json.loads(response.read().decode("utf-8"))
    if data.get("status") != "OK":
        raise RuntimeError("Places API " + str(data.get("status")) + ": " + str(data.get("error_message", "")))
    result = data.get("result") or {}
    reviews = []
    for item in result.get("reviews") or []:
        author = (item.get("author_name") or "").strip()
        text = (item.get("text") or "").strip()
        if not author or not text:
            continue
        rating = int(round(float(item.get("rating") or 5)))
        rating = max(1, min(5, rating))
        reviews.append(
            {
                "author": author,
                "text": text,
                "rating": rating,
                "time": item.get("relative_time_description") or "",
                "photo": item.get("profile_photo_url") or "",
            }
        )
    if not reviews:
        raise RuntimeError("Places API returned 0 reviews")
    return {
        "rating": round(float(result["rating"]), 1) if "rating" in result else None,
        "count": int(result["user_ratings_total"]) if "user_ratings_total" in result else len(reviews),
        "url": result.get("url") or GOOGLE_MAPS_URL,
        "reviews": reviews,
    }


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
        "google": {"rating": None, "count": None, "url": GOOGLE_MAPS_URL, "reviews": []},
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
        feeds["reels"] = reels
        if stats:
            feeds["instagram"] = stats
        log("instagram " + ", ".join(item["id"] for item in reels))
    except Exception as error:
        log("instagram kept previous: " + str(error))

    try:
        feeds["google"] = latest_google_reviews()
        log(
            "google "
            + str(feeds["google"].get("rating"))
            + "/"
            + str(feeds["google"].get("count"))
            + " reviews="
            + str(len(feeds["google"].get("reviews") or []))
        )
    except Exception as error:
        log("google kept previous: " + str(error))
        feeds.setdefault("google", {})
        feeds["google"].setdefault("url", GOOGLE_MAPS_URL)

    feeds["updated"] = datetime.now().astimezone().isoformat(timespec="seconds")
    FEEDS.parent.mkdir(parents=True, exist_ok=True)
    FEEDS.write_text(json.dumps(feeds, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    log("feeds saved")
    print(
        f"shorts={len(feeds.get('shorts', []))} "
        f"reels={len(feeds.get('reels', []))} "
        f"google={len((feeds.get('google') or {}).get('reviews') or [])}"
    )


if __name__ == "__main__":
    main()
