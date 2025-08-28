<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Professional garage door repair, installation, and maintenance services. Licensed, insured, and available 24/7 for emergencies.">
    <meta name="keywords" content="garage door repair, garage door installation, emergency garage door service, garage door opener">
    
    <!-- Preload critical resources -->
    <link rel="preload" href="<?php echo get_stylesheet_directory_uri(); ?>/css/style.css" as="style">
    <link rel="preload" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" as="style">
    
    <!-- Favicon -->
    <link rel="icon" type="image/x-icon" href="<?php echo get_stylesheet_directory_uri(); ?>/images/favicon.ico">
    
    <!-- Open Graph Meta Tags -->
    <meta property="og:title" content="<?php wp_title('|', true, 'right'); bloginfo('name'); ?>">
    <meta property="og:description" content="Professional garage door services - repair, installation, and 24/7 emergency service.">
    <meta property="og:type" content="website">
    <meta property="og:url" content="<?php echo home_url(); ?>">
    <meta property="og:image" content="<?php echo get_stylesheet_directory_uri(); ?>/images/og-image.jpg">
    
    <!-- Twitter Card Meta Tags -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?php wp_title('|', true, 'right'); bloginfo('name'); ?>">
    <meta name="twitter:description" content="Professional garage door services - repair, installation, and 24/7 emergency service.">
    <meta name="twitter:image" content="<?php echo get_stylesheet_directory_uri(); ?>/images/twitter-card.jpg">
    
    <!-- Local Business Schema -->
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "United Garage Doors",
        "description": "Professional garage door repair, installation, and maintenance services",
        "url": "<?php echo home_url(); ?>",
        "telephone": "+1-555-GARAGE",
        "email": "info@unitedgaragedoors.com",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "addressCountry": "US"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": "40.7128",
            "longitude": "-74.0060"
        },
        "openingHours": "Mo-Su 00:00-23:59",
        "priceRange": "$$",
        "serviceArea": {
            "@type": "GeoCircle",
            "geoMidpoint": {
                "@type": "GeoCoordinates",
                "latitude": "40.7128",
                "longitude": "-74.0060"
            },
            "geoRadius": "50000"
        },
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Garage Door Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Garage Door Repair"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Garage Door Installation"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Emergency Garage Door Service"
                    }
                }
            ]
        },
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "500"
        }
    }
    </script>
    
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
    <?php wp_body_open(); ?>
    
    <!-- Skip to content link for accessibility -->
    <a class="skip-link screen-reader-text" href="#main"><?php esc_html_e('Skip to content', 'divi-child'); ?></a>
    
    <div id="page" class="site">
        
        <!-- Header -->
        <header id="masthead" class="site-header" role="banner">
            <div class="header-container">
                
                <!-- Top Bar -->
                <div class="header-top">
                    <div class="container">
                        <div class="top-bar-content">
                            <div class="top-bar-left">
                                <div class="contact-info">
                                    <span class="contact-item">
                                        <i class="fas fa-phone"></i>
                                        <a href="tel:+1-555-GARAGE">(555) GARAGE</a>
                                    </span>
                                    <span class="contact-item">
                                        <i class="fas fa-envelope"></i>
                                        <a href="mailto:info@unitedgaragedoors.com">info@unitedgaragedoors.com</a>
                                    </span>
                                    <span class="contact-item">
                                        <i class="fas fa-clock"></i>
                                        <span>24/7 Emergency Service</span>
                                    </span>
                                </div>
                            </div>
                            <div class="top-bar-right">
                                <div class="social-links">
                                    <a href="#" class="social-link" aria-label="Facebook">
                                        <i class="fab fa-facebook-f"></i>
                                    </a>
                                    <a href="#" class="social-link" aria-label="Google Reviews">
                                        <i class="fab fa-google"></i>
                                    </a>
                                    <a href="#" class="social-link" aria-label="Yelp">
                                        <i class="fab fa-yelp"></i>
                                    </a>
                                </div>
                                <div class="header-badges">
                                    <span class="badge">
                                        <i class="fas fa-shield-alt"></i>
                                        Licensed & Insured
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Main Header -->
                <div class="header-main">
                    <div class="container">
                        <div class="header-content">
                            
                            <!-- Logo -->
                            <div class="site-branding">
                                <?php if (has_custom_logo()) : ?>
                                    <div class="site-logo">
                                        <?php the_custom_logo(); ?>
                                    </div>
                                <?php else : ?>
                                    <div class="site-title-wrapper">
                                        <h1 class="site-title">
                                            <a href="<?php echo esc_url(home_url('/')); ?>" rel="home">
                                                <span class="logo-icon">
                                                    <i class="fas fa-home"></i>
                                                </span>
                                                <span class="logo-text">
                                                    <span class="logo-main">United</span>
                                                    <span class="logo-sub">Garage Doors</span>
                                                </span>
                                            </a>
                                        </h1>
                                        <?php
                                        $description = get_bloginfo('description', 'display');
                                        if ($description || is_customize_preview()) :
                                        ?>
                                            <p class="site-description"><?php echo $description; ?></p>
                                        <?php endif; ?>
                                    </div>
                                <?php endif; ?>
                            </div>
                            
                            <!-- Navigation -->
                            <nav id="site-navigation" class="main-navigation" role="navigation" aria-label="Primary Menu">
                                <button class="menu-toggle" aria-controls="primary-menu" aria-expanded="false">
                                    <span class="hamburger">
                                        <span class="hamburger-line"></span>
                                        <span class="hamburger-line"></span>
                                        <span class="hamburger-line"></span>
                                    </span>
                                    <span class="menu-text">Menu</span>
                                </button>
                                
                                <div class="menu-wrapper">
                                    <?php
                                    wp_nav_menu(array(
                                        'theme_location' => 'primary',
                                        'menu_id'        => 'primary-menu',
                                        'menu_class'     => 'nav-menu',
                                        'container'      => false,
                                        'fallback_cb'    => function() {
                                            echo '<ul class="nav-menu">';
                                            echo '<li><a href="' . home_url('/') . '">Home</a></li>';
                                            echo '<li><a href="#services">Services</a></li>';
                                            echo '<li><a href="#about">About</a></li>';
                                            echo '<li><a href="#contact">Contact</a></li>';
                                            echo '</ul>';
                                        }
                                    ));
                                    ?>
                                </div>
                            </nav>
                            
                            <!-- Header CTA -->
                            <div class="header-cta">
                                <a href="tel:+1-555-GARAGE" class="btn btn-primary header-phone">
                                    <i class="fas fa-phone"></i>
                                    <span class="phone-text">
                                        <span class="phone-label">Call Now</span>
                                        <span class="phone-number">(555) GARAGE</span>
                                    </span>
                                </a>
                                <a href="#contact" class="btn btn-secondary header-quote">
                                    <i class="fas fa-calculator"></i>
                                    Free Quote
                                </a>
                            </div>
                            
                        </div>
                    </div>
                </div>
                
            </div>
        </header>
        
        <!-- Mobile Menu Overlay -->
        <div class="mobile-menu-overlay"></div>
        
        <!-- Sticky Contact Button (Mobile) -->
        <div class="sticky-contact-mobile">
            <a href="tel:+1-555-GARAGE" class="sticky-phone">
                <i class="fas fa-phone"></i>
                <span>Call Now</span>
            </a>
            <a href="#contact" class="sticky-quote">
                <i class="fas fa-calculator"></i>
                <span>Quote</span>
            </a>
        </div>
        
        <!-- Emergency Service Banner removed to prevent duplication -->
        
        <!-- Page Content Wrapper -->
        <div id="content" class="site-content">