document.addEventListener("DOMContentLoaded", () => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // Optional: Stop observing once shown
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el, index) => {
        // Add slight delay based on index for staggered effect
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
    
    // Quick initial show for hero section if it's already in viewport on load
    setTimeout(() => {
        const hero = document.querySelector('.hero');
        if(hero && hero.classList.contains('hidden')){
            hero.classList.add('show');
        }
    }, 100);
});
