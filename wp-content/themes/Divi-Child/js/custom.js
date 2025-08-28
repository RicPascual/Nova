/**
 * Custom JavaScript for Garage Door Pro Website
 * Enhanced functionality and user experience
 */

(function($) {
    'use strict';

    // Initialize when DOM is ready
    $(document).ready(function() {
        initializeWebsite();
    });

    function initializeWebsite() {
        setupMobileMenu();
        setupSmoothScrolling();
        setupContactTracking();
        setupEmergencyFeatures();
        setupAnimations();
        setupFormEnhancements();
        setupPerformanceOptimizations();
    }

    // Mobile Menu Toggle
    function setupMobileMenu() {
        // Use existing menu toggle button from header.php
        $('.menu-toggle').on('click', function() {
            $(this).toggleClass('active');
            $('.menu-wrapper').toggleClass('active');
            $('.mobile-menu-overlay').toggleClass('active');
            $('body').toggleClass('menu-open');
            
            // Animate hamburger lines
            const hamburgerLines = $(this).find('.hamburger-line');
            if ($(this).hasClass('active')) {
                hamburgerLines.eq(0).css('transform', 'rotate(45deg) translate(6px, 6px)');
                hamburgerLines.eq(1).css('opacity', '0');
                hamburgerLines.eq(2).css('transform', 'rotate(-45deg) translate(6px, -6px)');
            } else {
                hamburgerLines.css({
                    'transform': 'none',
                    'opacity': '1'
                });
            }
        });

        // Close menu when clicking overlay
        $('.mobile-menu-overlay').on('click', function() {
            closeMobileMenu();
        });
        
        // Close menu when clicking menu links
        $('.nav-menu a').on('click', function() {
            closeMobileMenu();
        });
        
        // Close menu on escape key
        $(document).on('keydown', function(e) {
            if (e.key === 'Escape') {
                closeMobileMenu();
            }
        });
        
        function closeMobileMenu() {
            $('.menu-toggle').removeClass('active');
            $('.menu-wrapper').removeClass('active');
            $('.mobile-menu-overlay').removeClass('active');
            $('body').removeClass('menu-open');
            
            // Reset hamburger lines
            $('.hamburger-line').css({
                'transform': 'none',
                'opacity': '1'
            });
        }
        
        // Handle window resize
        $(window).on('resize', function() {
            if ($(window).width() > 768) {
                closeMobileMenu();
            }
        });
    }

    // Smooth Scrolling for Anchor Links
    function setupSmoothScrolling() {
        $('a[href^="#"]').on('click', function(e) {
            const target = $(this.getAttribute('href'));
            if (target.length) {
                e.preventDefault();
                $('html, body').animate({
                    scrollTop: target.offset().top - 80
                }, 800, 'easeInOutQuart');
            }
        });
    }

    // Contact and Conversion Tracking
    function setupContactTracking() {
        // Track phone calls
        $('a[href^="tel:"]').on('click', function() {
            const phoneNumber = $(this).attr('href').replace('tel:', '');
            trackEvent('phone_call', {
                event_category: 'contact',
                event_label: phoneNumber,
                value: 1
            });
        });

        // Track form submissions
        $('form').on('submit', function() {
            const formType = $(this).data('form-type') || 'contact';
            trackEvent('form_submission', {
                event_category: 'lead_generation',
                event_label: formType,
                value: 1
            });
        });

        // Track service page visits
        $('.service-link').on('click', function() {
            const serviceName = $(this).closest('.service-card').find('.service-title').text();
            trackEvent('service_interest', {
                event_category: 'engagement',
                event_label: serviceName,
                value: 1
            });
        });
    }

    // Emergency Service Features
    function setupEmergencyFeatures() {
        const currentHour = new Date().getHours();
        const isAfterHours = currentHour < 8 || currentHour > 18;
        const isWeekend = [0, 6].includes(new Date().getDay());

        if (isAfterHours || isWeekend) {
            showEmergencyBanner();
            highlightEmergencyServices();
        }

        // Emergency contact button
        const emergencyButton = `
            <a href="tel:+1-555-GARAGE" class="emergency-contact-btn" title="24/7 Emergency Service">
                <i class="fas fa-phone"></i>
                <span>Emergency</span>
            </a>
        `;
        $('body').append(emergencyButton);
    }

    function showEmergencyBanner() {
        const banner = `
            <div class="emergency-banner">
                <div class="container">
                    <strong>24/7 Emergency Service Available!</strong> 
                    <a href="tel:+1-555-GARAGE" class="emergency-phone">Call Now: (555) GARAGE</a>
                </div>
            </div>
        `;
        $('body').prepend(banner);
    }

    function highlightEmergencyServices() {
        $('.service-card').each(function() {
            const title = $(this).find('.service-title').text().toLowerCase();
            if (title.includes('emergency') || title.includes('repair')) {
                $(this).addClass('emergency-highlight');
            }
        });
    }

    // Scroll Animations
    function setupAnimations() {
        // Intersection Observer for fade-in animations
        if ('IntersectionObserver' in window) {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in-up');
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            // Observe elements for animation
            $('.service-card, .testimonial-card, .city-card, .about-content > *').each(function() {
                observer.observe(this);
            });
        }

        // Parallax effect for hero section
        $(window).on('scroll', function() {
            const scrolled = $(this).scrollTop();
            const parallax = $('.hero-section');
            const speed = scrolled * 0.5;
            parallax.css('transform', 'translateY(' + speed + 'px)');
        });

        // Counter animation for statistics
        $('.counter').each(function() {
            const $this = $(this);
            const countTo = $this.attr('data-count');
            
            $({ countNum: $this.text() }).animate({
                countNum: countTo
            }, {
                duration: 2000,
                easing: 'linear',
                step: function() {
                    $this.text(Math.floor(this.countNum));
                },
                complete: function() {
                    $this.text(this.countNum);
                }
            });
        });
    }

    // Form Enhancements
    function setupFormEnhancements() {
        // Real-time form validation
        $('input[type="email"]').on('blur', function() {
            const email = $(this).val();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && !emailRegex.test(email)) {
                $(this).addClass('error');
                showFieldError($(this), 'Please enter a valid email address');
            } else {
                $(this).removeClass('error');
                hideFieldError($(this));
            }
        });

        // Phone number formatting
        $('input[type="tel"]').on('input', function() {
            let value = $(this).val().replace(/\D/g, '');
            if (value.length >= 6) {
                value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
            } else if (value.length >= 3) {
                value = value.replace(/(\d{3})(\d{0,3})/, '($1) $2');
            }
            $(this).val(value);
        });

        // Form submission with loading state
        $('form').on('submit', function(e) {
            const $form = $(this);
            const $submitBtn = $form.find('button[type="submit"]');
            
            $submitBtn.prop('disabled', true)
                     .html('<i class="fas fa-spinner fa-spin"></i> Sending...');
            
            // Re-enable after 3 seconds (adjust based on actual form handling)
            setTimeout(function() {
                $submitBtn.prop('disabled', false)
                         .html('Send Message');
            }, 3000);
        });
    }

    function showFieldError($field, message) {
        $field.siblings('.field-error').remove();
        $field.after('<span class="field-error">' + message + '</span>');
    }

    function hideFieldError($field) {
        $field.siblings('.field-error').remove();
    }

    // Performance Optimizations
    function setupPerformanceOptimizations() {
        // Lazy load images
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.remove('lazy');
                            imageObserver.unobserve(img);
                        }
                    }
                });
            });

            $('img[data-src]').each(function() {
                imageObserver.observe(this);
            });
        }

        // Preload critical resources
        const criticalResources = [
            'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;600;700&family=Open+Sans:wght@300;400;500;600;700&display=swap'
        ];

        criticalResources.forEach(function(resource) {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource;
            link.as = 'style';
            document.head.appendChild(link);
        });
    }

    // Analytics and Tracking
    function trackEvent(eventName, parameters) {
        // Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, parameters);
        }

        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('track', eventName, parameters);
        }

        // Console log for debugging
        console.log('Event tracked:', eventName, parameters);
    }

    // Service Worker Registration for PWA features
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function() {
            navigator.serviceWorker.register('/sw.js')
                .then(function(registration) {
                    console.log('SW registered: ', registration);
                })
                .catch(function(registrationError) {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }

    // Click-to-call functionality
    function setupClickToCall() {
        $('.phone-number').each(function() {
            const phoneText = $(this).text();
            const phoneHref = 'tel:' + phoneText.replace(/[^\d]/g, '');
            $(this).wrap('<a href="' + phoneHref + '" class="phone-link"></a>');
        });
    }

    // Initialize click-to-call
    setupClickToCall();

    // Sticky header on scroll
    $(window).on('scroll', function() {
        const scrollTop = $(this).scrollTop();
        const header = $('.site-header');
        
        if (scrollTop > 100) {
            header.addClass('scrolled');
        } else {
            header.removeClass('scrolled');
        }
    });

    // Back to top button
    const backToTopButton = '<button class="back-to-top" title="Back to Top"><i class="fas fa-arrow-up"></i></button>';
    $('body').append(backToTopButton);

    $('.back-to-top').on('click', function() {
        $('html, body').animate({ scrollTop: 0 }, 800);
    });

    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').addClass('visible');
        } else {
            $('.back-to-top').removeClass('visible');
        }
    });

    // Local business schema markup
    function addBusinessSchema() {
        const schema = {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "United Garage Doors",
            "description": "Professional garage door repair, installation, and maintenance services",
            "url": window.location.origin,
            "telephone": "+1-555-GARAGE",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Main Street",
                "addressLocality": "Your City",
                "addressRegion": "Your State",
                "postalCode": "12345",
                "addressCountry": "US"
            },
            "openingHours": "Mo-Fr 08:00-18:00, Sa 09:00-17:00",
            "priceRange": "$$",
            "serviceArea": {
                "@type": "GeoCircle",
                "geoMidpoint": {
                    "@type": "GeoCoordinates",
                    "latitude": "40.7128",
                    "longitude": "-74.0060"
                },
                "geoRadius": "50000"
            }
        };

        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.text = JSON.stringify(schema);
        document.head.appendChild(script);
    }

    // Add business schema
    addBusinessSchema();

})(jQuery);