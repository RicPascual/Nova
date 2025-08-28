/**
 * Trust Elements Interactive Features
 * Handles gallery filtering, review interactions, and trust element animations
 */

(function() {
    'use strict';

    // Initialize when DOM is ready
    document.addEventListener('DOMContentLoaded', function() {
        initTrustElements();
        initGalleryFiltering();
        initReviewsInteraction();
        initCounterAnimations();
        initBeforeAfterSliders();
        initSocialProofTracking();
    });

    /**
     * Initialize trust element animations
     */
    function initTrustElements() {
        const trustCards = document.querySelectorAll('.cert-card, .trust-stat');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationDelay = Math.random() * 0.5 + 's';
                    entry.target.classList.add('animate-in');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px'
        });

        trustCards.forEach(card => {
            observer.observe(card);
        });
    }

    /**
     * Initialize gallery filtering functionality
     */
    function initGalleryFiltering() {
        const galleryTabs = document.querySelectorAll('.gallery-tab');
        const galleryItems = document.querySelectorAll('.gallery-item');

        if (!galleryTabs.length || !galleryItems.length) return;

        // Set first tab as active
        galleryTabs[0].classList.add('active');

        galleryTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const filter = this.dataset.filter;
                
                // Update active tab
                galleryTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');

                // Filter gallery items
                filterGalleryItems(filter, galleryItems);
            });
        });
    }

    /**
     * Filter gallery items based on category
     */
    function filterGalleryItems(filter, items) {
        items.forEach((item, index) => {
            const itemCategory = item.dataset.category;
            const shouldShow = filter === 'all' || itemCategory === filter;
            
            if (shouldShow) {
                setTimeout(() => {
                    item.classList.remove('hidden');
                    item.style.animationDelay = (index * 0.1) + 's';
                }, index * 50);
            } else {
                item.classList.add('hidden');
            }
        });
    }

    /**
     * Initialize reviews interaction
     */
    function initReviewsInteraction() {
        const platformReviews = document.querySelectorAll('.platform-reviews');
        
        platformReviews.forEach(platform => {
            const reviews = platform.querySelectorAll('.mini-review');
            let currentReview = 0;

            if (reviews.length > 1) {
                // Auto-rotate reviews every 5 seconds
                setInterval(() => {
                    reviews[currentReview].style.opacity = '0';
                    currentReview = (currentReview + 1) % reviews.length;
                    
                    setTimeout(() => {
                        reviews.forEach((review, index) => {
                            review.style.display = index === currentReview ? 'block' : 'none';
                            if (index === currentReview) {
                                review.style.opacity = '1';
                            }
                        });
                    }, 300);
                }, 5000);

                // Initially show only first review
                reviews.forEach((review, index) => {
                    review.style.display = index === 0 ? 'block' : 'none';
                });
            }
        });
    }

    /**
     * Initialize counter animations for trust stats
     */
    function initCounterAnimations() {
        const counters = document.querySelectorAll('.stat-number');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        counters.forEach(counter => {
            observer.observe(counter);
        });
    }

    /**
     * Animate counter from 0 to target value
     */
    function animateCounter(element) {
        const target = parseInt(element.textContent.replace(/[^0-9]/g, ''));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format number with commas and preserve any suffix
            const suffix = element.textContent.replace(/[0-9,]/g, '');
            element.textContent = Math.floor(current).toLocaleString() + suffix;
        }, 16);
    }

    /**
     * Initialize before/after image sliders
     */
    function initBeforeAfterSliders() {
        const beforeAfterContainers = document.querySelectorAll('.before-after');
        
        beforeAfterContainers.forEach(container => {
            const beforeImage = container.querySelector('.before-image');
            const afterImage = container.querySelector('.after-image');
            
            if (!beforeImage || !afterImage) return;

            // Create slider handle
            const slider = document.createElement('div');
            slider.className = 'before-after-slider';
            slider.innerHTML = '<div class="slider-handle"><i class="fas fa-arrows-alt-h"></i></div>';
            container.appendChild(slider);

            let isDragging = false;
            let startX = 0;
            let currentPosition = 50;

            // Mouse events
            slider.addEventListener('mousedown', startDrag);
            document.addEventListener('mousemove', drag);
            document.addEventListener('mouseup', stopDrag);

            // Touch events
            slider.addEventListener('touchstart', startDrag);
            document.addEventListener('touchmove', drag);
            document.addEventListener('touchend', stopDrag);

            function startDrag(e) {
                isDragging = true;
                startX = e.type === 'mousedown' ? e.clientX : e.touches[0].clientX;
                container.style.cursor = 'grabbing';
            }

            function drag(e) {
                if (!isDragging) return;
                
                e.preventDefault();
                const currentX = e.type === 'mousemove' ? e.clientX : e.touches[0].clientX;
                const containerRect = container.getBoundingClientRect();
                const containerWidth = containerRect.width;
                const relativeX = currentX - containerRect.left;
                
                currentPosition = Math.max(0, Math.min(100, (relativeX / containerWidth) * 100));
                updateSliderPosition();
            }

            function stopDrag() {
                isDragging = false;
                container.style.cursor = 'grab';
            }

            function updateSliderPosition() {
                beforeImage.style.clipPath = `polygon(0 0, ${currentPosition}% 0, ${currentPosition}% 100%, 0 100%)`;
                afterImage.style.clipPath = `polygon(${currentPosition}% 0, 100% 0, 100% 100%, ${currentPosition}% 100%)`;
                slider.style.left = `${currentPosition}%`;
            }

            // Initialize position
            updateSliderPosition();
        });
    }

    /**
     * Initialize social proof tracking
     */
    function initSocialProofTracking() {
        const badges = document.querySelectorAll('.badge-item');
        
        badges.forEach(badge => {
            badge.addEventListener('click', function() {
                const badgeType = this.dataset.badge;
                
                // Track badge interaction
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'social_proof_click', {
                        'badge_type': badgeType,
                        'event_category': 'trust_elements'
                    });
                }

                // Add visual feedback
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            });
        });
    }

    /**
     * Add CSS for before/after slider
     */
    function addBeforeAfterStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .before-after {
                cursor: grab;
                user-select: none;
            }
            
            .before-after-slider {
                position: absolute;
                top: 0;
                bottom: 0;
                width: 4px;
                background: var(--primary-color);
                cursor: ew-resize;
                z-index: 10;
                transform: translateX(-50%);
            }
            
            .slider-handle {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 40px;
                height: 40px;
                background: var(--primary-color);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 14px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
                transition: all 0.3s ease;
            }
            
            .slider-handle:hover {
                transform: translate(-50%, -50%) scale(1.1);
                box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
            }
            
            .before-after:hover .slider-handle {
                background: var(--secondary-color);
            }
        `;
        document.head.appendChild(style);
    }

    // Add before/after slider styles
    addBeforeAfterStyles();

    /**
     * Lazy load gallery images
     */
    function initLazyLoading() {
        const images = document.querySelectorAll('.gallery-item img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Initialize lazy loading
    initLazyLoading();

    /**
     * Handle gallery lightbox
     */
    function initGalleryLightbox() {
        const galleryImages = document.querySelectorAll('.gallery-item img');
        
        galleryImages.forEach(img => {
            img.addEventListener('click', function() {
                openLightbox(this.src, this.alt);
            });
        });
    }

    /**
     * Open image lightbox
     */
    function openLightbox(src, alt) {
        const lightbox = document.createElement('div');
        lightbox.className = 'gallery-lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-overlay">
                <div class="lightbox-content">
                    <img src="${src}" alt="${alt}">
                    <button class="lightbox-close">&times;</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        // Close lightbox
        const closeBtn = lightbox.querySelector('.lightbox-close');
        const overlay = lightbox.querySelector('.lightbox-overlay');
        
        closeBtn.addEventListener('click', closeLightbox);
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) closeLightbox();
        });
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') closeLightbox();
        });
        
        function closeLightbox() {
            lightbox.remove();
            document.body.style.overflow = '';
        }
    }

    // Initialize gallery lightbox
    initGalleryLightbox();

    /**
     * Add lightbox styles
     */
    function addLightboxStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .gallery-lightbox {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 9999;
                animation: fadeIn 0.3s ease;
            }
            
            .lightbox-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
            }
            
            .lightbox-content {
                position: relative;
                max-width: 90vw;
                max-height: 90vh;
                animation: scaleIn 0.3s ease;
            }
            
            .lightbox-content img {
                width: 100%;
                height: auto;
                max-height: 90vh;
                object-fit: contain;
                border-radius: 10px;
            }
            
            .lightbox-close {
                position: absolute;
                top: -15px;
                right: -15px;
                width: 40px;
                height: 40px;
                background: var(--primary-color);
                color: white;
                border: none;
                border-radius: 50%;
                font-size: 20px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
            }
            
            .lightbox-close:hover {
                background: var(--secondary-color);
                transform: scale(1.1);
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes scaleIn {
                from { transform: scale(0.8); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    // Add lightbox styles
    addLightboxStyles();

})();