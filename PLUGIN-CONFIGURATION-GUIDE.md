# WordPress Plugin Configuration Guide
## Essential Setup for Your Garage Door Business Website

### 🔒 **Wordfence Security Configuration**

#### Initial Setup
1. **Access Wordfence**: WordPress Admin → Wordfence → Dashboard
2. **Run Initial Scan**: Click "Start New Scan" to identify security issues
3. **Configure Firewall**:
   - Enable "Extended Protection" (recommended)
   - Set firewall to "Enabled and Protecting"
   - Enable "Real-time IP Blacklist"

#### Recommended Settings
```
Firewall Settings:
✅ Web Application Firewall: Enabled
✅ Brute Force Protection: Enabled
✅ Rate Limiting: Enabled (10 requests per minute)
✅ Block fake Google crawlers: Enabled
✅ Hide WordPress version: Enabled
```

#### Login Security
- Enable two-factor authentication
- Set login attempt limits (5 attempts, 20-minute lockout)
- Enable CAPTCHA on login forms

---

### 🎯 **Rank Math SEO Configuration**

#### Setup Wizard
1. **Access Setup**: WordPress Admin → Rank Math → Setup Wizard
2. **Connect Google Services**:
   - Google Search Console
   - Google Analytics
   - Google AdSense (if applicable)

#### Essential Settings for Garage Door Business
```
General Settings:
✅ Separator: | (pipe)
✅ Capitalize Titles: Enabled
✅ Noindex Empty Category/Tag Pages: Enabled
✅ OpenGraph: Enabled
✅ Twitter Cards: Enabled
```

#### Local SEO Setup
```
Local Business Schema:
- Business Type: "Garage Door Service"
- Business Name: "[Your Business Name]"
- Address: [Complete business address]
- Phone: [Business phone number]
- Operating Hours: [Set your business hours]
- Service Areas: [List cities you serve]
```

#### Content Optimization
- **Focus Keywords**: "garage door repair", "garage door installation", "[city] garage door"
- **Meta Descriptions**: 150-160 characters, include location and services
- **Title Templates**:
  - Posts: `%title% | %sitename%`
  - Pages: `%title% | %sitename%`
  - Homepage: `%sitename% | Professional Garage Door Services in [City]`

---

### ⚡ **LiteSpeed Cache Configuration**

#### Basic Cache Settings
1. **Access Settings**: WordPress Admin → LiteSpeed Cache → Cache
2. **Enable Cache**:
   ```
   Cache Settings:
   ✅ Enable Cache: ON
   ✅ Cache Logged-in Users: OFF
   ✅ Cache Commenters: OFF
   ✅ Cache REST API: ON
   ✅ Cache Login Page: OFF
   ```

#### Advanced Optimization
```
Optimization Settings:
✅ CSS Minify: ON
✅ CSS Combine: ON
✅ JS Minify: ON
✅ JS Combine: ON
✅ HTML Minify: ON
✅ DNS Prefetch: ON
✅ Preload Links: ON
```

#### Image Optimization
- **WebP Conversion**: Enable (works with WebP Express)
- **Lazy Loading**: Enable for images and iframes
- **Image Optimization**: Enable lossless compression

#### Database Optimization
- **Auto Cleanup**: Enable weekly cleanup
- **Optimize Tables**: Enable
- **Clean Revisions**: Keep last 3 revisions
- **Clean Spam Comments**: Enable

---

### 🖼️ **WebP Express Configuration**

#### Conversion Settings
1. **Access Settings**: WordPress Admin → Settings → WebP Express
2. **Conversion Method**: Auto-detect (recommended)
3. **Quality Settings**:
   ```
   Quality Settings:
   - JPEG Quality: 80
   - PNG Quality: 85
   - WebP Quality: 80
   ```

#### Delivery Method
- **Recommended**: "Varied image responses" or "CDN friendly"
- **Scope**: Convert all images
- **Destination**: Same folder as original

#### Advanced Options
```
Advanced Settings:
✅ Convert on upload: Enabled
✅ Serve WebP to all browsers: Enabled
✅ Only serve WebP to browsers that support it: Enabled
✅ Prevent serving WebP images bigger than original: Enabled
```

---

### 💾 **All-in-One WP Migration Setup**

#### Backup Configuration
1. **Access Plugin**: WordPress Admin → All-in-One WP Migration
2. **Export Settings**:
   ```
   Export Options:
   ✅ Do not export spam comments
   ✅ Do not export post revisions
   ✅ Do not export media library (optional)
   ✅ Replace URLs: Enable for domain changes
   ```

#### Scheduled Backups (Premium)
- **Frequency**: Weekly backups recommended
- **Storage**: Google Drive, Dropbox, or FTP
- **Retention**: Keep last 4 backups

#### Manual Backup Process
1. Go to All-in-One WP Migration → Export
2. Select export options
3. Click "Export To" → File
4. Download and store securely

---

### 📱 **WP Open Graph Configuration**

#### Basic Settings
1. **Access Settings**: WordPress Admin → Settings → Open Graph
2. **Default Settings**:
   ```
   Open Graph Settings:
   ✅ Add Open Graph Meta Tags: Enabled
   ✅ Add Twitter Card Meta Tags: Enabled
   ✅ Include Description: Enabled
   ✅ Include Site Name: Enabled
   ```

#### Social Media Optimization
```
Default Values:
- Site Name: "[Your Business Name]"
- Description: "Professional garage door repair and installation services in [City]. Fast, reliable, and affordable solutions."
- Default Image: Upload your business logo (1200x630px recommended)
- Twitter Username: @yourbusiness
```

#### Content-Specific Settings
- **Pages**: Use page-specific descriptions and images
- **Posts**: Auto-generate from content or set manually
- **Homepage**: Custom description highlighting your services

---

## 🎯 **Garage Door Business Optimization Tips**

### Content Strategy
1. **Service Pages**: Create dedicated pages for each service
   - Garage Door Repair
   - Garage Door Installation
   - Emergency Services
   - Maintenance Plans

2. **Location Pages**: Target specific cities/areas
   - "Garage Door Repair in [City]"
   - "[City] Garage Door Installation"

3. **Blog Content**:
   - "How to Maintain Your Garage Door"
   - "Signs You Need Garage Door Repair"
   - "Choosing the Right Garage Door"

### Local SEO Focus
```
Key Local SEO Elements:
✅ Google My Business optimization
✅ Local citations (Yelp, Angie's List, etc.)
✅ Customer reviews and testimonials
✅ Local schema markup
✅ Location-specific landing pages
✅ Local keywords in content
```

### Performance Targets
```
Website Performance Goals:
🎯 Page Load Speed: < 3 seconds
🎯 Core Web Vitals: All green
🎯 Mobile PageSpeed: > 90
🎯 Desktop PageSpeed: > 95
🎯 SEO Score: > 90
```

---

## 🔧 **Maintenance Schedule**

### Weekly Tasks
- [ ] Review Wordfence security scan results
- [ ] Check website performance metrics
- [ ] Monitor search rankings
- [ ] Review and respond to customer reviews

### Monthly Tasks
- [ ] Full website backup
- [ ] Update plugins and themes
- [ ] Review and optimize content
- [ ] Check broken links
- [ ] Analyze traffic and conversion data

### Quarterly Tasks
- [ ] Comprehensive SEO audit
- [ ] Security audit and penetration testing
- [ ] Performance optimization review
- [ ] Content strategy evaluation
- [ ] Competitor analysis

---

## 📞 **Support Resources**

### Plugin Documentation
- **Wordfence**: [wordfence.com/help](https://wordfence.com/help)
- **Rank Math**: [rankmath.com/kb](https://rankmath.com/kb)
- **LiteSpeed**: [docs.litespeedtech.com](https://docs.litespeedtech.com)
- **WebP Express**: [wordpress.org/plugins/webp-express](https://wordpress.org/plugins/webp-express)

### Emergency Contacts
- **Hosting Support**: [Your hosting provider]
- **WordPress Support**: [wordpress.org/support](https://wordpress.org/support)
- **Security Issues**: Wordfence Premium Support

---

*Last Updated: $(Get-Date -Format "yyyy-MM-dd")*
*Configuration optimized for garage door service businesses*