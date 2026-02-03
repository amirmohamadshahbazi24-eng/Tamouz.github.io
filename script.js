document.addEventListener('DOMContentLoaded', () => {
    
    // --- Scroll Animations (Intersection Observer) ---
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- Header Background on Scroll ---
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(5, 5, 5, 0.95)';
            header.style.padding = '1rem 2rem';
            header.style.transition = 'all 0.4s ease';
        } else {
            header.style.backgroundColor = 'transparent';
            header.style.padding = '2rem';
        }
    });

    // --- Parallax Effect for Hero Image ---
    const heroBg = document.querySelector('.hero-bg img');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrollValue = window.scrollY;
            heroBg.style.transform = `scale(1) translateY(${scrollValue * 0.5}px)`;
        });
    }

    // --- Mobile Menu Toggle (Basic) ---
    // If we add a button later, this logic will handle it.
    // Ideally, for production, we'd add a proper hamburger menu.
    
    // Smooth Scroll for Anchor Links (fallback for Safari older versions or just robust handling)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target){
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

});
