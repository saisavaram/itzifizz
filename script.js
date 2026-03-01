// ===================================
// GSAP ScrollTrigger Setup
// ===================================
gsap.registerPlugin(ScrollTrigger);

console.log('🚀 GSAP Version:', gsap.version);

// ===================================
// Hero Headline Animation
// ===================================
function animateHeadline() {
    const letters = document.querySelectorAll('.headline span');
    
    gsap.fromTo(letters, 
        {
            opacity: 0,
            y: 100,
            rotationX: -90
        },
        {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 1,
            stagger: 0.05,
            ease: 'power3.out'
        }
    );
}

// ===================================
// Stats Animation
// ===================================
function animateStats() {
    const stats = document.querySelectorAll('.stat-item');
    
    gsap.fromTo(stats,
        {
            opacity: 0,
            y: 50
        },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            delay: 0.5,
            ease: 'power2.out'
        }
    );
}

// ===================================
// Gallery Scroll Animation - ONE TIMELINE
// ===================================
function setupGalleryAnimation() {
    const images = gsap.utils.toArray('.album-image');
    
    if (images.length === 0) {
        console.warn('⚠️ No images found');
        return;
    }
    
    console.log(`✅ Found ${images.length} images`);
    
    // Position and rotation config for each image
    const imageConfig = [
        { left: '20%', top: '35%', rotation: -6 },   // Image 1 - Left top
        { left: '80%', top: '35%', rotation: 4 },    // Image 2 - Right top
        { left: '25%', top: '70%', rotation: -3 },   // Image 3 - Left bottom
        { left: '75%', top: '65%', rotation: 5 }     // Image 4 - Right bottom
    ];
    
    // ONE timeline with pinned gallery
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.gallery-section',
            start: 'top top',
            end: '+=3000',  // Fixed pixel distance
            scrub: true,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            onEnter: () => console.log('🎬 Gallery pinned'),
            onLeave: () => console.log('✓ Gallery unpinned')
        }
    });
    
    // Animate each image sequentially in the timeline
    images.forEach((img, index) => {
        const config = imageConfig[index] || { left: '50%', top: '50%', rotation: 0 };
        
        tl.fromTo(img,
            {
                left: config.left,
                top: config.top,
                opacity: 0,
                scale: 0.6,
                rotation: config.rotation - 20
            },
            {
                left: config.left,
                top: config.top,
                opacity: 1,
                scale: 1,
                rotation: config.rotation,
                duration: 1,
                ease: 'power2.out'
            },
            index * 0.8  // Stagger timing
        );
        
        console.log(`✓ Image ${index + 1} at position (${config.left}, ${config.top})`);
    });
    
    console.log('📊 ScrollTriggers active:', ScrollTrigger.getAll().length);
}

// ===================================
// Initialize All Animations
// ===================================
function init() {
    console.log('🎬 Initializing animations...');
    
    animateHeadline();
    animateStats();
    setupGalleryAnimation();
    
    console.log('✨ All animations initialized');
}

// Wait for DOM and GSAP to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}