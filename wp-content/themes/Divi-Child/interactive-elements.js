/**
 * Interactive Elements for Garage Door Website
 * Includes animated counters, smooth scroll effects, and enhanced interactions
 */

// Animated Counter Class
class AnimatedCounter {
    constructor(element, options = {}) {
        this.element = element;
        this.target = parseInt(element.dataset.target) || parseInt(element.textContent);
        this.duration = options.duration || 2000;
        this.suffix = element.dataset.suffix || '';
        this.prefix = element.dataset.prefix || '';
        this.hasAnimated = false;
        
        this.init();
    }
    
    init() {
        // Reset to 0
        this.element.textContent = this.prefix + '0' + this.suffix;
        
        // Set up intersection observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.animate();
                    this.hasAnimated = true;
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(this.element);
    }
    
    animate() {
        const startTime = performance.now();
        const startValue = 0;
        const endValue = this.target;
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / this.duration, 1);
            
            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(startValue + (endValue - startValue) * easeOut);
            
            this.element.textContent = this.prefix + currentValue.toLocaleString() + this.suffix;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };
        
        requestAnimationFrame(updateCounter);
    }
}

// Smooth Scroll Handler
class SmoothScroll {
    constructor() {
        this.init();
    }
    
    init() {
        // Handle all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', this.handleClick.bind(this));
        });
        
        // Add scroll indicator functionality
        this.setupScrollIndicator();
    }
    
    handleClick(e) {
        const href = e.currentTarget.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            
            const headerHeight = document.querySelector('.site-header')?.offsetHeight || 80;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }
    
    setupScrollIndicator() {
        const scrollIndicator = document.querySelector('.hero-scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', () => {
                const nextSection = document.querySelector('.services-section') || 
                                  document.querySelector('.smart-features-section');
                if (nextSection) {
                    const headerHeight = document.querySelector('.site-header')?.offsetHeight || 80;
                    window.scrollTo({
                        top: nextSection.offsetTop - headerHeight,
                        behavior: 'smooth'
                    });
                }
            });
        }
    }
}

// Enhanced Service Card Interactions
class ServiceCardEnhancer {
    constructor() {
        this.init();
    }
    
    init() {
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(card => this.enhanceCard(card));
    }
    
    enhanceCard(card) {
        // Add tilt effect on mouse move
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.02)`;
        });
        
        // Reset on mouse leave
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
        
        // Add click ripple effect
        card.addEventListener('click', (e) => {
            this.createRipple(e, card);
        });
    }
    
    createRipple(e, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
            z-index: 1;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
}

// Parallax Scroll Effects
class ParallaxEffects {
    constructor() {
        this.elements = [];
        this.init();
    }
    
    init() {
        // Find elements with parallax data attributes
        document.querySelectorAll('[data-parallax]').forEach(element => {
            this.elements.push({
                element,
                speed: parseFloat(element.dataset.parallax) || 0.5
            });
        });
        
        // Add scroll listener with throttling
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.updateParallax();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }
    
    updateParallax() {
        const scrollTop = window.pageYOffset;
        
        this.elements.forEach(({ element, speed }) => {
            const rect = element.getBoundingClientRect();
            const elementTop = rect.top + scrollTop;
            const elementHeight = rect.height;
            const windowHeight = window.innerHeight;
            
            // Check if element is in viewport
            if (elementTop < scrollTop + windowHeight && elementTop + elementHeight > scrollTop) {
                const yPos = -(scrollTop - elementTop) * speed;
                element.style.transform = `translateY(${yPos}px)`;
            }
        });
    }
}

// Intersection Observer for Animations
class ScrollAnimations {
    constructor() {
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observe elements with animation classes
        document.querySelectorAll('.fade-in, .slide-up, .slide-in-left, .slide-in-right, .scale-in').forEach(el => {
            observer.observe(el);
        });
    }
}

// Loading Animation
class LoadingAnimations {
    constructor() {
        this.init();
    }
    
    init() {
        // Add staggered animations to service cards
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('fade-in');
        });
        
        // Add staggered animations to feature cards
        const featureCards = document.querySelectorAll('.feature-card');
        featureCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.15}s`;
            card.classList.add('slide-up');
        });
        
        // Add animations to testimonials
        const testimonials = document.querySelectorAll('.testimonial-card');
        testimonials.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.2}s`;
            card.classList.add('scale-in');
        });
    }
}

// Initialize all interactive elements when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize animated counters
    document.querySelectorAll('.stat-number, [data-counter]').forEach(element => {
        new AnimatedCounter(element);
    });
    
    // Initialize smooth scroll
    new SmoothScroll();
    
    // Initialize service card enhancements
    new ServiceCardEnhancer();
    
    // Initialize parallax effects
    new ParallaxEffects();
    
    // Initialize scroll animations
    new ScrollAnimations();
    
    // Initialize loading animations
    new LoadingAnimations();
    
    // Add CSS for ripple animation if not exists
    if (!document.querySelector('#ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
});

// Export classes for potential external use
window.InteractiveElements = {
    AnimatedCounter,
    SmoothScroll,
    ServiceCardEnhancer,
    ParallaxEffects,
    ScrollAnimations,
    LoadingAnimations
};