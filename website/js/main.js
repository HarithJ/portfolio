const siteHeader = document.querySelector('.site-header');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('#navMenu a');
const mobileNavQuery = window.matchMedia('(max-width: 900px)');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const setNavState = (expanded) => {
    if (!navMenu) return;
    navMenu.classList.toggle('open', expanded);
    if (navToggle) {
        navToggle.setAttribute('aria-expanded', String(expanded));
    }
    if (mobileNavQuery.matches) {
        navMenu.setAttribute('aria-hidden', String(!expanded));
    } else {
        navMenu.removeAttribute('aria-hidden');
    }
};

const handleViewportChange = () => {
    if (!navMenu) return;
    if (mobileNavQuery.matches) {
        setNavState(false);
    } else {
        navMenu.classList.remove('open');
        navMenu.removeAttribute('aria-hidden');
        if (navToggle) {
            navToggle.setAttribute('aria-expanded', 'false');
        }
    }
};

handleViewportChange();
mobileNavQuery.addEventListener('change', handleViewportChange);

if (navToggle) {
    navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        setNavState(!isExpanded);
    });
}

// Close menu when a link is clicked
navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');

        if (targetId && targetId.startsWith('#')) {
            event.preventDefault();
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
            }
        }

        setNavState(false);
    });
});

// Highlight active navigation link based on scroll position
const sections = document.querySelectorAll('main section[id]');
const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        const id = entry.target.getAttribute('id');
        const link = document.querySelector(`#navMenu a[href="#${id}"]`);
        if (!link) return;

        if (entry.isIntersecting) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}, {
    threshold: 0.5,
});

sections.forEach((section) => navObserver.observe(section));

// Adjust header styling on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 12) {
        siteHeader.classList.add('scrolled');
    } else {
        siteHeader.classList.remove('scrolled');
    }
});

// Subtle reveal animations
const revealElements = document.querySelectorAll('.hero-copy, .hero-visual, .about-copy, .about-card, .skill-card, .work-card, .testimonial-card, .contact-copy, .contact-form');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px',
});

revealElements.forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
});

// Testimonial Scroll Logic
const testimonialGrid = document.querySelector('.testimonial-grid');
const prevBtn = document.querySelector('.scroll-btn.prev');
const nextBtn = document.querySelector('.scroll-btn.next');

if (testimonialGrid && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        const cardWidth = testimonialGrid.querySelector('.testimonial-card').offsetWidth;
        testimonialGrid.scrollBy({
            left: -(cardWidth + 32), // 32 is roughly the gap size
            behavior: 'smooth'
        });
    });

    nextBtn.addEventListener('click', () => {
        const cardWidth = testimonialGrid.querySelector('.testimonial-card').offsetWidth;
        testimonialGrid.scrollBy({
            left: cardWidth + 32,
            behavior: 'smooth'
        });
    });
}

// Testimonial Focus Animation
const testimonialCards = document.querySelectorAll('.testimonial-card');
const focusObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        } else {
            entry.target.classList.remove('active');
        }
    });
}, {
    root: testimonialGrid,
    threshold: 0.6, // Trigger when 60% visible
    rootMargin: '0px -10% 0px -10%' // Narrow the detection area
});

testimonialCards.forEach((card) => {
    focusObserver.observe(card);
});

console.log('👋 Looking to ship reliable infrastructure? harithjaved@gmail.com');
