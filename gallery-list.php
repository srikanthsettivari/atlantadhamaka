<?php
/**
 * Lists image files in images/gallery/ for the Gallery page.
 * Upload or remove photos in that folder via cPanel File Manager or FTP.
 */

header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");
header("Access-Control-Allow-Origin: *");

$dir = __DIR__ . "/images/gallery";
$allowed = ["jpg", "jpeg", "png", "webp", "gif"];
$photos = [];

if (is_dir($dir)) {
  $entries = scandir($dir);
  if ($entries !== false) {
    $files = [];
    foreach ($entries as $name) {
      if ($name === "." || $name === "..") {
        continue;
      }
      $path = $dir . "/" . $name;
      if (!is_file($path)) {
        continue;
      }
      $ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));
      if (!in_array($ext, $allowed, true)) {
        continue;
      }
      $files[] = [
        "name" => $name,
        "mtime" => filemtime($path),
      ];
    }
    usort($files, function ($a, $b) {
      return $b["mtime"] - $a["mtime"];
    });
    foreach ($files as $file) {
      $photos[] = [
        "name" => pathinfo($file["name"], PATHINFO_FILENAME),
        "src" => "images/gallery/" . $file["name"],
      ];
    }
  }
}

echo json_encode([
  "updated" => gmdate("c"),
  "photos" => $photos,
], JSON_UNESCAPED_SLASHES);
