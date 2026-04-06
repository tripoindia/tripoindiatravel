/* ========================================
   LOADER JAVASCRIPT - FIXED
   Handles progress and smooth page reveal
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    const loader = document.getElementById('loader');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const loadingStatus = document.getElementById('loadingStatus');
    
    let progress = 0;
    const loadingMessages = [
        'Initializing...',
        'Loading resources...',
        'Preparing experience...',
        'Almost there...',
        'Welcome!'
    ];
    
    // Simulate loading progress
    const progressInterval = setInterval(() => {
        if (progress < 100) {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            
            progressFill.style.width = progress + '%';
            progressText.textContent = Math.floor(progress) + '%';
            
            if (progress < 25) {
                loadingStatus.textContent = loadingMessages[0];
            } else if (progress < 50) {
                loadingStatus.textContent = loadingMessages[1];
            } else if (progress < 75) {
                loadingStatus.textContent = loadingMessages[2];
            } else if (progress < 95) {
                loadingStatus.textContent = loadingMessages[3];
            } else {
                loadingStatus.textContent = loadingMessages[4];
            }
        } else {
            clearInterval(progressInterval);
            
            setTimeout(() => {
                hideLoader();
            }, 500);
        }
    }, 80);
    
    // Function to hide loader - FIXED
    function hideLoader() {
        loader.classList.add('fade-out');
        
        setTimeout(() => {
            loader.style.display = 'none';
            loader.style.visibility = 'hidden';
            loader.style.opacity = '0';
            
            // Mark page as loaded
            document.body.classList.add('page-loaded');
            
            // Ensure container is visible
            const container = document.querySelector('.container');
            if (container) {
                container.style.opacity = '1';
                container.style.visibility = 'visible';
            }
        }, 800);
    }
    
    // Minimum load time
    const minimumLoadTime = 3500;
    const startTime = Date.now();
    
    window.addEventListener('load', function() {
        const elapsedTime = Date.now() - startTime;
        const remainingTime = minimumLoadTime - elapsedTime;
        
        if (remainingTime > 0) {
            setTimeout(() => {
                progress = 100;
            }, remainingTime - 500);
        }
    });
});