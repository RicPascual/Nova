<?php
/**
 * Custom Front Page Template for Garage Door Business
 * This template creates a modern, conversion-focused homepage
 */

get_header(); ?>

<main id="main" class="site-main">
    
    <!-- Hero Section -->
    <section class="hero-section">
        <div class="hero-background">
            <div class="hero-overlay"></div>
            <div class="hero-particles"></div>
        </div>
        <div class="container">
            <div class="hero-content">
                <div class="hero-text">
                    <div class="hero-badge">
                        <i class="fas fa-award"></i>
                        <span>NYC's #1 Rated Garage Door Service</span>
                    </div>
                    
                    <h1 class="hero-title">
                        <span class="title-line-1">Premium Garage Door</span>
                        <span class="title-line-2">Solutions That</span>
                        <span class="title-line-3 highlight">Never Fail</span>
                    </h1>
                    
                    <p class="hero-subtitle">
                        Transform your home with cutting-edge garage door technology. 
                        Smart integration, premium materials, and unmatched reliability.
                    </p>
                    
                    <div class="hero-stats">
                        <div class="stat-item">
                            <div class="stat-number">15K+</div>
                            <div class="stat-label">Happy Customers</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number">24/7</div>
                            <div class="stat-label">Emergency Service</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number">100%</div>
                            <div class="stat-label">Satisfaction</div>
                        </div>
                    </div>
                    
                    <div class="hero-features">
                        <div class="feature-item">
                            <div class="feature-icon">
                                <i class="fas fa-mobile-alt"></i>
                            </div>
                            <div class="feature-content">
                                <h4>Smart Technology</h4>
                                <span>WiFi-enabled openers with smartphone control</span>
                            </div>
                        </div>
                        <div class="feature-item">
                            <div class="feature-icon">
                                <i class="fas fa-shield-alt"></i>
                            </div>
                            <div class="feature-content">
                                <h4>Premium Security</h4>
                                <span>Advanced encryption & biometric access</span>
                            </div>
                        </div>
                        <div class="feature-item">
                            <div class="feature-icon">
                                <i class="fas fa-leaf"></i>
                            </div>
                            <div class="feature-content">
                                <h4>Energy Efficient</h4>
                                <span>High R-value insulation & eco-materials</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="hero-cta">
                        <a href="tel:+1-555-GARAGE" class="btn btn-primary btn-large pulse-effect">
                            <i class="fas fa-phone"></i>
                            <span>Emergency Service</span>
                            <small>(555) GARAGE</small>
                        </a>
                        <a href="#contact" class="btn btn-secondary btn-large glass-effect">
                            <i class="fas fa-calculator"></i>
                            <span>Free Smart Quote</span>
                            <small>AI-Powered Estimate</small>
                        </a>
                    </div>
                    
                    <div class="hero-trust">
                        <div class="trust-badges">
                            <div class="trust-item">
                                <i class="fas fa-certificate"></i>
                                <span>Licensed & Bonded</span>
                            </div>
                            <div class="trust-item">
                                <i class="fas fa-star"></i>
                                <span>5-Star Rated</span>
                            </div>
                            <div class="trust-item">
                                <i class="fas fa-clock"></i>
                                <span>Same Day Service</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="hero-visual">
                    <div class="hero-image-container">
                        <div class="floating-card card-1">
                            <i class="fas fa-mobile-alt"></i>
                            <span>Smart Control</span>
                        </div>
                        <div class="floating-card card-2">
                            <i class="fas fa-shield-check"></i>
                            <span>Secure Access</span>
                        </div>
                        <div class="floating-card card-3">
                            <i class="fas fa-tools"></i>
                            <span>Expert Install</span>
                        </div>
                        
                        <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/garage-door-hero.jpg" 
                             alt="Smart Garage Door Installation" 
                             class="hero-img">
                        
                        <div class="hero-overlay-graphic">
                            <div class="tech-lines"></div>
                            <div class="glow-effect"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="hero-scroll-indicator">
            <div class="scroll-arrow">
                <i class="fas fa-chevron-down"></i>
            </div>
            <span>Discover Our Services</span>
        </div>
    </section>

    <!-- Duplicate emergency banner removed - consolidated in header -->

    <!-- Services Section -->
    <section class="services-section" id="services">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">Our Professional Services</h2>
                <p class="section-subtitle">
                    Complete garage door solutions for residential and commercial properties
                </p>
            </div>
            
            <div class="services-grid">
                <div class="service-card">
                    <div class="service-image">
                        <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/garage-door-repair.svg" alt="Garage Door Repair Service" class="service-img">
                    </div>
                    <h3 class="service-title">Garage Door Repair</h3>
                    <p class="service-description">
                        Expert repair services for broken springs, cables, openers, and more. 
                        Fast diagnosis and professional solutions.
                    </p>
                    <div class="service-features">
                        <span class="feature">✓ Same Day Service</span>
                        <span class="feature">✓ All Brands</span>
                        <span class="feature">✓ Warranty Included</span>
                    </div>
                    <a href="#contact" class="service-link">Get Quote</a>
                </div>

                <div class="service-card">
                    <div class="service-image">
                        <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/garage-door-installation.svg" alt="Garage Door Installation Service" class="service-img">
                    </div>
                    <h3 class="service-title">New Installation</h3>
                    <p class="service-description">
                        Professional installation of new garage doors and openers. 
                        Wide selection of styles and brands to choose from.
                    </p>
                    <div class="service-features">
                        <span class="feature">✓ Free Consultation</span>
                        <span class="feature">✓ Professional Install</span>
                        <span class="feature">✓ Lifetime Support</span>
                    </div>
                    <a href="#contact" class="service-link">Get Quote</a>
                </div>

                <div class="service-card">
                    <div class="service-image">
                        <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/garage-door-maintenance.svg" alt="Garage Door Maintenance Service" class="service-img">
                    </div>
                    <h3 class="service-title">Maintenance</h3>
                    <p class="service-description">
                        Regular maintenance to keep your garage door running smoothly. 
                        Prevent costly repairs with our service plans.
                    </p>
                    <div class="service-features">
                        <span class="feature">✓ Annual Plans</span>
                        <span class="feature">✓ Priority Service</span>
                        <span class="feature">✓ Discounted Repairs</span>
                    </div>
                    <a href="#contact" class="service-link">Get Quote</a>
                </div>

                <div class="service-card">
                    <div class="service-image">
                        <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/emergency-service.svg" alt="24/7 Emergency Garage Door Service" class="service-img">
                    </div>
                    <h3 class="service-title">Emergency Service</h3>
                    <p class="service-description">
                        24/7 emergency repair service for urgent garage door issues. 
                        Fast response when you need it most.
                    </p>
                    <div class="service-features">
                        <span class="feature">✓ 24/7 Availability</span>
                        <span class="feature">✓ Fast Response</span>
                        <span class="feature">✓ Emergency Pricing</span>
                    </div>
                    <a href="tel:+1-555-GARAGE" class="service-link emergency">Call Now</a>
                </div>

                <div class="service-card">
                    <div class="service-icon">
                        <i class="fas fa-car"></i>
                    </div>
                    <h3 class="service-title">Opener Service</h3>
                    <p class="service-description">
                        Garage door opener repair, installation, and programming. 
                        Smart opener solutions available.
                    </p>
                    <div class="service-features">
                        <span class="feature">✓ All Brands</span>
                        <span class="feature">✓ Smart Options</span>
                        <span class="feature">✓ Programming</span>
                    </div>
                    <a href="#contact" class="service-link">Get Quote</a>
                </div>

                <div class="service-card">
                    <div class="service-icon">
                        <i class="fas fa-building"></i>
                    </div>
                    <h3 class="service-title">Commercial Service</h3>
                    <p class="service-description">
                        Commercial garage door solutions for businesses, warehouses, 
                        and industrial facilities.
                    </p>
                    <div class="service-features">
                        <span class="feature">✓ Commercial Grade</span>
                        <span class="feature">✓ Bulk Pricing</span>
                        <span class="feature">✓ Service Contracts</span>
                    </div>
                    <a href="#contact" class="service-link">Get Quote</a>
                </div>
            </div>
        </div>
    </section>

    <!-- Smart Features Section -->
    <section class="smart-features-section" id="smart-features">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">Smart Garage Door Solutions</h2>
                <p class="section-subtitle">
                    Experience the future of garage doors with our interactive tools and smart technology
                </p>
            </div>
            
            <div class="smart-features-grid">
                <!-- Garage Door Visualizer -->
                <div class="smart-feature-card visualizer-card">
                    <div class="feature-header">
                        <div class="feature-icon">
                            <i class="fas fa-eye"></i>
                        </div>
                        <h3>Virtual Door Visualizer</h3>
                        <p>See how different garage doors look on your home</p>
                    </div>
                    
                    <div class="visualizer-container">
                        <div class="house-preview">
                            <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/house-front.jpg" alt="House Front" class="house-image">
                            <div class="garage-door-overlay">
                                <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/door-traditional.jpg" alt="Garage Door" class="door-preview" id="doorPreview">
                            </div>
                        </div>
                        
                        <div class="door-options">
                            <h4>Choose Your Style:</h4>
                            <div class="door-styles">
                                <button class="door-style-btn active" data-door="traditional">
                                    <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/door-traditional-thumb.jpg" alt="Traditional">
                                    <span>Traditional</span>
                                </button>
                                <button class="door-style-btn" data-door="modern">
                                    <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/door-modern-thumb.jpg" alt="Modern">
                                    <span>Modern</span>
                                </button>
                                <button class="door-style-btn" data-door="carriage">
                                    <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/door-carriage-thumb.jpg" alt="Carriage">
                                    <span>Carriage</span>
                                </button>
                                <button class="door-style-btn" data-door="glass">
                                    <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/door-glass-thumb.jpg" alt="Glass">
                                    <span>Glass</span>
                                </button>
                            </div>
                        </div>
                        
                        <div class="visualizer-cta">
                            <button class="btn btn-primary" onclick="requestVisualization()">
                                <i class="fas fa-camera"></i>
                                Upload Your Home Photo
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Instant Quote Calculator -->
                <div class="smart-feature-card calculator-card">
                    <div class="feature-header">
                        <div class="feature-icon">
                            <i class="fas fa-calculator"></i>
                        </div>
                        <h3>Instant Quote Calculator</h3>
                        <p>Get an accurate estimate in seconds</p>
                    </div>
                    
                    <div class="calculator-container">
                        <form class="quote-calculator" id="quoteCalculator">
                            <div class="calc-step active" data-step="1">
                                <h4>What service do you need?</h4>
                                <div class="service-options">
                                    <label class="service-option">
                                        <input type="radio" name="service" value="repair" data-base-price="150">
                                        <div class="option-content">
                                            <i class="fas fa-wrench"></i>
                                            <span>Repair</span>
                                            <small>Starting at $150</small>
                                        </div>
                                    </label>
                                    <label class="service-option">
                                        <input type="radio" name="service" value="installation" data-base-price="800">
                                        <div class="option-content">
                                            <i class="fas fa-plus-circle"></i>
                                            <span>New Installation</span>
                                            <small>Starting at $800</small>
                                        </div>
                                    </label>
                                    <label class="service-option">
                                        <input type="radio" name="service" value="opener" data-base-price="300">
                                        <div class="option-content">
                                            <i class="fas fa-cog"></i>
                                            <span>Opener Service</span>
                                            <small>Starting at $300</small>
                                        </div>
                                    </label>
                                </div>
                                <button type="button" class="calc-next-btn" onclick="nextStep(2)">Next Step</button>
                            </div>
                            
                            <div class="calc-step" data-step="2">
                                <h4>Door specifications:</h4>
                                <div class="spec-options">
                                    <div class="spec-group">
                                        <label>Door Size:</label>
                                        <select name="size" onchange="updatePrice()">
                                            <option value="single" data-multiplier="1">Single (8x7 ft)</option>
                                            <option value="double" data-multiplier="1.5">Double (16x7 ft)</option>
                                            <option value="custom" data-multiplier="2">Custom Size</option>
                                        </select>
                                    </div>
                                    <div class="spec-group">
                                        <label>Material:</label>
                                        <select name="material" onchange="updatePrice()">
                                            <option value="steel" data-multiplier="1">Steel</option>
                                            <option value="wood" data-multiplier="1.8">Wood</option>
                                            <option value="aluminum" data-multiplier="1.3">Aluminum</option>
                                            <option value="composite" data-multiplier="1.6">Composite</option>
                                        </select>
                                    </div>
                                    <div class="spec-group">
                                        <label>Insulation:</label>
                                        <select name="insulation" onchange="updatePrice()">
                                            <option value="none" data-multiplier="1">No Insulation</option>
                                            <option value="basic" data-multiplier="1.2">Basic Insulation</option>
                                            <option value="premium" data-multiplier="1.4">Premium Insulation</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="calc-navigation">
                                    <button type="button" class="calc-prev-btn" onclick="prevStep(1)">Previous</button>
                                    <button type="button" class="calc-next-btn" onclick="nextStep(3)">Next Step</button>
                                </div>
                            </div>
                            
                            <div class="calc-step" data-step="3">
                                <h4>Additional features:</h4>
                                <div class="feature-options">
                                    <label class="feature-option">
                                        <input type="checkbox" name="features" value="smart-opener" data-price="200">
                                        <div class="option-content">
                                            <i class="fas fa-wifi"></i>
                                            <span>Smart Opener</span>
                                            <small>+$200</small>
                                        </div>
                                    </label>
                                    <label class="feature-option">
                                        <input type="checkbox" name="features" value="backup-battery" data-price="150">
                                        <div class="option-content">
                                            <i class="fas fa-battery-full"></i>
                                            <span>Backup Battery</span>
                                            <small>+$150</small>
                                        </div>
                                    </label>
                                    <label class="feature-option">
                                        <input type="checkbox" name="features" value="keypad" data-price="75">
                                        <div class="option-content">
                                            <i class="fas fa-keyboard"></i>
                                            <span>Wireless Keypad</span>
                                            <small>+$75</small>
                                        </div>
                                    </label>
                                    <label class="feature-option">
                                        <input type="checkbox" name="features" value="windows" data-price="100">
                                        <div class="option-content">
                                            <i class="fas fa-window-maximize"></i>
                                            <span>Decorative Windows</span>
                                            <small>+$100</small>
                                        </div>
                                    </label>
                                </div>
                                <div class="calc-navigation">
                                    <button type="button" class="calc-prev-btn" onclick="prevStep(2)">Previous</button>
                                    <button type="button" class="calc-next-btn" onclick="showQuote()">Get Quote</button>
                                </div>
                            </div>
                            
                            <div class="calc-step" data-step="4">
                                <div class="quote-result">
                                    <div class="quote-header">
                                        <i class="fas fa-check-circle"></i>
                                        <h4>Your Estimated Quote</h4>
                                    </div>
                                    <div class="quote-breakdown">
                                        <div class="quote-line">
                                            <span>Base Service:</span>
                                            <span id="basePrice">$0</span>
                                        </div>
                                        <div class="quote-line">
                                            <span>Specifications:</span>
                                            <span id="specPrice">$0</span>
                                        </div>
                                        <div class="quote-line">
                                            <span>Additional Features:</span>
                                            <span id="featuresPrice">$0</span>
                                        </div>
                                        <div class="quote-total">
                                            <span>Total Estimate:</span>
                                            <span id="totalPrice">$0</span>
                                        </div>
                                    </div>
                                    <div class="quote-disclaimer">
                                        <small>*Final price may vary based on site inspection and specific requirements</small>
                                    </div>
                                    <div class="quote-actions">
                                        <button type="button" class="btn btn-primary" onclick="requestQuote()">
                                            <i class="fas fa-calendar"></i>
                                            Schedule Free Consultation
                                        </button>
                                        <button type="button" class="btn btn-secondary" onclick="resetCalculator()">
                                            <i class="fas fa-redo"></i>
                                            Start Over
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            
            <!-- Smart Technology Features -->
            <div class="smart-tech-features">
                <h3>Smart Technology Integration</h3>
                <div class="tech-features-grid">
                    <div class="tech-feature">
                        <div class="tech-icon">
                            <i class="fas fa-mobile-alt"></i>
                        </div>
                        <h4>Smartphone Control</h4>
                        <p>Control your garage door from anywhere with our mobile app</p>
                    </div>
                    <div class="tech-feature">
                        <div class="tech-icon">
                            <i class="fas fa-home"></i>
                        </div>
                        <h4>Smart Home Integration</h4>
                        <p>Works with Alexa, Google Home, and other smart home systems</p>
                    </div>
                    <div class="tech-feature">
                        <div class="tech-icon">
                            <i class="fas fa-video"></i>
                        </div>
                        <h4>Security Monitoring</h4>
                        <p>Built-in camera and motion sensors for enhanced security</p>
                    </div>
                    <div class="tech-feature">
                        <div class="tech-icon">
                            <i class="fas fa-chart-line"></i>
                        </div>
                        <h4>Usage Analytics</h4>
                        <p>Track usage patterns and receive maintenance reminders</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section class="about-section" id="about">
        <div class="container">
            <div class="about-content">
                <div class="about-text">
                    <h2 class="section-title">Why Choose United Garage Doors?</h2>
                    <p class="about-description">
                        With over 15 years of experience serving the community, we've built our 
                        reputation on quality workmanship, honest pricing, and exceptional customer service.
                    </p>
                    
                    <div class="about-stats">
                        <div class="stat-item">
                            <div class="stat-number counter" data-count="5000">0</div>
                            <div class="stat-label">Happy Customers</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number counter" data-count="15">0</div>
                            <div class="stat-label">Years Experience</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number counter" data-count="24">0</div>
                            <div class="stat-label">Hour Service</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number counter" data-count="100">0</div>
                            <div class="stat-label">% Satisfaction</div>
                        </div>
                    </div>

                    <div class="about-features">
                        <div class="feature-row">
                            <i class="fas fa-check-circle"></i>
                            <span>Licensed & Insured Professionals</span>
                        </div>
                        <div class="feature-row">
                            <i class="fas fa-check-circle"></i>
                            <span>Upfront Pricing - No Hidden Fees</span>
                        </div>
                        <div class="feature-row">
                            <i class="fas fa-check-circle"></i>
                            <span>Same Day Service Available</span>
                        </div>
                        <div class="feature-row">
                            <i class="fas fa-check-circle"></i>
                            <span>Warranty on All Work</span>
                        </div>
                    </div>
                </div>
                <div class="about-image">
                    <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/about-team.jpg" 
                         alt="Professional Garage Door Team" 
                         class="about-img">
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials Section -->
    <section class="testimonials-section">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">What Our Customers Say</h2>
                <p class="section-subtitle">
                    Don't just take our word for it - hear from our satisfied customers
                </p>
            </div>
            
            <div class="testimonials-grid">
                <div class="testimonial-card">
                    <div class="testimonial-content">
                        <div class="rating">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                        </div>
                        <blockquote>
                            "Excellent service! They fixed my garage door spring the same day I called. 
                            Professional, fast, and reasonably priced. Highly recommended!"
                        </blockquote>
                        <div class="testimonial-meta">
                            <strong>Sarah Johnson</strong>
                            <span class="location">Brooklyn, NY</span>
                            <span class="service-type">Spring Repair</span>
                        </div>
                    </div>
                </div>

                <div class="testimonial-card">
                    <div class="testimonial-content">
                        <div class="rating">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                        </div>
                        <blockquote>
                            "Had a new garage door installed. The team was professional, clean, 
                            and the door looks amazing. Great value for the quality!"
                        </blockquote>
                        <div class="testimonial-meta">
                            <strong>Mike Rodriguez</strong>
                            <span class="location">Queens, NY</span>
                            <span class="service-type">New Installation</span>
                        </div>
                    </div>
                </div>

                <div class="testimonial-card">
                    <div class="testimonial-content">
                        <div class="rating">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                        </div>
                        <blockquote>
                            "Emergency service at 11 PM when our garage door wouldn't close. 
                            They came out quickly and fixed it perfectly. True professionals!"
                        </blockquote>
                        <div class="testimonial-meta">
                            <strong>Lisa Chen</strong>
                            <span class="location">Manhattan, NY</span>
                            <span class="service-type">Emergency Repair</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Trust & Certifications Section -->
    <section class="trust-section">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">Why Trust United Garage Doors?</h2>
                <p class="section-subtitle">
                    Your peace of mind is our priority. We're fully certified, insured, and committed to excellence.
                </p>
            </div>
            
            <div class="trust-grid">
                <div class="certification-cards">
                    <div class="cert-card">
                        <div class="cert-icon">
                            <i class="fas fa-certificate"></i>
                        </div>
                        <h4>Licensed & Bonded</h4>
                        <p>Fully licensed contractor with comprehensive bonding for your protection</p>
                        <span class="cert-number">License #GD-2024-001</span>
                    </div>
                    
                    <div class="cert-card">
                        <div class="cert-icon">
                            <i class="fas fa-shield-alt"></i>
                        </div>
                        <h4>Fully Insured</h4>
                        <p>$2M liability insurance coverage for complete peace of mind</p>
                        <span class="cert-number">Policy #INS-2024-789</span>
                    </div>
                    
                    <div class="cert-card">
                        <div class="cert-icon">
                            <i class="fas fa-award"></i>
                        </div>
                        <h4>BBB A+ Rated</h4>
                        <p>Better Business Bureau accredited with highest rating</p>
                        <span class="cert-number">Since 2010</span>
                    </div>
                    
                    <div class="cert-card">
                        <div class="cert-icon">
                            <i class="fas fa-tools"></i>
                        </div>
                        <h4>Factory Certified</h4>
                        <p>Authorized dealer and installer for major garage door brands</p>
                        <span class="cert-number">LiftMaster Pro</span>
                    </div>
                </div>
                
                <div class="trust-stats">
                    <div class="trust-stat">
                        <div class="stat-icon">
                            <i class="fas fa-users"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number counter" data-count="5000">0</div>
                            <div class="stat-label">Happy Customers</div>
                        </div>
                    </div>
                    
                    <div class="trust-stat">
                        <div class="stat-icon">
                            <i class="fas fa-star"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">4.9</div>
                            <div class="stat-label">Average Rating</div>
                        </div>
                    </div>
                    
                    <div class="trust-stat">
                        <div class="stat-icon">
                            <i class="fas fa-clock"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number counter" data-count="15">0</div>
                            <div class="stat-label">Years Experience</div>
                        </div>
                    </div>
                    
                    <div class="trust-stat">
                        <div class="stat-icon">
                            <i class="fas fa-handshake"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">100%</div>
                            <div class="stat-label">Satisfaction Rate</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="warranty-guarantee">
                <div class="guarantee-card">
                    <div class="guarantee-icon">
                        <i class="fas fa-shield-check"></i>
                    </div>
                    <div class="guarantee-content">
                        <h3>Our Guarantee</h3>
                        <p>We stand behind our work with a comprehensive warranty on all services and installations. If you're not completely satisfied, we'll make it right.</p>
                        <ul class="guarantee-list">
                            <li><i class="fas fa-check"></i> 2-Year Parts & Labor Warranty</li>
                            <li><i class="fas fa-check"></i> 30-Day Money-Back Guarantee</li>
                            <li><i class="fas fa-check"></i> Lifetime Technical Support</li>
                            <li><i class="fas fa-check"></i> Emergency Service Guarantee</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Before & After Gallery Section -->
    <section class="gallery-section">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">See Our Work in Action</h2>
                <p class="section-subtitle">
                    Real transformations from our recent projects across the metropolitan area
                </p>
            </div>
            
            <div class="gallery-tabs">
                <button class="gallery-tab active" data-category="all">All Projects</button>
                <button class="gallery-tab" data-category="installation">New Installations</button>
                <button class="gallery-tab" data-category="repair">Repairs</button>
                <button class="gallery-tab" data-category="commercial">Commercial</button>
            </div>
            
            <div class="gallery-grid">
                <div class="gallery-item" data-category="installation">
                    <div class="before-after">
                        <div class="before-image">
                            <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/before-1.jpg" alt="Before garage door installation">
                            <span class="image-label">Before</span>
                        </div>
                        <div class="after-image">
                            <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/after-1.jpg" alt="After garage door installation">
                            <span class="image-label">After</span>
                        </div>
                    </div>
                    <div class="gallery-info">
                        <h4>Modern Steel Door Installation</h4>
                        <p>Brooklyn, NY • Residential</p>
                        <span class="project-type">New Installation</span>
                    </div>
                </div>
                
                <div class="gallery-item" data-category="repair">
                    <div class="before-after">
                        <div class="before-image">
                            <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/before-2.jpg" alt="Before garage door repair">
                            <span class="image-label">Before</span>
                        </div>
                        <div class="after-image">
                            <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/after-2.jpg" alt="After garage door repair">
                            <span class="image-label">After</span>
                        </div>
                    </div>
                    <div class="gallery-info">
                        <h4>Spring Replacement & Tune-up</h4>
                        <p>Queens, NY • Residential</p>
                        <span class="project-type">Repair Service</span>
                    </div>
                </div>
                
                <div class="gallery-item" data-category="commercial">
                    <div class="before-after">
                        <div class="before-image">
                            <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/before-3.jpg" alt="Before commercial garage door">
                            <span class="image-label">Before</span>
                        </div>
                        <div class="after-image">
                            <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/after-3.jpg" alt="After commercial garage door">
                            <span class="image-label">After</span>
                        </div>
                    </div>
                    <div class="gallery-info">
                        <h4>Commercial Roll-up Door</h4>
                        <p>Manhattan, NY • Commercial</p>
                        <span class="project-type">Commercial Installation</span>
                    </div>
                </div>
                
                <div class="gallery-item" data-category="installation">
                    <div class="before-after">
                        <div class="before-image">
                            <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/before-4.jpg" alt="Before garage door installation">
                            <span class="image-label">Before</span>
                        </div>
                        <div class="after-image">
                            <img src="<?php echo get_stylesheet_directory_uri(); ?>/images/after-4.jpg" alt="After garage door installation">
                            <span class="image-label">After</span>
                        </div>
                    </div>
                    <div class="gallery-info">
                        <h4>Carriage House Style Door</h4>
                        <p>Staten Island, NY • Residential</p>
                        <span class="project-type">New Installation</span>
                    </div>
                </div>
            </div>
            
            <div class="gallery-cta">
                <p>Ready to transform your garage door?</p>
                <a href="#contact" class="btn btn-primary">Get Your Free Quote</a>
            </div>
        </div>
    </section>

    <!-- Reviews & Social Proof Section -->
    <section class="reviews-section">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">What People Are Saying</h2>
                <p class="section-subtitle">
                    Real reviews from real customers across all major platforms
                </p>
            </div>
            
            <div class="reviews-platforms">
                <div class="platform-reviews">
                    <div class="platform-header">
                        <div class="platform-logo">
                            <i class="fab fa-google"></i>
                        </div>
                        <div class="platform-info">
                            <h4>Google Reviews</h4>
                            <div class="platform-rating">
                                <span class="rating-score">4.9</span>
                                <div class="rating-stars">
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                </div>
                                <span class="review-count">(247 reviews)</span>
                            </div>
                        </div>
                    </div>
                    <div class="recent-reviews">
                        <div class="mini-review">
                            <p>"Outstanding service! Fixed our garage door opener same day."</p>
                            <span>- Jennifer M.</span>
                        </div>
                        <div class="mini-review">
                            <p>"Professional team, fair pricing, highly recommend!"</p>
                            <span>- Robert K.</span>
                        </div>
                    </div>
                </div>
                
                <div class="platform-reviews">
                    <div class="platform-header">
                        <div class="platform-logo">
                            <i class="fab fa-yelp"></i>
                        </div>
                        <div class="platform-info">
                            <h4>Yelp Reviews</h4>
                            <div class="platform-rating">
                                <span class="rating-score">4.8</span>
                                <div class="rating-stars">
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                </div>
                                <span class="review-count">(89 reviews)</span>
                            </div>
                        </div>
                    </div>
                    <div class="recent-reviews">
                        <div class="mini-review">
                            <p>"Best garage door company in NYC. Fast and reliable."</p>
                            <span>- Maria S.</span>
                        </div>
                        <div class="mini-review">
                            <p>"Emergency service was incredible. Came out at midnight!"</p>
                            <span>- David L.</span>
                        </div>
                    </div>
                </div>
                
                <div class="platform-reviews">
                    <div class="platform-header">
                        <div class="platform-logo">
                            <i class="fab fa-facebook"></i>
                        </div>
                        <div class="platform-info">
                            <h4>Facebook Reviews</h4>
                            <div class="platform-rating">
                                <span class="rating-score">4.9</span>
                                <div class="rating-stars">
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                </div>
                                <span class="review-count">(156 reviews)</span>
                            </div>
                        </div>
                    </div>
                    <div class="recent-reviews">
                        <div class="mini-review">
                            <p>"Quality work at fair prices. Will definitely use again."</p>
                            <span>- Amanda T.</span>
                        </div>
                        <div class="mini-review">
                            <p>"Transformed our garage completely. Amazing results!"</p>
                            <span>- Michael R.</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="social-proof-badges">
                <div class="badge-item">
                    <i class="fas fa-trophy"></i>
                    <span>2024 Best of NYC</span>
                </div>
                <div class="badge-item">
                    <i class="fas fa-medal"></i>
                    <span>Angie's List Super Service</span>
                </div>
                <div class="badge-item">
                    <i class="fas fa-star"></i>
                    <span>HomeAdvisor Elite Service</span>
                </div>
                <div class="badge-item">
                    <i class="fas fa-handshake"></i>
                    <span>Nextdoor Neighborhood Favorite</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Service Areas Section -->
    <section class="service-areas-section">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">Areas We Serve</h2>
                <p class="section-subtitle">
                    Professional garage door service throughout the greater metropolitan area
                </p>
            </div>
            
            <div class="cities-grid">
                <div class="city-card">
                    <h3>Manhattan</h3>
                    <p>Complete garage door services in all Manhattan neighborhoods</p>
                </div>
                <div class="city-card">
                    <h3>Brooklyn</h3>
                    <p>Serving all Brooklyn areas with fast, reliable service</p>
                </div>
                <div class="city-card">
                    <h3>Queens</h3>
                    <p>Professional garage door solutions throughout Queens</p>
                </div>
                <div class="city-card">
                    <h3>Bronx</h3>
                    <p>Expert garage door repair and installation in the Bronx</p>
                </div>
                <div class="city-card">
                    <h3>Staten Island</h3>
                    <p>Quality garage door service for Staten Island residents</p>
                </div>
                <div class="city-card">
                    <h3>Long Island</h3>
                    <p>Extending our professional services to Long Island</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section class="contact-section" id="contact">
        <div class="container">
            <div class="contact-content">
                <div class="contact-info">
                    <h2 class="section-title">Get Your Free Quote Today</h2>
                    <p class="contact-description">
                        Ready to fix or upgrade your garage door? Contact us for a free, 
                        no-obligation quote. We respond quickly and provide honest, upfront pricing.
                    </p>
                    
                    <div class="contact-methods">
                        <div class="contact-method">
                            <div class="method-icon">
                                <i class="fas fa-phone"></i>
                            </div>
                            <div class="method-content">
                                <h4>Call Us</h4>
                                <a href="tel:+1-555-GARAGE" class="phone-number">(555) GARAGE</a>
                                <span>Available 24/7 for emergencies</span>
                            </div>
                        </div>
                        
                        <div class="contact-method">
                            <div class="method-icon">
                                <i class="fas fa-envelope"></i>
                            </div>
                            <div class="method-content">
                                <h4>Email Us</h4>
                                <a href="mailto:info@unitedgaragedoors.com">info@unitedgaragedoors.com</a>
                                <span>We respond within 1 hour</span>
                            </div>
                        </div>
                        
                        <div class="contact-method">
                            <div class="method-icon">
                                <i class="fas fa-map-marker-alt"></i>
                            </div>
                            <div class="method-content">
                                <h4>Service Area</h4>
                                <span>NYC & Surrounding Areas</span>
                                <span>Licensed & Insured</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="contact-form-wrapper">
                    <form class="contact-form" id="contact-form">
                        <div class="form-group">
                            <label for="name">Full Name *</label>
                            <input type="text" id="name" name="name" required>
                        </div>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label for="email">Email Address *</label>
                                <input type="email" id="email" name="email" required>
                            </div>
                            <div class="form-group">
                                <label for="phone">Phone Number *</label>
                                <input type="tel" id="phone" name="phone" required>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="service">Service Needed</label>
                            <select id="service" name="service">
                                <option value="">Select a service</option>
                                <option value="repair">Garage Door Repair</option>
                                <option value="installation">New Installation</option>
                                <option value="maintenance">Maintenance</option>
                                <option value="opener">Opener Service</option>
                                <option value="emergency">Emergency Service</option>
                                <option value="commercial">Commercial Service</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="message">Message</label>
                            <textarea id="message" name="message" rows="4" 
                                    placeholder="Please describe your garage door issue or service needs..."></textarea>
                        </div>
                        
                        <button type="submit" class="btn btn-primary btn-large">
                            <i class="fas fa-paper-plane"></i>
                            Get Free Quote
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>

</main>

<script src="<?php echo get_stylesheet_directory_uri(); ?>/js/smart-features.js"></script>
<script src="<?php echo get_stylesheet_directory_uri(); ?>/js/interactive-elements.js"></script>
    <script src="<?php echo get_stylesheet_directory_uri(); ?>/js/mobile-touch.js"></script>
    <script src="<?php echo get_stylesheet_directory_uri(); ?>/js/trust-elements.js"></script>
	<link rel="stylesheet" href="<?php echo get_stylesheet_directory_uri(); ?>/css/advanced-cta.css">
	<script src="<?php echo get_stylesheet_directory_uri(); ?>/js/advanced-cta.js"></script>
</body>
<?php get_footer(); ?>