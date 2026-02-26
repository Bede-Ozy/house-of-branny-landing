// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCustomCursor();
    initNavbarEffect();
});

/**
 * Premium Loader Sequence
 */
function initLoader() {
    const loaderLine = document.querySelector('.loader-line');
    const loader = document.getElementById('loader');

    // Simulate loading
    setTimeout(() => {
        loaderLine.style.width = '100%';
    }, 100);

    setTimeout(() => {
        gsap.to(loader, {
            opacity: 0,
            duration: 1,
            ease: "power2.inOut",
            onComplete: () => {
                loader.style.display = 'none';
                initHeroAnimations();
            }
        });
    }, 1800);
}

/**
 * Interactive Cursor Follower
 */
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX - 10,
            y: e.clientY - 10,
            duration: 0.1
        });
    });

    // Scale on hover
    const links = document.querySelectorAll('a, button, .cursor-pointer');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(cursor, { scale: 3, opacity: 0.5 });
        });
        link.addEventListener('mouseleave', () => {
            gsap.to(cursor, { scale: 1, opacity: 1 });
        });
    });
}

/**
 * Hero Section Entrance Animations
 */
function initHeroAnimations() {
    const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.5 } });

    tl.to(".hero-subtitle", { opacity: 1, y: 0, delay: 0.5 })
        .to(".hero-title", { opacity: 1, y: 0 }, "-=1.2")
        .to(".hero-description", { opacity: 1, y: 0 }, "-=1.2")
        .to(".hero-cta", { opacity: 1, y: 0 }, "-=1.2");
}

/**
 * Sticky Navbar Transition on Scroll
 */
function initNavbarEffect() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/**
 * Section Reveal Animations
 */
const revealElements = document.querySelectorAll('.reveal');
revealElements.forEach(el => {
    gsap.from(el, {
        scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    });
});
