/* ========================================
   MOBILE TOUCH RIPPLE JAVASCRIPT
   Beautiful ripple effects on touch
   ======================================== */

(function() {
    'use strict';
    
    // Check if device supports touch
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) {
        console.log('Non-touch device - ripple effects disabled');
        return; // Exit if not a touch device
    }
    
    console.log('Touch device detected - enabling ripple effects');
    
    // Elements that should have ripple effect
    const rippleSelectors = [
        'button',
        'a',
        '.service-card',
        '.pricing-tier',
        '.why-card',
        '.contact-card',
        '.cta-button',
        '.custom-cta',
        '.badge',
        '.hero-stat',
        '.tier-features li',
        '.service-features li',
        '.verification-badges .badge',
        '.contact-card',
        '.lead-info-badge'
    ];
    
    // Color schemes for different sections
    const sectionColors = {
        'section-vibrant-1': 'ripple-orange',
        'section-vibrant-2': 'ripple-green',
        'section-vibrant-3': 'ripple-pink',
        'section-vibrant-4': 'ripple-blue',
        'section-vibrant-5': 'ripple-gold',
        'hero': 'ripple-purple',
        'contact-section': 'ripple-orange'
    };
    
    // Initialize ripple containers
    function initRippleContainers() {
        rippleSelectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                if (!element.classList.contains('ripple-container')) {
                    element.classList.add('ripple-container');
                }
            });
        });
    }
    
    // Create ripple effect
    function createRipple(event, element) {
        // Get touch/click position
        const rect = element.getBoundingClientRect();
        let x, y;
        
        if (event.type === 'touchstart' || event.type === 'touchmove') {
            const touch = event.touches[0] || event.changedTouches[0];
            x = touch.clientX - rect.left;
            y = touch.clientY - rect.top;
        } else {
            x = event.clientX - rect.left;
            y = event.clientY - rect.top;
        }
        
        // Create ripple element
        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        
        // Determine ripple color based on parent section
        const colorClass = getColorClass(element);
        if (colorClass) {
            ripple.classList.add(colorClass);
        }
        
        // Enhanced ripple for CTAs and buttons
        if (element.classList.contains('cta-button') || 
            element.classList.contains('custom-cta') ||
            element.tagName.toLowerCase() === 'button') {
            ripple.classList.add('ripple-enhanced');
        }
        
        // Calculate size based on element dimensions
        const size = Math.max(rect.width, rect.height) * 2;
        
        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        // Add ripple to element
        element.appendChild(ripple);
        
        // Add pressed state to container
        element.classList.add('pressed');
        
        // Remove ripple after animation
        setTimeout(() => {
            ripple.classList.add('removing');
            setTimeout(() => {
                ripple.remove();
            }, 300);
        }, 800);
        
        // Remove pressed state
        setTimeout(() => {
            element.classList.remove('pressed');
        }, 100);
    }
    
    // Get color class based on parent section
    function getColorClass(element) {
        let parent = element;
        while (parent) {
            for (const [sectionClass, colorClass] of Object.entries(sectionColors)) {
                if (parent.classList && parent.classList.contains(sectionClass)) {
                    return colorClass;
                }
            }
            parent = parent.parentElement;
        }
        return 'ripple-blue'; // Default color
    }
    
    // Add touch glow effect
    function createTouchGlow(event, element) {
        const rect = element.getBoundingClientRect();
        const touch = event.touches[0] || event.changedTouches[0];
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;
        
        const glow = document.createElement('div');
        glow.className = 'touch-glow';
        glow.style.width = '100px';
        glow.style.height = '100px';
        glow.style.left = x + 'px';
        glow.style.top = y + 'px';
        
        element.appendChild(glow);
        
        setTimeout(() => {
            glow.remove();
        }, 600);
    }
    
    // Handle touch start
    function handleTouchStart(event) {
        const element = event.currentTarget;
        
        // Create ripple
        createRipple(event, element);
        
        // Create glow for special elements
        if (element.classList.contains('hero-stat') || 
            element.classList.contains('contact-card')) {
            createTouchGlow(event, element);
        }
    }
    
    // Handle long press
    let longPressTimer;
    function handleLongPress(event) {
        const element = event.currentTarget;
        
        longPressTimer = setTimeout(() => {
            // Create continuous ripple for long press
            const ripple = document.createElement('div');
            ripple.className = 'ripple ripple-long-press';
            
            const rect = element.getBoundingClientRect();
            const touch = event.touches[0];
            const x = touch.clientX - rect.left;
            const y = touch.clientY - rect.top;
            
            ripple.style.width = '200px';
            ripple.style.height = '200px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            element.appendChild(ripple);
            
            // Vibrate if supported
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
            
            setTimeout(() => {
                ripple.remove();
            }, 1500);
        }, 500);
    }
    
    function clearLongPress() {
        if (longPressTimer) {
            clearTimeout(longPressTimer);
        }
    }
    
    // Attach event listeners to ripple containers
    function attachRippleListeners() {
        const containers = document.querySelectorAll('.ripple-container');
        
        containers.forEach(container => {
            // Remove existing listeners to avoid duplicates
            container.removeEventListener('touchstart', handleTouchStart);
            
            // Add touch listeners
            container.addEventListener('touchstart', handleTouchStart, { passive: true });
            
            // Long press for special elements
            if (container.classList.contains('service-card') || 
                container.classList.contains('pricing-tier')) {
                container.addEventListener('touchstart', handleLongPress, { passive: true });
                container.addEventListener('touchend', clearLongPress, { passive: true });
                container.addEventListener('touchmove', clearLongPress, { passive: true });
            }
        });
    }
    
    // Initialize on page load
    function init() {
        initRippleContainers();
        attachRippleListeners();
        console.log('Ripple effects initialized');
    }
    
    // Run initialization
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Re-initialize when new content loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            initRippleContainers();
            attachRippleListeners();
        }, 1000);
    });
    
    // Add ripple to entire page background on tap
    document.body.addEventListener('touchstart', (e) => {
        // Only if tapping on body directly (not on interactive elements)
        if (e.target === document.body || e.target.classList.contains('section')) {
            const touch = e.touches[0];
            const ripple = document.createElement('div');
            ripple.className = 'ripple';
            ripple.style.position = 'fixed';
            ripple.style.width = '300px';
            ripple.style.height = '300px';
            ripple.style.left = touch.clientX + 'px';
            ripple.style.top = touch.clientY + 'px';
            ripple.style.zIndex = '1';
            
            document.body.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 800);
        }
    }, { passive: true });
    
    // Multi-touch support
    document.addEventListener('touchstart', (e) => {
        if (e.touches.length > 1) {
            // Create ripple for each touch point
            Array.from(e.touches).forEach((touch, index) => {
                setTimeout(() => {
                    const ripple = document.createElement('div');
                    ripple.className = 'ripple ripple-multi';
                    ripple.style.position = 'fixed';
                    ripple.style.width = '200px';
                    ripple.style.height = '200px';
                    ripple.style.left = touch.clientX + 'px';
                    ripple.style.top = touch.clientY + 'px';
                    ripple.style.zIndex = '1';
                    
                    document.body.appendChild(ripple);
                    
                    setTimeout(() => {
                        ripple.remove();
                    }, 1000);
                }, index * 50);
            });
        }
    }, { passive: true });
    
    console.log('Mobile ripple effects ready!');
    
})();