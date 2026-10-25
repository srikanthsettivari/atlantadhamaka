@echo off
setlocal EnableExtensions
cd /d "%~dp0"

set "STAGE=dist\hobohost"
set "ZIP=dist\atlantadhamaka-hobohost.zip"

echo.
echo Building HoboHost deploy package...
echo.

if exist "dist" rmdir /s /q "dist"
mkdir "%STAGE%" >nul 2>&1

for %%F in (
  index.html
  contact.html
  reviews.html
  social.html
  gallery.html
  gallery-list.php
  sitemap.html
  sitemap.xml
  robots.txt
  404.html
  favicon.svg
  favicon.png
  .htaccess
) do (
  if exist "%%F" copy /y "%%F" "%STAGE%\%%F" >nul
)

robocopy "css" "%STAGE%\css" /E /NFL /NDL /NJH /NJS /nc /ns /np >nul
robocopy "js" "%STAGE%\js" /E /NFL /NDL /NJH /NJS /nc /ns /np >nul
robocopy "services" "%STAGE%\services" /E /NFL /NDL /NJH /NJS /nc /ns /np >nul
robocopy "events" "%STAGE%\events" /E /NFL /NDL /NJH /NJS /nc /ns /np >nul
if exist "images" robocopy "images" "%STAGE%\images" /E /NFL /NDL /NJH /NJS /nc /ns /np >nul
if exist "cron" robocopy "cron" "%STAGE%\cron" /E /NFL /NDL /NJH /NJS /nc /ns /np >nul
if exist "data" (
  mkdir "%STAGE%\data" >nul 2>&1
  if exist "data\.htaccess" copy /y "data\.htaccess" "%STAGE%\data\.htaccess" >nul
  if exist "data\feeds.json" copy /y "data\feeds.json" "%STAGE%\data\feeds.json" >nul
)

(
  echo Upload all files and folders from this package into public_html.
  echo Back up the current website before replacing files.
  echo.
  echo Gallery:
  echo Add or remove photos in images/gallery ^(cPanel File Manager or FTP^).
  echo.
  echo Feeds ^(YouTube Shorts + Instagram reels + Google reviews^):
  echo In cPanel Cron Jobs, run every 3 hours:
  echo   0 */3 * * * /usr/local/bin/php /home/USER/public_html/cron/refresh-feeds.php
  echo Replace USER with your cPanel username. Confirm the php path in cPanel.
  echo For Google reviews: copy cron/config.sample.php to cron/config.php and set
  echo google_places_api_key + google_place_id ^(Places API^).
  echo Run once manually after upload, then open social.html and reviews.html.
  echo YouTube usually updates reliably. Instagram may keep the previous set if Instagram blocks the host.
) > "%STAGE%\UPLOAD.txt"

powershell -NoProfile -Command ^
  "Compress-Archive -Path '%STAGE%\*' -DestinationPath '%ZIP%' -Force"

if not exist "%ZIP%" (
  echo ERROR: Failed to create %ZIP%
  exit /b 1
)

echo Done.
echo   Folder: %CD%\%STAGE%
echo   Zip:    %CD%\%ZIP%
echo.
endlocal
exit /b 0
