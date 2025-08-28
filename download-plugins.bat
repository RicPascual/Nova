@echo off
echo WordPress Plugin Downloader
echo =============================
echo.

REM Create plugins directory if it doesn't exist
if not exist "wp-content\plugins" (
    mkdir "wp-content\plugins"
    echo Created plugins directory: wp-content\plugins
)

cd wp-content\plugins

echo Downloading WordPress plugins...
echo.

REM Download plugins using curl (if available) or powershell
echo Downloading All-in-One WP Migration...
curl -L -o all-in-one-wp-migration.zip "https://downloads.wordpress.org/plugin/all-in-one-wp-migration.latest-stable.zip" 2>nul || powershell -Command "Invoke-WebRequest -Uri 'https://downloads.wordpress.org/plugin/all-in-one-wp-migration.latest-stable.zip' -OutFile 'all-in-one-wp-migration.zip'"

echo Downloading LiteSpeed Cache...
curl -L -o litespeed-cache.zip "https://downloads.wordpress.org/plugin/litespeed-cache.latest-stable.zip" 2>nul || powershell -Command "Invoke-WebRequest -Uri 'https://downloads.wordpress.org/plugin/litespeed-cache.latest-stable.zip' -OutFile 'litespeed-cache.zip'"

echo Downloading WebP Express...
curl -L -o webp-express.zip "https://downloads.wordpress.org/plugin/webp-express.latest-stable.zip" 2>nul || powershell -Command "Invoke-WebRequest -Uri 'https://downloads.wordpress.org/plugin/webp-express.latest-stable.zip' -OutFile 'webp-express.zip'"

echo Downloading Rank Math SEO...
curl -L -o seo-by-rank-math.zip "https://downloads.wordpress.org/plugin/seo-by-rank-math.latest-stable.zip" 2>nul || powershell -Command "Invoke-WebRequest -Uri 'https://downloads.wordpress.org/plugin/seo-by-rank-math.latest-stable.zip' -OutFile 'seo-by-rank-math.zip'"

echo Downloading Wordfence Security...
curl -L -o wordfence.zip "https://downloads.wordpress.org/plugin/wordfence.latest-stable.zip" 2>nul || powershell -Command "Invoke-WebRequest -Uri 'https://downloads.wordpress.org/plugin/wordfence.latest-stable.zip' -OutFile 'wordfence.zip'"

echo Downloading Open Graph and Twitter Card Tags...
curl -L -o wp-open-graph.zip "https://downloads.wordpress.org/plugin/wp-open-graph.latest-stable.zip" 2>nul || powershell -Command "Invoke-WebRequest -Uri 'https://downloads.wordpress.org/plugin/wp-open-graph.latest-stable.zip' -OutFile 'wp-open-graph.zip'"

echo Downloading Starter Templates...
curl -L -o astra-sites.zip "https://downloads.wordpress.org/plugin/astra-sites.latest-stable.zip" 2>nul || powershell -Command "Invoke-WebRequest -Uri 'https://downloads.wordpress.org/plugin/astra-sites.latest-stable.zip' -OutFile 'astra-sites.zip'"

echo.
echo Extracting plugins...
echo.

REM Extract all zip files
for %%f in (*.zip) do (
    echo Extracting %%f...
    powershell -Command "Expand-Archive -Path '%%f' -DestinationPath '.' -Force"
    del "%%f"
)

echo.
echo ========================================
echo Plugin downloads completed!
echo ========================================
echo.
echo MANUAL DOWNLOADS REQUIRED:
echo - Divi Assistant (Premium): https://diviassistant.com/
echo - Divi Machine (Premium): https://divimachine.com/
echo - Hostinger AI: Available in Hostinger hosting panel
echo - Hostinger Easy Onboarding: Pre-installed on Hostinger
echo - Hostinger Tools: Pre-installed on Hostinger
echo.
echo Downloaded plugins are in: wp-content\plugins
echo.
pause