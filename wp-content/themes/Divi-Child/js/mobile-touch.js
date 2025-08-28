// Mobile Touch Enhancements for Elite Garage Door Services
// Optimizes touch interactions and mobile user experience

class MobileTouchEnhancer {
    constructor() {
        this.init();
        this.setupTouchEvents();
        this.setupSwipeGestures();
        this.setupPullToRefresh();
        this.setupHapticFeedback();
        this.setupMobileOptimizations();
    }

    init() {
        // Add mobile-specific classes
        document.documentElement.classList.add('mobile-enhanced');
        
        // Detect device capabilities
        this.isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        this.isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
        this.isAndroid = /Android/.test(navigator.userAgent);
        
        if (this.isTouchDevice) {
            document.body.classList.add('touch-device');
        }
        
        if (this.isIOS) {
            document.body.classList.add('ios-device');
        }
        
        if (this.isAndroid) {
            document.body.classList.add('android-device');
        }
    }

    setupTouchEvents() {
        // Enhanced touch feedback for buttons and interactive elements
        const touchElements = document.querySelectorAll('.btn, .service-card, .smart-feature-card, .contact-item');
        
        touchElements.forEach(element => {
            this.addTouchFeedback(element);
        });
    }

    addTouchFeedback(element) {
        let touchStartTime;
        let touchTimer;
        
        element.addEventListener('touchstart', (e) => {
            touchStartTime = Date.now();
            element.classList.add('touch-active');
            
            // Add haptic feedback
            this.triggerHapticFeedback('light');
            
            // Long press detection
            touchTimer = setTimeout(() => {
                if (element.classList.contains('service-card')) {
                    this.showServiceDetails(element);
                    this.triggerHapticFeedback('medium');
                }
            }, 500);
        }, { passive: true });
        
        element.addEventListener('touchend', (e) => {
            clearTimeout(touchTimer);
            element.classList.remove('touch-active');
            
            const touchDuration = Date.now() - touchStartTime;
            
            // Quick tap animation
            if (touchDuration < 200) {
                element.classList.add('quick-tap');
                setTimeout(() => {
                    element.classList.remove('quick-tap');
                }, 150);
            }
        }, { passive: true });
        
        element.addEventListener('touchcancel', () => {
            clearTimeout(touchTimer);
            element.classList.remove('touch-active');
        }, { passive: true });
    }

    setupSwipeGestures() {
        let startX, startY, startTime;
        
        document.addEventListener('touchstart', (e) => {
            const touch = e.touches[0];
            startX = touch.clientX;
            startY = touch.clientY;
            startTime = Date.now();
        }, { passive: true });
        
        document.addEventListener('touchend', (e) => {
            if (!startX || !startY) return;
            
            const touch = e.changedTouches[0];
            const endX = touch.clientX;
            const endY = touch.clientY;
            const endTime = Date.now();
            
            const deltaX = endX - startX;
            const deltaY = endY - startY;
            const deltaTime = endTime - startTime;
            
            // Swipe detection (minimum distance and maximum time)
            if (Math.abs(deltaX) > 50 && deltaTime < 300) {
                if (deltaX > 0) {
                    this.handleSwipeRight();
                } else {
                    this.handleSwipeLeft();
                }
            }
            
            // Reset values
            startX = startY = null;
        }, { passive: true });
    }

    handleSwipeRight() {
        // Navigate to previous section or show navigation menu
        const currentSection = this.getCurrentSection();
        if (currentSection) {
            this.navigateToPreviousSection(currentSection);
        }
    }

    handleSwipeLeft() {
        // Navigate to next section
        const currentSection = this.getCurrentSection();
        if (currentSection) {
            this.navigateToNextSection(currentSection);
        }
    }

    getCurrentSection() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + window.innerHeight / 2;
        
        for (let section of sections) {
            const rect = section.getBoundingClientRect();
            const sectionTop = rect.top + window.scrollY;
            const sectionBottom = sectionTop + rect.height;
            
            if (scrollPosition >= sectionTop && scrollPosition <= sectionBottom) {
                return section;
            }
        }
        return null;
    }

    navigateToPreviousSection(currentSection) {
        const sections = Array.from(document.querySelectorAll('section[id]'));
        const currentIndex = sections.indexOf(currentSection);
        
        if (currentIndex > 0) {
            const previousSection = sections[currentIndex - 1];
            this.smoothScrollTo(previousSection);
        }
    }

    navigateToNextSection(currentSection) {
        const sections = Array.from(document.querySelectorAll('section[id]'));
        const currentIndex = sections.indexOf(currentSection);
        
        if (currentIndex < sections.length - 1) {
            const nextSection = sections[currentIndex + 1];
            this.smoothScrollTo(nextSection);
        }
    }

    smoothScrollTo(element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }

    setupPullToRefresh() {
        let startY = 0;
        let pullDistance = 0;
        const threshold = 100;
        
        const pullIndicator = this.createPullIndicator();
        
        document.addEventListener('touchstart', (e) => {
            if (window.scrollY === 0) {
                startY = e.touches[0].clientY;
            }
        }, { passive: true });
        
        document.addEventListener('touchmove', (e) => {
            if (window.scrollY === 0 && startY) {
                pullDistance = e.touches[0].clientY - startY;
                
                if (pullDistance > 0) {
                    e.preventDefault();
                    
                    const progress = Math.min(pullDistance / threshold, 1);
                    pullIndicator.style.transform = `translateY(${pullDistance * 0.5}px) scale(${progress})`;
                    pullIndicator.style.opacity = progress;
                    
                    if (pullDistance > threshold) {
                        pullIndicator.classList.add('ready-to-refresh');
                    } else {
                        pullIndicator.classList.remove('ready-to-refresh');
                    }
                }
            }
        });
        
        document.addEventListener('touchend', () => {
            if (pullDistance > threshold) {
                this.refreshPage();
            }
            
            // Reset pull indicator
            pullIndicator.style.transform = 'translateY(-100px) scale(0)';
            pullIndicator.style.opacity = '0';
            pullIndicator.classList.remove('ready-to-refresh');
            
            startY = 0;
            pullDistance = 0;
        }, { passive: true });
    }

    createPullIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'pull-to-refresh-indicator';
        indicator.innerHTML = `
            <div class="refresh-icon">
                <i class="fas fa-sync-alt"></i>
            </div>
            <div class="refresh-text">Pull to refresh</div>
        `;
        
        document.body.appendChild(indicator);
        return indicator;
    }

    refreshPage() {
        // Show loading state
        const indicator = document.querySelector('.pull-to-refresh-indicator');
        indicator.classList.add('refreshing');
        
        // Simulate refresh (in a real app, this would reload content)
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    }

    setupHapticFeedback() {
        // Check if haptic feedback is supported
        this.hapticSupported = 'vibrate' in navigator;
    }

    triggerHapticFeedback(intensity = 'light') {
        if (!this.hapticSupported) return;
        
        const patterns = {
            light: [10],
            medium: [20],
            heavy: [30],
            success: [10, 50, 10],
            error: [50, 50, 50]
        };
        
        navigator.vibrate(patterns[intensity] || patterns.light);
    }

    setupMobileOptimizations() {
        // Prevent zoom on input focus (iOS)
        if (this.isIOS) {
            const inputs = document.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                input.addEventListener('focus', () => {
                    document.querySelector('meta[name="viewport"]').setAttribute(
                        'content', 
                        'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
                    );
                });
                
                input.addEventListener('blur', () => {
                    document.querySelector('meta[name="viewport"]').setAttribute(
                        'content', 
                        'width=device-width, initial-scale=1.0'
                    );
                });
            });
        }
        
        // Add safe area support for devices with notches
        this.addSafeAreaSupport();
        
        // Optimize scroll performance
        this.optimizeScrolling();
        
        // Add touch-friendly button sizing
        this.optimizeButtonSizes();
    }

    addSafeAreaSupport() {
        // Add CSS custom properties for safe areas
        const style = document.createElement('style');
        style.textContent = `
            :root {
                --safe-area-inset-top: env(safe-area-inset-top, 0px);
                --safe-area-inset-right: env(safe-area-inset-right, 0px);
                --safe-area-inset-bottom: env(safe-area-inset-bottom, 0px);
                --safe-area-inset-left: env(safe-area-inset-left, 0px);
            }
            
            .safe-area-top {
                padding-top: var(--safe-area-inset-top);
            }
            
            .safe-area-bottom {
                padding-bottom: var(--safe-area-inset-bottom);
            }
        `;
        document.head.appendChild(style);
    }

    optimizeScrolling() {
        // Add momentum scrolling for iOS
        document.body.style.webkitOverflowScrolling = 'touch';
        
        // Prevent overscroll bounce on body
        document.body.style.overscrollBehavior = 'none';
    }

    optimizeButtonSizes() {
        const buttons = document.querySelectorAll('.btn, button, .service-card, .contact-item');
        
        buttons.forEach(button => {
            const rect = button.getBoundingClientRect();
            
            // Ensure minimum touch target size (44px x 44px)
            if (rect.width < 44 || rect.height < 44) {
                button.style.minWidth = '44px';
                button.style.minHeight = '44px';
                button.classList.add('touch-optimized');
            }
        });
    }

    showServiceDetails(serviceCard) {
        // Show detailed service information in a mobile-friendly modal
        const serviceTitle = serviceCard.querySelector('h3')?.textContent || 'Service';
        const serviceDescription = serviceCard.querySelector('p')?.textContent || 'Professional garage door service';
        
        const modal = document.createElement('div');
        modal.className = 'mobile-service-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${serviceTitle}</h3>
                    <button class="close-modal" aria-label="Close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <p>${serviceDescription}</p>
                    <div class="modal-actions">
                        <button class="btn btn-primary" onclick="window.location.href='tel:+1-555-GARAGE'">
                            <i class="fas fa-phone"></i> Call Now
                        </button>
                        <button class="btn btn-secondary" onclick="document.querySelector('#contact').scrollIntoView({behavior: 'smooth'})">
                            <i class="fas fa-envelope"></i> Get Quote
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal functionality
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        // Animate in
        setTimeout(() => {
            modal.classList.add('show');
        }, 10);
    }
}

// Initialize mobile touch enhancements when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new MobileTouchEnhancer();
    });
} else {
    new MobileTouchEnhancer();
}

// Export for potential use in other scripts
window.MobileTouchEnhancer = MobileTouchEnhancer;