# WordPress Plugin Downloader Script
# Downloads all specified plugins from WordPress.org repository

# Create plugins directory if it doesn't exist
$pluginsDir = "wp-content\plugins"
if (!(Test-Path $pluginsDir)) {
    New-Item -ItemType Directory -Path $pluginsDir -Force
    Write-Host "Created plugins directory: $pluginsDir" -ForegroundColor Green
}

# List of plugins to download
$plugins = @(
    "all-in-one-wp-migration",
    "litespeed-cache",
    "webp-express",
    "seo-by-rank-math",
    "wordfence",
    "wp-open-graph",
    "astra-sites"
)

# WordPress.org download base URL
$baseUrl = "https://downloads.wordpress.org/plugin/"

Write-Host "Starting WordPress plugin downloads..." -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

foreach ($plugin in $plugins) {
    try {
        $downloadUrl = "$baseUrl$plugin.latest-stable.zip"
        $outputPath = "$pluginsDir\$plugin.zip"
        
        Write-Host "Downloading: $plugin" -ForegroundColor Yellow
        Write-Host "URL: $downloadUrl" -ForegroundColor Gray
        
        # Download the plugin
        Invoke-WebRequest -Uri $downloadUrl -OutFile $outputPath -ErrorAction Stop
        
        # Extract the plugin
        Write-Host "Extracting: $plugin" -ForegroundColor Blue
        Expand-Archive -Path $outputPath -DestinationPath $pluginsDir -Force
        
        # Remove the zip file
        Remove-Item $outputPath
        
        Write-Host "Successfully downloaded and extracted: $plugin" -ForegroundColor Green
        Write-Host "" # Empty line for readability
        
    } catch {
        Write-Host "Failed to download: $plugin" -ForegroundColor Red
        Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
        Write-Host "" # Empty line for readability
    }
}

# Note about Hostinger-specific plugins
Write-Host "Note: Hostinger-specific plugins are typically pre-installed" -ForegroundColor Yellow
Write-Host "on Hostinger hosting and may not be available for manual download." -ForegroundColor Yellow
Write-Host "" 

# Alternative downloads for premium/specific plugins
Write-Host "Manual download required for:" -ForegroundColor Magenta
Write-Host "- Divi Assistant (Premium)" -ForegroundColor White
Write-Host "- Divi Machine (Premium)" -ForegroundColor White
Write-Host "- Hostinger AI (Hosting-specific)" -ForegroundColor White
Write-Host "- Hostinger Easy Onboarding (Hosting-specific)" -ForegroundColor White
Write-Host "- Hostinger Tools (Hosting-specific)" -ForegroundColor White
Write-Host ""

Write-Host "Plugin download process completed!" -ForegroundColor Green
Write-Host "Check the wp-content/plugins directory for downloaded plugins." -ForegroundColor Cyan

# List downloaded plugins
Write-Host "Downloaded plugins:" -ForegroundColor Cyan
if (Test-Path $pluginsDir) {
    Get-ChildItem -Path $pluginsDir -Directory | ForEach-Object {
        Write-Host "- $($_.Name)" -ForegroundColor White
    }
}