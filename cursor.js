/* ========================================
   CUSTOM CURSOR JAVASCRIPT
   Beautiful cursor with smooth following
   ======================================== */

(function() {
    'use strict';
    
    // Only run on desktop devices
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isMobile || hasTouch) {
        console.log('Mobile device detected - cursor disabled');
        return; // Exit on mobile
    }
    
    // Create cursor elements
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    
    const cursorCircle = document.createElement('div');
    cursorCircle.className = 'cursor-circle';
    
    const cursorOutline = document.createElement('div');
    cursorOutline.className = 'cursor-outline';
    
    // Append to body when DOM is ready
    function initCursor() {
        document.body.appendChild(cursorDot);
        document.body.appendChild(cursorCircle);
        document.body.appendChild(cursorOutline);
    }
    
    // Check if DOM is already loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCursor);
    } else {
        initCursor();
    }
    
    // Cursor position variables
    let mouseX = 0;
    let mouseY = 0;
    let dotX = 0;
    let dotY = 0;
    let circleX = 0;
    let circleY = 0;
    let outlineX = 0;
    let outlineY = 0;
    
    // Smoothing factors (lower = smoother/slower)
    const dotSpeed = 1; // Instant
    const circleSpeed = 0.15; // Smooth follow
    const outlineSpeed = 0.08; // Very smooth follow
    
    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Instantly move dot
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
        
        // Create particle trail occasionally
        if (Math.random() > 0.9) {
            createTrailParticle(mouseX, mouseY);
        }
    });
    
    // Smooth animation loop for circle and outline
    function animateCursor() {
        // Calculate distance to target
        const distX = mouseX - circleX;
        const distY = mouseY - circleY;
        
        // Smooth interpolation for circle
        circleX += distX * circleSpeed;
        circleY += distY * circleSpeed;
        
        // Even smoother for outline
        const outlineDistX = mouseX - outlineX;
        const outlineDistY = mouseY - outlineY;
        outlineX += outlineDistX * outlineSpeed;
        outlineY += outlineDistY * outlineSpeed;
        
        // Apply positions
        cursorCircle.style.left = circleX + 'px';
        cursorCircle.style.top = circleY + 'px';
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    // Start animation loop
    animateCursor();
    
    // Create particle trail
    function createTrailParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'cursor-trail';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        document.body.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            particle.remove();
        }, 600);
    }
    
    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        document.body.classList.add('cursor-hidden');
    });
    
    document.addEventListener('mouseenter', () => {
        document.body.classList.remove('cursor-hidden');
    });
    
    // Click effect
    document.addEventListener('mousedown', () => {
        document.body.classList.add('cursor-click');
    });
    
    document.addEventListener('mouseup', () => {
        document.body.classList.remove('cursor-click');
    });
    
    // Hover effects for different elements
    function addHoverListeners() {
        // Links
        const links = document.querySelectorAll('a, button, .cta-button');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-link');
            });
            link.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-link');
            });
        });
        
        // Buttons and CTAs
        const buttons = document.querySelectorAll('button, .custom-cta, .cta-button, .badge');
        buttons.forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-button');
            });
            btn.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-button');
            });
        });
        
        // Images
        const images = document.querySelectorAll('img, .service-icon, .why-icon, .hero-stat');
        images.forEach(img => {
            img.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-image');
            });
            img.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-image');
            });
        });
        
        // Text selection areas
        const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, li');
        textElements.forEach(text => {
            text.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-text');
            });
            text.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-text');
            });
        });
        
        // Hoverable cards
        const cards = document.querySelectorAll('.service-card, .pricing-tier, .why-card, .contact-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            card.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }
    
    // Initialize hover listeners after page loads
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(addHoverListeners, 1000); // Wait for page to fully load
        });
    } else {
        setTimeout(addHoverListeners, 1000);
    }
    
    // Re-apply listeners when new content loads (for dynamic content)
    window.addEventListener('load', () => {
        setTimeout(addHoverListeners, 1500);
    });
    
    // Magnetic effect for special elements
    const magneticElements = document.querySelectorAll('.cta-button, .custom-cta');
    
    magneticElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            element.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translate(0, 0)';
        });
    });
    
    console.log('Custom cursor initialized successfully!');
    
})();