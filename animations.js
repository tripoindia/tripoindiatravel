/* ========================================
   3D ELEMENTS & ANTI-GRAVITY ANIMATIONS
   FIXED: Reduced effects, smooth scroll, no overlap
   ======================================== */

(function() {
    'use strict';
    
    console.log('Initializing optimized animations...');
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth <= 768;
    
    if (prefersReducedMotion) {
        console.log('Reduced motion preferred - minimal animations');
        return;
    }
    
    // ==========================================
    // FLOATING ORBS - REDUCED, BACKGROUND ONLY
    // ==========================================
    
    function createFloatingOrbs() {
        if (isMobile) return; // Skip on mobile
        
        const sections = document.querySelectorAll('.section');
        
        sections.forEach((section, index) => {
            // Only 1-2 small orbs per section
            const orbCount = 1 + Math.floor(Math.random());
            
            for (let i = 0; i < orbCount; i++) {
                const orb = document.createElement('div');
                orb.className = 'floating-orb';
                
                // Random positioning - keep away from center
                const top = 10 + Math.random() * 30;
                const left = Math.random() > 0.5 ? Math.random() * 15 : 85 + Math.random() * 10;
                const size = 80 + Math.random() * 60;
                
                orb.style.top = top + '%';
                orb.style.left = left + '%';
                orb.style.width = size + 'px';
                orb.style.height = size + 'px';
                orb.style.zIndex = '1';
                
                section.style.position = 'relative';
                section.insertBefore(orb, section.firstChild);
            }
        });
    }
    
    // ==========================================
    // SCROLL REVEAL - SIMPLE FADE IN
    // ==========================================
    
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.service-card, .why-card');
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        revealElements.forEach(element => {
            element.classList.add('scroll-reveal');
            observer.observe(element);
        });
    }
    
    // ==========================================
    // GLASSMORPHISM OVERLAY - NO POINTER BLOCKING
    // ==========================================
    
    function addGlassmorphism() {
        if (isMobile) return; // Skip on mobile
        
        const cards = document.querySelectorAll('.service-card, .pricing-tier, .why-card');
        
        cards.forEach(card => {
            if (!card.querySelector('.glass-overlay')) {
                const overlay = document.createElement('div');
                overlay.className = 'glass-overlay';
                overlay.style.pointerEvents = 'none';
                overlay.style.zIndex = '1';
                
                card.style.position = 'relative';
                card.insertBefore(overlay, card.firstChild);
                
                // Ensure content is above overlay
                Array.from(card.children).forEach((child, index) => {
                    if (index > 0) {
                        child.style.position = 'relative';
                        child.style.zIndex = '10';
                    }
                });
            }
        });
    }
    
    // ==========================================
    // SCROLL TO TOP BUTTON
    // ==========================================
    
    function createScrollToTop() {
        const scrollBtn = document.createElement('button');
        scrollBtn.className = 'scroll-to-top';
        scrollBtn.innerHTML = '↑';
        scrollBtn.setAttribute('aria-label', 'Scroll to top');
        document.body.appendChild(scrollBtn);
        
        // Show/hide based on scroll position
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                scrollBtn.classList.add('visible');
            } else {
                scrollBtn.classList.remove('visible');
            }
        });
        
        // Scroll to top on click
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ==========================================
    // FIX CTA CLICK EVENTS
    // ==========================================
    
    function fixCTAClicks() {
        // Ensure all CTAs are clickable
        const ctas = document.querySelectorAll('.custom-cta, .cta-button, a[href*="wa.me"]');
        
        ctas.forEach(cta => {
            cta.style.position = 'relative';
            cta.style.zIndex = '1000';
            cta.style.pointerEvents = 'auto';
            cta.style.cursor = 'pointer';
            
            // If it's a div with text, convert to link
            if (cta.classList.contains('custom-cta') && cta.tagName === 'DIV') {
                cta.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    // Open WhatsApp
                    window.open('https://wa.me/918017417662?text=Hi%20Trip-O-India,%20I\'d%20like%20to%20discuss%20customized%20digital%20marketing%20solutions%20for%20my%20travel%20business!', '_blank');
                });
            }
        });
        
        console.log('Fixed ' + ctas.length + ' CTA buttons');
    }
    
    // ==========================================
    // REMOVE POINTER BLOCKING
    // ==========================================
    
    function removePointerBlocking() {
        // Ensure overlays don't block clicks
        const overlays = document.querySelectorAll('.glass-overlay, .floating-orb, .floating-element');
        overlays.forEach(overlay => {
            overlay.style.pointerEvents = 'none';
        });
        
        // Ensure interactive elements are clickable
        const interactive = document.querySelectorAll('a, button, .ripple-container, .custom-cta, .cta-button');
        interactive.forEach(element => {
            element.style.pointerEvents = 'auto';
            element.style.cursor = 'pointer';
        });
    }
    
    // ==========================================
    // INITIALIZE ALL
    // ==========================================
    
    function initAll() {
        console.log('Setting up optimized environment...');
        
        if (!isMobile) {
            createFloatingOrbs();
            addGlassmorphism();
        }
        
        initScrollReveal();
        createScrollToTop();
        fixCTAClicks();
        removePointerBlocking();
        
        console.log('Optimized animations initialized!');
    }
    
    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll);
    } else {
        initAll();
    }
    
    // Re-run fixes after page fully loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            fixCTAClicks();
            removePointerBlocking();
            addGlassmorphism();
        }, 500);
    });
    
})();