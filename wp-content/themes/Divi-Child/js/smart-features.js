// Smart Features JavaScript

// Door Visualizer Functionality
class DoorVisualizer {
    constructor() {
        this.doorPreview = document.getElementById('doorPreview');
        this.doorButtons = document.querySelectorAll('.door-style-btn');
        this.init();
    }

    init() {
        this.doorButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.changeDoorStyle(e.currentTarget);
            });
        });
    }

    changeDoorStyle(button) {
        // Remove active class from all buttons
        this.doorButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Get door type
        const doorType = button.dataset.door;
        
        // Update door preview image
        if (this.doorPreview) {
            const baseUrl = button.querySelector('img').src.replace('-thumb', '');
            this.doorPreview.src = baseUrl;
            
            // Add animation effect
            this.doorPreview.style.opacity = '0';
            setTimeout(() => {
                this.doorPreview.style.opacity = '1';
            }, 150);
        }
    }
}

// Quote Calculator Functionality
class QuoteCalculator {
    constructor() {
        this.currentStep = 1;
        this.maxStep = 4;
        this.basePrice = 0;
        this.specMultiplier = 1;
        this.featuresPrice = 0;
        this.init();
    }

    init() {
        // Initialize service selection
        const serviceInputs = document.querySelectorAll('input[name="service"]');
        serviceInputs.forEach(input => {
            input.addEventListener('change', () => {
                this.basePrice = parseInt(input.dataset.basePrice);
                this.updatePrice();
            });
        });

        // Initialize feature checkboxes
        const featureInputs = document.querySelectorAll('input[name="features"]');
        featureInputs.forEach(input => {
            input.addEventListener('change', () => {
                this.calculateFeaturesPrice();
                this.updatePrice();
            });
        });
    }

    calculateFeaturesPrice() {
        const checkedFeatures = document.querySelectorAll('input[name="features"]:checked');
        this.featuresPrice = 0;
        checkedFeatures.forEach(feature => {
            this.featuresPrice += parseInt(feature.dataset.price);
        });
    }

    updatePrice() {
        // Get current multipliers
        const sizeSelect = document.querySelector('select[name="size"]');
        const materialSelect = document.querySelector('select[name="material"]');
        const insulationSelect = document.querySelector('select[name="insulation"]');

        let sizeMultiplier = 1;
        let materialMultiplier = 1;
        let insulationMultiplier = 1;

        if (sizeSelect && sizeSelect.selectedOptions[0]) {
            sizeMultiplier = parseFloat(sizeSelect.selectedOptions[0].dataset.multiplier);
        }
        if (materialSelect && materialSelect.selectedOptions[0]) {
            materialMultiplier = parseFloat(materialSelect.selectedOptions[0].dataset.multiplier);
        }
        if (insulationSelect && insulationSelect.selectedOptions[0]) {
            insulationMultiplier = parseFloat(insulationSelect.selectedOptions[0].dataset.multiplier);
        }

        this.specMultiplier = sizeMultiplier * materialMultiplier * insulationMultiplier;
    }

    showStep(stepNumber) {
        // Hide all steps
        document.querySelectorAll('.calc-step').forEach(step => {
            step.classList.remove('active');
        });

        // Show target step
        const targetStep = document.querySelector(`[data-step="${stepNumber}"]`);
        if (targetStep) {
            targetStep.classList.add('active');
            this.currentStep = stepNumber;
        }
    }

    displayQuote() {
        const specPrice = Math.round(this.basePrice * (this.specMultiplier - 1));
        const totalPrice = Math.round(this.basePrice * this.specMultiplier + this.featuresPrice);

        // Update price display
        document.getElementById('basePrice').textContent = `$${this.basePrice}`;
        document.getElementById('specPrice').textContent = `$${specPrice}`;
        document.getElementById('featuresPrice').textContent = `$${this.featuresPrice}`;
        document.getElementById('totalPrice').textContent = `$${totalPrice}`;
    }
}

// Global functions for inline event handlers
function nextStep(stepNumber) {
    if (window.quoteCalculator) {
        window.quoteCalculator.updatePrice();
        window.quoteCalculator.showStep(stepNumber);
    }
}

function prevStep(stepNumber) {
    if (window.quoteCalculator) {
        window.quoteCalculator.showStep(stepNumber);
    }
}

function showQuote() {
    if (window.quoteCalculator) {
        window.quoteCalculator.updatePrice();
        window.quoteCalculator.displayQuote();
        window.quoteCalculator.showStep(4);
    }
}

function resetCalculator() {
    if (window.quoteCalculator) {
        // Reset form
        document.getElementById('quoteCalculator').reset();
        
        // Reset calculator state
        window.quoteCalculator.basePrice = 0;
        window.quoteCalculator.specMultiplier = 1;
        window.quoteCalculator.featuresPrice = 0;
        
        // Show first step
        window.quoteCalculator.showStep(1);
    }
}

function requestQuote() {
    // Simulate quote request
    alert('Thank you for your interest! We will contact you within 24 hours to schedule your free consultation.');
    
    // In a real implementation, this would:
    // 1. Collect user contact information
    // 2. Send quote details to backend
    // 3. Trigger email notifications
    // 4. Redirect to thank you page
}

function requestVisualization() {
    // Simulate photo upload request
    alert('Please email your home photo to info@unitedgaragedoors.com or call (555) GARAGE for a custom visualization!');
    
    // In a real implementation, this would:
    // 1. Open file upload dialog
    // 2. Process uploaded image
    // 3. Generate custom visualization
    // 4. Email results to customer
}

// Smooth scrolling for smart features navigation
function scrollToSmartFeatures() {
    const smartFeaturesSection = document.getElementById('smart-features');
    if (smartFeaturesSection) {
        smartFeaturesSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize door visualizer
    if (document.querySelector('.visualizer-card')) {
        window.doorVisualizer = new DoorVisualizer();
    }
    
    // Initialize quote calculator
    if (document.querySelector('.calculator-card')) {
        window.quoteCalculator = new QuoteCalculator();
    }
    
    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe smart feature cards
    document.querySelectorAll('.smart-feature-card, .tech-feature').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Add some interactive enhancements
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to calculator options
    const options = document.querySelectorAll('.service-option, .feature-option');
    options.forEach(option => {
        option.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        option.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Add click animation to buttons
    const buttons = document.querySelectorAll('.calc-next-btn, .calc-prev-btn, .door-style-btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Add typing effect to quote total
    function animateNumber(element, start, end, duration) {
        const startTime = performance.now();
        
        function updateNumber(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const current = Math.round(start + (end - start) * progress);
            element.textContent = `$${current}`;
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            }
        }
        
        requestAnimationFrame(updateNumber);
    }
    
    // Override the displayQuote method to add animation
    const originalShowQuote = window.showQuote;
    window.showQuote = function() {
        if (originalShowQuote) {
            originalShowQuote();
            
            // Animate the total price
            setTimeout(() => {
                const totalElement = document.getElementById('totalPrice');
                if (totalElement) {
                    const finalPrice = parseInt(totalElement.textContent.replace('$', ''));
                    animateNumber(totalElement, 0, finalPrice, 1000);
                }
            }, 100);
        }
    };
});