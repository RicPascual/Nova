/**
 * Advanced CTA Features with Scheduling Integration and Emergency Services
 * Enhances existing CTAs with smart functionality and user experience
 */

class AdvancedCTA {
    constructor() {
        this.init();
        this.setupSchedulingIntegration();
        this.setupEmergencyFeatures();
        this.setupSmartCTAs();
        this.setupAnalytics();
    }

    init() {
        // Initialize advanced CTA features
        this.createFloatingCTA();
        this.setupExitIntentCTA();
        this.setupScrollBasedCTAs();
        this.setupTimeBasedCTAs();
    }

    // Floating Emergency CTA
    createFloatingCTA() {
        const floatingCTA = document.createElement('div');
        floatingCTA.className = 'floating-emergency-cta';
        floatingCTA.innerHTML = `
            <div class="floating-cta-content">
                <div class="emergency-pulse"></div>
                <div class="cta-main">
                    <i class="fas fa-tools"></i>
                    <span class="cta-text">Emergency Service</span>
                    <span class="cta-subtext">24/7 Available</span>
                </div>
                <div class="cta-actions">
                    <a href="tel:+1-555-GARAGE" class="emergency-call-btn" onclick="trackEmergencyCall()">
                        <i class="fas fa-phone"></i>
                        Call Now
                    </a>
                    <button class="schedule-btn" onclick="openSchedulingModal()">
                        <i class="fas fa-calendar"></i>
                        Schedule
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(floatingCTA);
        
        // Show/hide based on scroll position
        this.handleFloatingCTAVisibility();
    }

    handleFloatingCTAVisibility() {
        let lastScrollTop = 0;
        const floatingCTA = document.querySelector('.floating-emergency-cta');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const isScrollingDown = scrollTop > lastScrollTop;
            const isNearBottom = (window.innerHeight + scrollTop) >= document.body.offsetHeight - 1000;
            
            if (isScrollingDown && scrollTop > 300) {
                floatingCTA.classList.add('visible');
            } else if (!isScrollingDown || isNearBottom) {
                floatingCTA.classList.remove('visible');
            }
            
            lastScrollTop = scrollTop;
        });
    }

    // Exit Intent CTA
    setupExitIntentCTA() {
        let exitIntentShown = false;
        
        document.addEventListener('mouseleave', (e) => {
            if (e.clientY <= 0 && !exitIntentShown) {
                this.showExitIntentModal();
                exitIntentShown = true;
            }
        });
    }

    showExitIntentModal() {
        const modal = document.createElement('div');
        modal.className = 'exit-intent-modal';
        modal.innerHTML = `
            <div class="exit-modal-overlay"></div>
            <div class="exit-modal-content">
                <button class="exit-modal-close" onclick="this.closest('.exit-intent-modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
                <div class="exit-modal-header">
                    <h3>Wait! Don't Leave Yet!</h3>
                    <p>Get your FREE garage door estimate before you go</p>
                </div>
                <div class="exit-modal-body">
                    <div class="exit-offer">
                        <div class="offer-badge">Limited Time</div>
                        <h4>FREE Service Call</h4>
                        <p>+ 10% Off Any Repair</p>
                        <div class="offer-value">$89 Value</div>
                    </div>
                    <div class="exit-cta-buttons">
                        <button class="btn btn-primary" onclick="openSchedulingModal(); this.closest('.exit-intent-modal').remove();">
                            <i class="fas fa-calendar"></i>
                            Claim Offer Now
                        </button>
                        <a href="tel:+1-555-GARAGE" class="btn btn-secondary" onclick="trackExitIntentCall()">
                            <i class="fas fa-phone"></i>
                            Call (555) GARAGE
                        </a>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Auto-remove after 30 seconds
        setTimeout(() => {
            if (modal.parentNode) {
                modal.remove();
            }
        }, 30000);
    }

    // Scroll-based CTAs
    setupScrollBasedCTAs() {
        const ctaTriggers = [
            { element: '.services-section', cta: 'service-specific' },
            { element: '.testimonials-section', cta: 'trust-based' },
            { element: '.gallery-section', cta: 'visual-proof' }
        ];
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const trigger = ctaTriggers.find(t => entry.target.matches(t.element));
                    if (trigger) {
                        this.showContextualCTA(trigger.cta);
                    }
                }
            });
        }, { threshold: 0.5 });
        
        ctaTriggers.forEach(trigger => {
            const element = document.querySelector(trigger.element);
            if (element) observer.observe(element);
        });
    }

    showContextualCTA(type) {
        const existingCTA = document.querySelector('.contextual-cta');
        if (existingCTA) existingCTA.remove();
        
        const ctaContent = this.getContextualCTAContent(type);
        const ctaElement = document.createElement('div');
        ctaElement.className = 'contextual-cta';
        ctaElement.innerHTML = ctaContent;
        
        document.body.appendChild(ctaElement);
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (ctaElement.parentNode) {
                ctaElement.classList.add('fade-out');
                setTimeout(() => ctaElement.remove(), 500);
            }
        }, 10000);
    }

    getContextualCTAContent(type) {
        const ctaTemplates = {
            'service-specific': `
                <div class="contextual-cta-content">
                    <div class="cta-icon"><i class="fas fa-wrench"></i></div>
                    <div class="cta-text">
                        <h4>Need This Service?</h4>
                        <p>Get instant pricing & schedule today</p>
                    </div>
                    <button class="btn btn-primary" onclick="openSchedulingModal()">
                        Get Quote Now
                    </button>
                </div>
            `,
            'trust-based': `
                <div class="contextual-cta-content">
                    <div class="cta-icon"><i class="fas fa-star"></i></div>
                    <div class="cta-text">
                        <h4>Join Our Happy Customers</h4>
                        <p>Experience 5-star service yourself</p>
                    </div>
                    <button class="btn btn-primary" onclick="openSchedulingModal()">
                        Book Service
                    </button>
                </div>
            `,
            'visual-proof': `
                <div class="contextual-cta-content">
                    <div class="cta-icon"><i class="fas fa-camera"></i></div>
                    <div class="cta-text">
                        <h4>Transform Your Home</h4>
                        <p>See what we can do for you</p>
                    </div>
                    <button class="btn btn-primary" onclick="openSchedulingModal()">
                        Start Project
                    </button>
                </div>
            `
        };
        
        return ctaTemplates[type] || ctaTemplates['service-specific'];
    }

    // Time-based CTAs
    setupTimeBasedCTAs() {
        const currentHour = new Date().getHours();
        const currentDay = new Date().getDay();
        
        // After hours emergency emphasis
        if (currentHour < 8 || currentHour > 18 || currentDay === 0 || currentDay === 6) {
            this.emphasizeEmergencyService();
        }
        
        // Business hours scheduling emphasis
        if (currentHour >= 8 && currentHour <= 18 && currentDay >= 1 && currentDay <= 5) {
            this.emphasizeScheduling();
        }
    }

    emphasizeEmergencyService() {
        const emergencyBanner = document.createElement('div');
        emergencyBanner.className = 'emergency-hours-banner';
        emergencyBanner.innerHTML = `
            <div class="emergency-banner-content">
                <i class="fas fa-exclamation-triangle"></i>
                <span>After Hours Emergency Service Available</span>
                <a href="tel:+1-555-GARAGE" class="emergency-banner-btn">
                    Call Now: (555) GARAGE
                </a>
            </div>
        `;
        
        document.body.insertBefore(emergencyBanner, document.body.firstChild);
    }

    emphasizeScheduling() {
        const schedulingBanner = document.createElement('div');
        schedulingBanner.className = 'scheduling-hours-banner';
        schedulingBanner.innerHTML = `
            <div class="scheduling-banner-content">
                <i class="fas fa-calendar-check"></i>
                <span>Schedule Your Service Today - Same Day Appointments Available</span>
                <button class="scheduling-banner-btn" onclick="openSchedulingModal()">
                    Book Now
                </button>
            </div>
        `;
        
        document.body.insertBefore(schedulingBanner, document.body.firstChild);
    }

    // Scheduling Integration
    setupSchedulingIntegration() {
        // Create scheduling modal
        this.createSchedulingModal();
    }

    createSchedulingModal() {
        const modal = document.createElement('div');
        modal.id = 'scheduling-modal';
        modal.className = 'scheduling-modal';
        modal.innerHTML = `
            <div class="scheduling-modal-overlay"></div>
            <div class="scheduling-modal-content">
                <div class="scheduling-modal-header">
                    <h3>Schedule Your Service</h3>
                    <button class="scheduling-modal-close" onclick="closeSchedulingModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="scheduling-modal-body">
                    <form id="scheduling-form" class="scheduling-form">
                        <div class="form-step active" data-step="1">
                            <h4>Service Type</h4>
                            <div class="service-options">
                                <label class="service-option">
                                    <input type="radio" name="service_type" value="installation">
                                    <div class="option-content">
                                        <i class="fas fa-plus-circle"></i>
                                        <span>Installation</span>
                                    </div>
                                </label>
                                <label class="service-option">
                                    <input type="radio" name="service_type" value="repair">
                                    <div class="option-content">
                                        <i class="fas fa-wrench"></i>
                                        <span>Repair</span>
                                    </div>
                                </label>
                                <label class="service-option">
                                    <input type="radio" name="service_type" value="maintenance">
                                    <div class="option-content">
                                        <i class="fas fa-cog"></i>
                                        <span>Maintenance</span>
                                    </div>
                                </label>
                                <label class="service-option">
                                    <input type="radio" name="service_type" value="emergency">
                                    <div class="option-content">
                                        <i class="fas fa-exclamation-triangle"></i>
                                        <span>Emergency</span>
                                    </div>
                                </label>
                            </div>
                        </div>
                        
                        <div class="form-step" data-step="2">
                            <h4>Preferred Date & Time</h4>
                            <div class="datetime-selection">
                                <div class="date-picker">
                                    <label>Preferred Date</label>
                                    <input type="date" name="preferred_date" min="${new Date().toISOString().split('T')[0]}" required>
                                </div>
                                <div class="time-slots">
                                    <label>Preferred Time</label>
                                    <div class="time-options">
                                        <label class="time-option">
                                            <input type="radio" name="preferred_time" value="morning">
                                            <span>Morning (8AM-12PM)</span>
                                        </label>
                                        <label class="time-option">
                                            <input type="radio" name="preferred_time" value="afternoon">
                                            <span>Afternoon (12PM-5PM)</span>
                                        </label>
                                        <label class="time-option">
                                            <input type="radio" name="preferred_time" value="evening">
                                            <span>Evening (5PM-8PM)</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="form-step" data-step="3">
                            <h4>Contact Information</h4>
                            <div class="contact-fields">
                                <div class="field-group">
                                    <label>Full Name *</label>
                                    <input type="text" name="full_name" required>
                                </div>
                                <div class="field-group">
                                    <label>Phone Number *</label>
                                    <input type="tel" name="phone" required>
                                </div>
                                <div class="field-group">
                                    <label>Email Address *</label>
                                    <input type="email" name="email" required>
                                </div>
                                <div class="field-group">
                                    <label>Service Address *</label>
                                    <textarea name="address" rows="3" required></textarea>
                                </div>
                                <div class="field-group">
                                    <label>Additional Details</label>
                                    <textarea name="details" rows="3" placeholder="Describe your garage door issue or requirements..."></textarea>
                                </div>
                            </div>
                        </div>
                        
                        <div class="form-navigation">
                            <button type="button" class="btn btn-secondary prev-step" onclick="previousStep()" style="display: none;">
                                <i class="fas fa-arrow-left"></i>
                                Previous
                            </button>
                            <button type="button" class="btn btn-primary next-step" onclick="nextStep()">
                                Next
                                <i class="fas fa-arrow-right"></i>
                            </button>
                            <button type="submit" class="btn btn-primary submit-step" style="display: none;">
                                <i class="fas fa-calendar-check"></i>
                                Schedule Service
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    // Emergency Features
    setupEmergencyFeatures() {
        this.createEmergencyQuickActions();
        this.setupEmergencyDetection();
    }

    createEmergencyQuickActions() {
        const quickActions = document.createElement('div');
        quickActions.className = 'emergency-quick-actions';
        quickActions.innerHTML = `
            <div class="quick-actions-content">
                <h4>Emergency Garage Door Issues?</h4>
                <div class="emergency-scenarios">
                    <button class="emergency-scenario" onclick="handleEmergencyScenario('stuck')">
                        <i class="fas fa-lock"></i>
                        Door Won't Open
                    </button>
                    <button class="emergency-scenario" onclick="handleEmergencyScenario('broken')">
                        <i class="fas fa-exclamation-triangle"></i>
                        Broken Spring
                    </button>
                    <button class="emergency-scenario" onclick="handleEmergencyScenario('security')">
                        <i class="fas fa-shield-alt"></i>
                        Security Issue
                    </button>
                    <button class="emergency-scenario" onclick="handleEmergencyScenario('other')">
                        <i class="fas fa-question-circle"></i>
                        Other Emergency
                    </button>
                </div>
                <div class="emergency-actions">
                    <a href="tel:+1-555-GARAGE" class="btn btn-emergency">
                        <i class="fas fa-phone"></i>
                        Call Emergency Line
                    </a>
                    <button class="btn btn-secondary" onclick="openEmergencyChat()">
                        <i class="fas fa-comments"></i>
                        Live Chat
                    </button>
                </div>
            </div>
        `;
        
        // Add to emergency CTAs when needed
        this.emergencyQuickActions = quickActions;
    }

    setupEmergencyDetection() {
        // Detect emergency keywords in forms
        const formInputs = document.querySelectorAll('textarea, input[type="text"]');
        const emergencyKeywords = ['emergency', 'urgent', 'stuck', 'broken', 'won\'t open', 'security', 'help'];
        
        formInputs.forEach(input => {
            input.addEventListener('input', (e) => {
                const text = e.target.value.toLowerCase();
                const hasEmergencyKeyword = emergencyKeywords.some(keyword => text.includes(keyword));
                
                if (hasEmergencyKeyword) {
                    this.showEmergencyAlert();
                }
            });
        });
    }

    showEmergencyAlert() {
        const alert = document.createElement('div');
        alert.className = 'emergency-alert';
        alert.innerHTML = `
            <div class="emergency-alert-content">
                <i class="fas fa-exclamation-triangle"></i>
                <div class="alert-text">
                    <strong>Emergency Detected!</strong>
                    <p>For immediate assistance, call our 24/7 emergency line</p>
                </div>
                <a href="tel:+1-555-GARAGE" class="btn btn-emergency">
                    Call Now
                </a>
                <button class="alert-close" onclick="this.closest('.emergency-alert').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(alert);
        
        // Auto-remove after 15 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 15000);
    }

    // Smart CTAs
    setupSmartCTAs() {
        this.setupLocationBasedCTAs();
        this.setupBehaviorBasedCTAs();
        this.setupPersonalizedCTAs();
    }

    setupLocationBasedCTAs() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                // In a real implementation, you'd check if the location is in service area
                this.showLocationBasedCTA(true);
            }, () => {
                // Fallback for location denied
                this.showLocationBasedCTA(false);
            });
        }
    }

    showLocationBasedCTA(inServiceArea) {
        const locationCTA = document.createElement('div');
        locationCTA.className = 'location-based-cta';
        
        if (inServiceArea) {
            locationCTA.innerHTML = `
                <div class="location-cta-content">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Great news! We service your area</span>
                    <button class="btn btn-primary" onclick="openSchedulingModal()">
                        Schedule Today
                    </button>
                </div>
            `;
        } else {
            locationCTA.innerHTML = `
                <div class="location-cta-content">
                    <i class="fas fa-phone"></i>
                    <span>Call to check service availability in your area</span>
                    <a href="tel:+1-555-GARAGE" class="btn btn-primary">
                        Call Now
                    </a>
                </div>
            `;
        }
        
        document.body.appendChild(locationCTA);
    }

    setupBehaviorBasedCTAs() {
        let pageViews = parseInt(localStorage.getItem('pageViews') || '0') + 1;
        localStorage.setItem('pageViews', pageViews.toString());
        
        // Show special offer for returning visitors
        if (pageViews >= 3) {
            this.showReturningVisitorCTA();
        }
        
        // Track time on page
        let timeOnPage = 0;
        const timeTracker = setInterval(() => {
            timeOnPage += 1000;
            
            // Show engagement CTA after 2 minutes
            if (timeOnPage === 120000) {
                this.showEngagementCTA();
                clearInterval(timeTracker);
            }
        }, 1000);
    }

    showReturningVisitorCTA() {
        const returningCTA = document.createElement('div');
        returningCTA.className = 'returning-visitor-cta';
        returningCTA.innerHTML = `
            <div class="returning-cta-content">
                <h4>Welcome Back!</h4>
                <p>Ready to get started? We're offering 15% off for returning visitors</p>
                <button class="btn btn-primary" onclick="openSchedulingModal()">
                    Claim Discount
                </button>
            </div>
        `;
        
        document.body.appendChild(returningCTA);
    }

    showEngagementCTA() {
        const engagementCTA = document.createElement('div');
        engagementCTA.className = 'engagement-cta';
        engagementCTA.innerHTML = `
            <div class="engagement-cta-content">
                <h4>Still Looking?</h4>
                <p>Let us help you find the perfect solution</p>
                <div class="engagement-options">
                    <button class="btn btn-primary" onclick="openSchedulingModal()">
                        Get Free Consultation
                    </button>
                    <button class="btn btn-secondary" onclick="openLiveChat()">
                        Chat with Expert
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(engagementCTA);
    }

    setupPersonalizedCTAs() {
        // Track user preferences and show relevant CTAs
        const userPreferences = JSON.parse(localStorage.getItem('userPreferences') || '{}');
        
        // Show personalized CTAs based on previous interactions
        if (userPreferences.serviceType) {
            this.showPersonalizedServiceCTA(userPreferences.serviceType);
        }
    }

    showPersonalizedServiceCTA(serviceType) {
        const personalizedCTA = document.createElement('div');
        personalizedCTA.className = 'personalized-cta';
        personalizedCTA.innerHTML = `
            <div class="personalized-cta-content">
                <h4>Interested in ${serviceType}?</h4>
                <p>Get a personalized quote for your ${serviceType} needs</p>
                <button class="btn btn-primary" onclick="openSchedulingModal('${serviceType}')">
                    Get ${serviceType} Quote
                </button>
            </div>
        `;
        
        document.body.appendChild(personalizedCTA);
    }

    // Analytics
    setupAnalytics() {
        this.trackCTAInteractions();
        this.trackConversions();
    }

    trackCTAInteractions() {
        document.addEventListener('click', (e) => {
            const ctaElement = e.target.closest('.btn, .cta-button, [data-cta]');
            if (ctaElement) {
                const ctaType = ctaElement.dataset.cta || ctaElement.className;
                this.trackEvent('cta_click', {
                    cta_type: ctaType,
                    page_url: window.location.href,
                    timestamp: new Date().toISOString()
                });
            }
        });
    }

    trackConversions() {
        // Track form submissions
        document.addEventListener('submit', (e) => {
            if (e.target.matches('#scheduling-form, .contact-form')) {
                this.trackEvent('conversion', {
                    form_type: e.target.id || 'contact',
                    page_url: window.location.href,
                    timestamp: new Date().toISOString()
                });
            }
        });
        
        // Track phone calls
        document.addEventListener('click', (e) => {
            if (e.target.closest('a[href^="tel:"]')) {
                this.trackEvent('phone_call', {
                    phone_number: e.target.closest('a').href.replace('tel:', ''),
                    page_url: window.location.href,
                    timestamp: new Date().toISOString()
                });
            }
        });
    }

    trackEvent(eventName, data) {
        // Send to analytics (Google Analytics, etc.)
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, data);
        }
        
        // Store locally for debugging
        const events = JSON.parse(localStorage.getItem('ctaEvents') || '[]');
        events.push({ event: eventName, data, timestamp: new Date().toISOString() });
        localStorage.setItem('ctaEvents', JSON.stringify(events.slice(-100))); // Keep last 100 events
    }
}

// Global functions for CTA interactions
function openSchedulingModal(serviceType = '') {
    const modal = document.getElementById('scheduling-modal');
    if (modal) {
        modal.classList.add('active');
        document.body.classList.add('modal-open');
        
        // Pre-select service type if provided
        if (serviceType) {
            const serviceInput = modal.querySelector(`input[value="${serviceType}"]`);
            if (serviceInput) {
                serviceInput.checked = true;
            }
        }
    }
}

function closeSchedulingModal() {
    const modal = document.getElementById('scheduling-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.classList.remove('modal-open');
    }
}

function nextStep() {
    const currentStep = document.querySelector('.form-step.active');
    const nextStep = currentStep.nextElementSibling;
    
    if (nextStep && nextStep.classList.contains('form-step')) {
        currentStep.classList.remove('active');
        nextStep.classList.add('active');
        
        updateStepNavigation();
    }
}

function previousStep() {
    const currentStep = document.querySelector('.form-step.active');
    const prevStep = currentStep.previousElementSibling;
    
    if (prevStep && prevStep.classList.contains('form-step')) {
        currentStep.classList.remove('active');
        prevStep.classList.add('active');
        
        updateStepNavigation();
    }
}

function updateStepNavigation() {
    const currentStep = document.querySelector('.form-step.active');
    const stepNumber = parseInt(currentStep.dataset.step);
    const prevBtn = document.querySelector('.prev-step');
    const nextBtn = document.querySelector('.next-step');
    const submitBtn = document.querySelector('.submit-step');
    
    // Show/hide previous button
    prevBtn.style.display = stepNumber > 1 ? 'inline-flex' : 'none';
    
    // Show/hide next/submit buttons
    if (stepNumber === 3) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        submitBtn.style.display = 'none';
    }
}

function handleEmergencyScenario(scenario) {
    // Track emergency scenario selection
    if (typeof gtag !== 'undefined') {
        gtag('event', 'emergency_scenario', {
            scenario: scenario,
            timestamp: new Date().toISOString()
        });
    }
    
    // Show appropriate emergency response
    const emergencyModal = document.createElement('div');
    emergencyModal.className = 'emergency-scenario-modal';
    emergencyModal.innerHTML = getEmergencyScenarioContent(scenario);
    
    document.body.appendChild(emergencyModal);
}

function getEmergencyScenarioContent(scenario) {
    const scenarios = {
        'stuck': {
            title: 'Door Won\'t Open - Emergency Help',
            content: 'If your garage door won\'t open, don\'t force it. This could be a spring issue or opener malfunction.',
            tips: ['Check if the opener is plugged in', 'Look for broken springs', 'Try manual release'],
            urgency: 'high'
        },
        'broken': {
            title: 'Broken Spring - Immediate Assistance',
            content: 'A broken spring is dangerous and requires immediate professional attention.',
            tips: ['Do not attempt to open the door', 'Keep people and pets away', 'Call immediately'],
            urgency: 'critical'
        },
        'security': {
            title: 'Security Issue - Urgent Response',
            content: 'Security issues with your garage door need immediate attention.',
            tips: ['Secure the area', 'Check for forced entry signs', 'Contact us immediately'],
            urgency: 'critical'
        },
        'other': {
            title: 'Emergency Assistance',
            content: 'We\'re here to help with any garage door emergency.',
            tips: ['Describe your situation when you call', 'Stay safe', 'We\'ll respond quickly'],
            urgency: 'high'
        }
    };
    
    const scenario_data = scenarios[scenario] || scenarios['other'];
    
    return `
        <div class="emergency-scenario-overlay"></div>
        <div class="emergency-scenario-content">
            <div class="emergency-header ${scenario_data.urgency}">
                <h3>${scenario_data.title}</h3>
                <button class="emergency-close" onclick="this.closest('.emergency-scenario-modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="emergency-body">
                <p>${scenario_data.content}</p>
                <div class="emergency-tips">
                    <h4>Safety Tips:</h4>
                    <ul>
                        ${scenario_data.tips.map(tip => `<li>${tip}</li>`).join('')}
                    </ul>
                </div>
                <div class="emergency-actions">
                    <a href="tel:+1-555-GARAGE" class="btn btn-emergency">
                        <i class="fas fa-phone"></i>
                        Call Emergency Line
                    </a>
                    <button class="btn btn-secondary" onclick="openEmergencyChat()">
                        <i class="fas fa-comments"></i>
                        Emergency Chat
                    </button>
                </div>
            </div>
        </div>
    `;
}

function trackEmergencyCall() {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'emergency_call', {
            source: 'emergency_cta',
            timestamp: new Date().toISOString()
        });
    }
}

function trackExitIntentCall() {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'exit_intent_call', {
            source: 'exit_intent_modal',
            timestamp: new Date().toISOString()
        });
    }
}

function openEmergencyChat() {
    // Placeholder for emergency chat integration
    alert('Emergency chat would open here. For immediate assistance, please call (555) GARAGE.');
}

function openLiveChat() {
    // Placeholder for live chat integration
    alert('Live chat would open here. For immediate assistance, please call (555) GARAGE.');
}

// Initialize Advanced CTA when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new AdvancedCTA();
    
    // Handle scheduling form submission
    const schedulingForm = document.getElementById('scheduling-form');
    if (schedulingForm) {
        schedulingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Collect form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Track conversion
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scheduling_form_submit', {
                    service_type: data.service_type,
                    preferred_date: data.preferred_date,
                    preferred_time: data.preferred_time
                });
            }
            
            // Show success message
            showSchedulingSuccess(data);
        });
    }
});

function showSchedulingSuccess(data) {
    const successModal = document.createElement('div');
    successModal.className = 'scheduling-success-modal';
    successModal.innerHTML = `
        <div class="success-modal-overlay"></div>
        <div class="success-modal-content">
            <div class="success-header">
                <i class="fas fa-check-circle"></i>
                <h3>Appointment Requested!</h3>
            </div>
            <div class="success-body">
                <p>Thank you, ${data.full_name}! We've received your ${data.service_type} appointment request.</p>
                <div class="appointment-details">
                    <div class="detail-item">
                        <strong>Service:</strong> ${data.service_type}
                    </div>
                    <div class="detail-item">
                        <strong>Preferred Date:</strong> ${data.preferred_date}
                    </div>
                    <div class="detail-item">
                        <strong>Preferred Time:</strong> ${data.preferred_time}
                    </div>
                </div>
                <p>We'll contact you within 2 hours to confirm your appointment.</p>
                <div class="success-actions">
                    <button class="btn btn-primary" onclick="this.closest('.scheduling-success-modal').remove(); closeSchedulingModal();">
                        Great, Thanks!
                    </button>
                    <a href="tel:+1-555-GARAGE" class="btn btn-secondary">
                        Call if Urgent
                    </a>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(successModal);
}