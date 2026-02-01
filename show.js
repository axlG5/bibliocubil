// Make function available globally so load.js can call it
window.initAnimations = () => {
    // --- ANIMATION LOGIC ---
    // Select all book cards
    const cards = document.querySelectorAll('.book-card');

    if (cards.length > 0) {
        // Create an intersection observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add a class when the element is visible
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Initial style setup for animation
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            // Stagger delay based on index (simulated)
            const delay = (index % 10) * 0.1;
            card.style.transition = `opacity 0.6s ease-out ${delay}s, transform 0.6s ease-out ${delay}s`;
            observer.observe(card);
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Try to init if content is already there (static), otherwise wait for load.js
    initAnimations();
});

// --- IFRAME RESIZING LOGIC ---

// 1. Logic for the CHILD (the page inside the iframe)
if (window.self !== window.top) {
    const sendHeight = () => {
        const height = document.body.scrollHeight;
        // Send message to parent
        window.parent.postMessage({ type: 'resize-iframe', height: height }, '*');
    };

    // Send height on load
    window.addEventListener('load', sendHeight);

    // Send height on resize
    window.addEventListener('resize', sendHeight);

    // Observe body for changes (e.g. images loading later)
    const resizeObserver = new ResizeObserver(() => {
        sendHeight();
    });
    resizeObserver.observe(document.body);

    // Also fire immediately just in case
    sendHeight();
}

// 2. Logic for the PARENT (index.html)
// We check if we are the top window (or just have iframes)
if (window.self === window.top) {
    window.addEventListener('message', (e) => {
        if (e.data && e.data.type === 'resize-iframe') {
            const iframes = document.querySelectorAll('.content-frame');
            for (const iframe of iframes) {
                if (iframe.contentWindow === e.source) {
                    iframe.style.height = (e.data.height + 20) + 'px'; // +20 buffer
                    break;
                }
            }
        }
    });
}


