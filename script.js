// Add smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        console.log('Navigation link clicked:', this.getAttribute('href'));
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add button click handlers
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Initializing buttons');
    
    const buttons = document.querySelectorAll('.btn');
    console.log('Found buttons:', buttons.length);
    
    buttons.forEach((button, index) => {
        console.log(`Setting up button ${index}:`, button.textContent.trim());
        
        button.addEventListener('click', (e) => {
            console.log('Button clicked:', e.target.textContent.trim());
            console.log('Event target:', e.target);
            console.log('Current target:', e.currentTarget);
            
            // Prevent any default behavior
            e.preventDefault();
            e.stopPropagation();
            
            // Add your button functionality here
            if (button.classList.contains('btn--primary')) {
                console.log('Get Started button action');
                // Add Get Started functionality
            } else if (button.classList.contains('btn--learn')) {
                console.log('Learn More button action');
                showLoadingAnimation(button);
            }
        }, { passive: false });
    });

    // Animate the arrow icon with anime.js - infinite circular scroll
    console.log('Initializing arrow animation');
    anime({
        targets: '.arrow-icon',
        translateY: [
            { value: -8, duration: 0 },
            { value: 8, duration: 1200 }
        ],
        opacity: [
            { value: 0, duration: 0 },
            { value: 1, duration: 250, easing: 'easeInQuad' },
            { value: 1, duration: 700 },
            { value: 0, duration: 250, easing: 'easeOutQuad' }
        ],
        easing: 'easeInOutQuad',
        loop: true
    });
    console.log('Arrow animation initialized');
});

// Loading animation function
function showLoadingAnimation(button) {
    console.log('Showing fullscreen loader');
    
    // Create fullscreen loader overlay
    const loaderOverlay = document.createElement('div');
    loaderOverlay.className = 'loader-overlay';
    
    // Generate circles
    const numberOfCircles = 30;
    const svgWidth = 600;
    const svgHeight = 600;
    const centerX = svgWidth / 2;
    const centerY = svgHeight / 2;
    const maxRadius = 280;
    const step = maxRadius / numberOfCircles;
    
    let circlesHTML = '';
    for (let i = 0; i < numberOfCircles; i++) {
        const radius = (i + 1) * step;
        circlesHTML += `<circle class="loader-circle" cx="${centerX}" cy="${centerY}" r="${radius}"></circle>`;
    }
    
    loaderOverlay.innerHTML = `
        <div class="loader-container">
            <svg class="loader-svg" width="${svgWidth}px" height="${svgHeight}px" viewBox="0 0 ${svgWidth} ${svgHeight}">
                <defs>
                    <linearGradient id="circleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#00ff88;stop-opacity:1" />
                        <stop offset="50%" style="stop-color:#f5a623;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#ff4466;stop-opacity:1" />
                    </linearGradient>
                </defs>
                <g id="circles" fill="none">
                    ${circlesHTML}
                </g>
            </svg>
            <div class="loader-text">Loading...</div>
        </div>
    `;
    
    document.body.appendChild(loaderOverlay);
    
    // Animate circles with draw effect
    const circles = document.querySelectorAll('.loader-circle');
    const animationDuration = 5000; // 5 seconds total
    const totalDelay = (circles.length - 1) * 50; // Total stagger delay
    const totalAnimationTime = animationDuration + totalDelay;
    
    circles.forEach((circle, index) => {
        const circumference = 2 * Math.PI * parseFloat(circle.getAttribute('r'));
        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = circumference;
        
        anime({
            targets: circle,
            strokeDashoffset: [
                { value: circumference, duration: 0 },
                { value: 0, duration: animationDuration / 2 },
                { value: -circumference, duration: animationDuration / 2 }
            ],
            easing: 'easeInOutQuad',
            loop: false,
            delay: index * 50
        });
    });
    
    // Fade in overlay
    anime({
        targets: '.loader-overlay',
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuad'
    });
    
    // Remove loader after animation completes
    setTimeout(() => {
        anime({
            targets: '.loader-overlay',
            opacity: 0,
            duration: 500,
            easing: 'easeInQuad',
            complete: () => {
                loaderOverlay.remove();
                console.log('Loading complete!');
            }
        });
    }, totalAnimationTime + 500); // Wait for animation to complete + small buffer
}
