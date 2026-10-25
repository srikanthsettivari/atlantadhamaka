<?php
/**
 * Pulls latest YouTube Shorts, Instagram reels, and Google reviews into
 * data/feeds.json (plus reel thumbnails under images/instagram/reels/).
 *
 * cPanel Cron (every 3 hours):
 *   0 */3 * * * /usr/local/bin/php /home/USER/public_html/cron/refresh-feeds.php
 *
 * YouTube: public Atom feed (no key).
 * Instagram: best-effort scrape (keeps previous if blocked).
 * Google reviews: Places API — copy cron/config.sample.php to config.php
 * and set google_places_api_key + google_place_id.
 */

declare(strict_types=1);

$root = dirname(__DIR__);
$dataDir = $root . "/data";
$feedsFile = $dataDir . "/feeds.json";
$reelsDir = $root . "/images/instagram/reels";
$logFile = $dataDir . "/update.log";
$configFile = __DIR__ . "/config.php";

$ytFeed = "https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH7zGHhmGlkoaEtG-ShNotfQ";
$igUser = "atlanta_dhamaka_events";
$igReelsUrl = "https://www.instagram.com/" . $igUser . "/reels/";
$googleMapsUrl = "https://www.google.com/maps/place/Atlanta+Dhamaka+Events/@33.9428254,-84.24944,17z/data=!4m8!3m7!1s0x88f59b913f3a10d3:0x1b989d77c5ed5214!8m2!3d33.9428254!4d-84.24944!9m1!1b1!16s%2Fg%2F11ynwrn099";

$config = [];
if (is_file($configFile)) {
  $loaded = require $configFile;
  if (is_array($loaded)) {
    $config = $loaded;
  }
}

if (!is_dir($dataDir) && !mkdir($dataDir, 0755, true)) {
  fwrite(STDERR, "Cannot create data/\n");
  exit(1);
}
if (!is_dir($reelsDir) && !mkdir($reelsDir, 0755, true)) {
  fwrite(STDERR, "Cannot create images/instagram/reels/\n");
  exit(1);
}

function log_line(string $message): void
{
  global $logFile;
  $line = date("Y-m-d H:i:s O") . " " . $message . "\n";
  file_put_contents($logFile, $line, FILE_APPEND);
  fwrite(STDOUT, $line);
}

function http_get(string $url, array $headers = []): array
{
  $ch = curl_init($url);
  $default = [
    "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
    "Accept-Language: en-US,en;q=0.9",
  ];
  curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_TIMEOUT => 45,
    CURLOPT_HTTPHEADER => array_merge($default, $headers),
  ]);
  $body = curl_exec($ch);
  $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
  $error = curl_error($ch);
  curl_close($ch);
  if ($body === false) {
    throw new RuntimeException("HTTP failed: " . $error);
  }
  return [$status, $body];
}

function card_title(string $title): string
{
  $text = preg_replace('/@\s*AtlantaDhamaka/iu', " ", $title);
  $text = preg_replace('/to book ur events with us/iu', "", $text);
  $text = preg_replace('/943[\s\-]*238[\s\-]*5942/', "", $text);
  $text = preg_replace('/[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}]/u', "", $text);
  $text = preg_replace('/\s+/u', " ", $text);
  $text = trim($text, " -");
  return $text !== "" ? $text : $title;
}

function load_feeds(string $path): array
{
  $defaults = [
    "updated" => null,
    "instagram" => ["followers" => "0", "following" => "0", "posts" => "0"],
    "shorts" => [],
    "reels" => [],
    "google" => [
      "rating" => null,
      "count" => null,
      "url" => "",
      "reviews" => [],
    ],
  ];
  if (!is_file($path)) {
    return $defaults;
  }
  $json = json_decode((string) file_get_contents($path), true);
  if (!is_array($json)) {
    return $defaults;
  }
  return array_merge($defaults, $json);
}

function fetch_shorts(string $ytFeed): array
{
  [$status, $xml] = http_get($ytFeed);
  if ($status !== 200) {
    throw new RuntimeException("YouTube feed HTTP " . $status);
  }
  $shorts = [];
  if (!preg_match_all('/<entry>(.*?)<\/entry>/s', $xml, $entries)) {
    throw new RuntimeException("YouTube feed had no entries");
  }
  foreach ($entries[1] as $entry) {
    if (!preg_match('/<yt:videoId>([^<]+)<\/yt:videoId>/', $entry, $idMatch)) {
      continue;
    }
    if (!preg_match('/<title>([^<]*)<\/title>/', $entry, $titleMatch)) {
      continue;
    }
    $published = "";
    if (preg_match('/<published>([^<]+)<\/published>/', $entry, $pubMatch)) {
      $published = $pubMatch[1];
    }
    $title = html_entity_decode($titleMatch[1], ENT_QUOTES | ENT_XML1, "UTF-8");
    $shorts[] = [
      "id" => $idMatch[1],
      "title" => card_title($title),
      "published" => $published,
    ];
    if (count($shorts) === 8) {
      break;
    }
  }
  if (count($shorts) < 1) {
    throw new RuntimeException("YouTube feed returned 0 shorts");
  }
  return $shorts;
}

function fetch_instagram(string $igReelsUrl, string $igUser): array
{
  [$status, $html] = http_get($igReelsUrl, [
    "Accept: text/html,application/xhtml+xml",
  ]);
  if ($status !== 200) {
    throw new RuntimeException("Instagram HTTP " . $status);
  }
  if (strpos($html, "/" . $igUser . "/reel/") === false) {
    throw new RuntimeException("Instagram page did not include this account's reels (login wall or block)");
  }

  $found = [];
  $seen = [];
  if (preg_match_all(
    '#href="/' . preg_quote($igUser, "#") . '/reel/([A-Za-z0-9_-]+)/".{0,2000}?url\(&quot;(.*?)&quot;\)#s',
    $html,
    $matches,
    PREG_SET_ORDER
  )) {
    foreach ($matches as $m) {
      $id = $m[1];
      if (isset($seen[$id])) {
        continue;
      }
      $seen[$id] = true;
      $found[] = [
        "id" => $id,
        "src" => html_entity_decode($m[2], ENT_QUOTES, "UTF-8"),
      ];
      if (count($found) === 8) {
        break;
      }
    }
  }

  if (count($found) < 1) {
    // Fallback: IDs only from hrefs
    if (preg_match_all('#/' . preg_quote($igUser, "#") . '/reel/([A-Za-z0-9_-]+)/#', $html, $ids)) {
      foreach ($ids[1] as $id) {
        if (isset($seen[$id])) {
          continue;
        }
        $seen[$id] = true;
        $found[] = ["id" => $id, "src" => ""];
        if (count($found) === 8) {
          break;
        }
      }
    }
  }

  if (count($found) < 1) {
    throw new RuntimeException("Instagram page listed 0 reels");
  }

  $stats = null;
  if (preg_match('/([\d,]+)\s+Followers,\s*([\d,]+)\s+Following,\s*([\d,]+)\s+Posts/i', $html, $sm)) {
    $stats = [
      "followers" => $sm[1],
      "following" => $sm[2],
      "posts" => $sm[3],
    ];
  }

  return ["reels" => $found, "instagram" => $stats];
}

function save_thumbnail(string $reelsDir, string $reelId, string $src): void
{
  if ($src === "") {
    throw new RuntimeException("no thumbnail URL");
  }
  [$status, $bytes] = http_get($src, [
    "Referer: https://www.instagram.com/",
  ]);
  if ($status !== 200 || strlen($bytes) < 1000) {
    throw new RuntimeException("thumbnail download failed");
  }
  $dest = $reelsDir . "/" . $reelId . ".jpg";
  if (file_put_contents($dest, $bytes) === false) {
    throw new RuntimeException("could not write thumbnail");
  }
}

function fetch_google_reviews(array $config, string $fallbackUrl): array
{
  $apiKey = trim((string) ($config["google_places_api_key"] ?? ""));
  $placeId = trim((string) ($config["google_place_id"] ?? ""));
  if ($apiKey === "" || strpos($apiKey, "PASTE_") === 0) {
    throw new RuntimeException("google_places_api_key missing in cron/config.php");
  }
  if ($placeId === "" || strpos($placeId, "PASTE_") === 0) {
    throw new RuntimeException("google_place_id missing in cron/config.php");
  }

  $url = "https://maps.googleapis.com/maps/api/place/details/json?" . http_build_query([
    "place_id" => $placeId,
    "fields" => "name,rating,user_ratings_total,reviews,url",
    "reviews_sort" => "newest",
    "key" => $apiKey,
  ]);
  [$status, $body] = http_get($url);
  if ($status !== 200) {
    throw new RuntimeException("Places API HTTP " . $status);
  }
  $data = json_decode($body, true);
  if (!is_array($data)) {
    throw new RuntimeException("Places API returned invalid JSON");
  }
  if (($data["status"] ?? "") !== "OK") {
    $msg = (string) ($data["status"] ?? "UNKNOWN");
    if (!empty($data["error_message"])) {
      $msg .= ": " . $data["error_message"];
    }
    throw new RuntimeException("Places API " . $msg);
  }

  $result = $data["result"] ?? [];
  $reviews = [];
  foreach (($result["reviews"] ?? []) as $item) {
    $author = trim((string) ($item["author_name"] ?? ""));
    $text = trim((string) ($item["text"] ?? ""));
    if ($author === "" || $text === "") {
      continue;
    }
    $rating = (int) round((float) ($item["rating"] ?? 5));
    if ($rating < 1) {
      $rating = 1;
    }
    if ($rating > 5) {
      $rating = 5;
    }
    $reviews[] = [
      "author" => $author,
      "text" => $text,
      "rating" => $rating,
      "time" => (string) ($item["relative_time_description"] ?? ""),
      "photo" => (string) ($item["profile_photo_url"] ?? ""),
    ];
  }
  if (count($reviews) < 1) {
    throw new RuntimeException("Places API returned 0 reviews");
  }

  return [
    "rating" => isset($result["rating"]) ? round((float) $result["rating"], 1) : null,
    "count" => isset($result["user_ratings_total"]) ? (int) $result["user_ratings_total"] : count($reviews),
    "url" => (string) ($result["url"] ?? $fallbackUrl),
    "reviews" => $reviews,
  ];
}

$feeds = load_feeds($feedsFile);
$previousAlts = [];
foreach ($feeds["reels"] as $reel) {
  if (!empty($reel["id"])) {
    $previousAlts[$reel["id"]] = $reel["alt"] ?? "Atlanta Dhamaka Events reel";
  }
}

try {
  $feeds["shorts"] = fetch_shorts($ytFeed);
  log_line("youtube " . implode(", ", array_column($feeds["shorts"], "id")));
} catch (Throwable $e) {
  log_line("youtube kept previous: " . $e->getMessage());
}

try {
  $ig = fetch_instagram($igReelsUrl, $igUser);
  $reels = [];
  foreach ($ig["reels"] as $item) {
    $id = $item["id"];
    if (!preg_match('/^[A-Za-z0-9_-]+$/', $id)) {
      continue;
    }
    try {
      save_thumbnail($reelsDir, $id, $item["src"]);
    } catch (Throwable $e) {
      if (!is_file($reelsDir . "/" . $id . ".jpg")) {
        log_line("instagram skip " . $id . ": " . $e->getMessage());
        continue;
      }
      log_line("instagram kept existing thumbnail for " . $id);
    }
    $reels[] = [
      "id" => $id,
      "alt" => $previousAlts[$id] ?? "Atlanta Dhamaka Events reel",
    ];
  }
  if (count($reels) < 1) {
    throw new RuntimeException("no reels with thumbnails");
  }
  $feeds["reels"] = $reels;
  if (!empty($ig["instagram"])) {
    $feeds["instagram"] = $ig["instagram"];
  }
  log_line("instagram " . implode(", ", array_column($reels, "id")));
} catch (Throwable $e) {
  log_line("instagram kept previous: " . $e->getMessage());
}

try {
  $feeds["google"] = fetch_google_reviews($config, $googleMapsUrl);
  log_line(
    "google " .
    ($feeds["google"]["rating"] ?? "?") . "/" .
    ($feeds["google"]["count"] ?? "?") . " reviews=" .
    count($feeds["google"]["reviews"])
  );
} catch (Throwable $e) {
  log_line("google kept previous: " . $e->getMessage());
  if (empty($feeds["google"]["url"])) {
    $feeds["google"]["url"] = $googleMapsUrl;
  }
}

$feeds["updated"] = date("c");
$json = json_encode($feeds, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
if ($json === false || file_put_contents($feedsFile, $json . "\n") === false) {
  fwrite(STDERR, "Could not write data/feeds.json\n");
  exit(1);
}

log_line("feeds saved");
exit(0);
