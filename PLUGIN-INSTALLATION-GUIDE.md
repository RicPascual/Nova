# WordPress Plugin Installation Guide

## Automated Download Scripts

Two scripts have been created to help you download the available plugins:

### Option 1: PowerShell Script (Recommended)
```powershell
.\download-plugins.ps1
```

### Option 2: Batch Script
```cmd
download-plugins.bat
```

## Manual Plugin Downloads

### Free Plugins (WordPress.org Repository)

| Plugin Name | Download Link | Installation |
|-------------|---------------|-------------|
| **All-in-One WP Migration** | [Download](https://downloads.wordpress.org/plugin/all-in-one-wp-migration.latest-stable.zip) | Auto-downloaded |
| **LiteSpeed Cache** | [Download](https://downloads.wordpress.org/plugin/litespeed-cache.latest-stable.zip) | Auto-downloaded |
| **WebP Express** | [Download](https://downloads.wordpress.org/plugin/webp-express.latest-stable.zip) | Auto-downloaded |
| **Rank Math SEO** | [Download](https://downloads.wordpress.org/plugin/seo-by-rank-math.latest-stable.zip) | Auto-downloaded |
| **Wordfence Security** | [Download](https://downloads.wordpress.org/plugin/wordfence.latest-stable.zip) | Auto-downloaded |
| **Open Graph Tags** | [Download](https://downloads.wordpress.org/plugin/wp-open-graph.latest-stable.zip) | Auto-downloaded |
| **Starter Templates** | [Download](https://downloads.wordpress.org/plugin/astra-sites.latest-stable.zip) | Auto-downloaded |

### Premium/Hosting-Specific Plugins (Manual Download Required)

| Plugin Name | Source | Notes |
|-------------|--------|-------|
| **Divi Assistant** | [DiviAssistant.com](https://diviassistant.com/) | Premium plugin - Purchase required |
| **Divi Machine** | [DiviMachine.com](https://divimachine.com/) | Premium plugin - Purchase required |
| **Hostinger AI** | Hostinger Panel | Pre-installed on Hostinger hosting |
| **Hostinger Easy Onboarding** | Hostinger Panel | Pre-installed on Hostinger hosting |
| **Hostinger Tools** | Hostinger Panel | Pre-installed on Hostinger hosting |

## Installation Methods

### Method 1: WordPress Admin Dashboard (Recommended)
1. Log into your WordPress admin panel
2. Navigate to **Plugins > Add New**
3. Click **Upload Plugin**
4. Choose the downloaded `.zip` file
5. Click **Install Now**
6. Click **Activate**

### Method 2: FTP/File Manager
1. Extract the plugin `.zip` file
2. Upload the extracted folder to `/wp-content/plugins/`
3. Go to WordPress admin **Plugins** page
4. Find the plugin and click **Activate**

### Method 3: WP-CLI (Command Line)
```bash
# Install from WordPress.org
wp plugin install all-in-one-wp-migration --activate
wp plugin install litespeed-cache --activate
wp plugin install webp-express --activate
wp plugin install seo-by-rank-math --activate
wp plugin install wordfence --activate

# Install from local zip file
wp plugin install /path/to/plugin.zip --activate
```

## Post-Installation Configuration

### Essential Plugin Configurations

#### 1. Wordfence Security
- Run initial security scan
- Configure firewall settings
- Set up email notifications
- Enable two-factor authentication

#### 2. Rank Math SEO
- Run setup wizard
- Connect to Google Search Console
- Configure local business schema
- Set up XML sitemaps

#### 3. LiteSpeed Cache
- Enable page caching
- Configure image optimization
- Set up CDN if available
- Enable critical CSS generation

#### 4. All-in-One WP Migration
- Set maximum file size limits
- Configure backup schedule
- Test backup/restore functionality

#### 5. WebP Express
- Enable WebP conversion
- Configure quality settings
- Test image optimization

## Plugin Compatibility Notes

### Divi Theme Compatibility
- **Divi Assistant**: Enhances Divi builder functionality
- **Divi Machine**: Adds dynamic content capabilities
- Ensure both plugins are compatible with your Divi version

### Hostinger Hosting Optimization
- Hostinger plugins are pre-optimized for their hosting environment
- LiteSpeed Cache works excellently with Hostinger's LiteSpeed servers
- Hostinger AI provides hosting-specific optimizations

## Troubleshooting

### Common Issues
1. **Plugin conflicts**: Deactivate all plugins, then activate one by one
2. **Memory limits**: Increase PHP memory limit in wp-config.php
3. **File permissions**: Ensure wp-content/plugins has correct permissions (755)
4. **Plugin updates**: Keep all plugins updated for security and compatibility

### Support Resources
- WordPress.org support forums
- Plugin-specific documentation
- Hostinger support (for hosting-specific issues)
- Divi community forums (for Divi-related plugins)

## Security Best Practices

1. **Only install trusted plugins** from reputable sources
2. **Keep plugins updated** regularly
3. **Remove unused plugins** to reduce attack surface
4. **Use staging environment** for testing new plugins
5. **Regular backups** before installing new plugins
6. **Monitor plugin vulnerabilities** through security services

## Performance Optimization

### Plugin Load Order
1. Security plugins (Wordfence)
2. Caching plugins (LiteSpeed Cache)
3. SEO plugins (Rank Math)
4. Theme-specific plugins (Divi Assistant/Machine)
5. Utility plugins (All-in-One Migration, WebP Express)

### Recommended Settings
- Enable object caching
- Use CDN for static assets
- Optimize database regularly
- Monitor plugin performance impact
- Use lazy loading for images

This guide ensures all your WordPress plugins are properly installed and configured for optimal performance on your garage door business website.