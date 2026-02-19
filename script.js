// ========================================
// DOLCE VITA - VANILLA JAVASCRIPT
// Production-Ready Interactions & Animations
// ========================================

(function () {
    'use strict';

    // ========================================
    // UTILITY FUNCTIONS
    // ========================================

    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // ========================================
    // CUSTOM CURSOR
    // ========================================

    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    const cursorBlur = document.createElement('div');
    cursorBlur.className = 'custom-cursor-blur';
    document.body.appendChild(cursorBlur);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        // Lagging blur effect
        setTimeout(() => {
            cursorBlur.style.left = e.clientX + 'px';
            cursorBlur.style.top = e.clientY + 'px';
        }, 50);
    });

    document.querySelectorAll('a, button, .service-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('active'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });

    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navigation on scroll
    function handleNavScroll() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', debounce(handleNavScroll, 10));

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function () {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            if (navMenu.classList.contains('active')) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // ========================================
    // HERO PARALLAX EFFECT
    // ========================================

    const heroBackground = document.querySelector('.hero-background');
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    function updateParallax() {
        // Smooth parallax movement
        const diffX = mouseX - currentX;
        const diffY = mouseY - currentY;

        currentX += diffX * 0.05;
        currentY += diffY * 0.05;

        if (heroBackground) {
            const xOffset = (currentX / window.innerWidth - 0.5) * 15;
            const yOffset = (currentY / window.innerHeight - 0.5) * 15;

            heroBackground.style.transform = `translate(${xOffset}px, ${yOffset}px) scale(1.05)`;
        }

        requestAnimationFrame(updateParallax);
    }

    window.addEventListener('mousemove', function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    updateParallax();

    // ========================================
    // INTERSECTION OBSERVER - SCROLL REVEALS
    // ========================================

    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Staggering effect for elements intersecting at once
                    setTimeout(() => {
                        entry.target.classList.add('active');
                    }, index * 100);
                }
            });
        },
        {
            threshold: 0.05,
            rootMargin: '0px 0px -50px 0px'
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ========================================
    // COMPARISON SLIDER
    // ========================================

    const comparisonSlider = document.getElementById('comparisonSlider');
    const comparisonDivider = document.getElementById('comparisonDivider');
    const comparisonAfter = document.querySelector('.comparison-after');

    if (comparisonSlider && comparisonDivider && comparisonAfter) {
        let isSliding = false;

        // Update slider position
        function updateSliderPosition(clientX) {
            const rect = comparisonSlider.getBoundingClientRect();
            const x = clientX - rect.left;
            const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));

            // Use clip-path to reveal the image without trying to squash it
            comparisonAfter.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
            comparisonDivider.style.left = `${percentage}%`;
        }

        // Mouse events
        comparisonSlider.addEventListener('mousedown', function (e) {
            isSliding = true;
            updateSliderPosition(e.clientX);
        });

        document.addEventListener('mousemove', function (e) {
            if (isSliding) {
                updateSliderPosition(e.clientX);
            }
        });

        document.addEventListener('mouseup', function () {
            isSliding = false;
        });

        // Touch events for mobile
        comparisonSlider.addEventListener('touchstart', function (e) {
            isSliding = true;
            updateSliderPosition(e.touches[0].clientX);
        });

        document.addEventListener('touchmove', function (e) {
            if (isSliding) {
                updateSliderPosition(e.touches[0].clientX);
            }
        });

        document.addEventListener('touchend', function () {
            isSliding = false;
        });

        // Click to position
        comparisonSlider.addEventListener('click', function (e) {
            updateSliderPosition(e.clientX);
        });
    }

    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Only prevent default for valid anchor links
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);

                if (target) {
                    e.preventDefault();

                    const navHeight = navbar.offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ========================================
    // MAGNETIC INTERACTIONS
    // ========================================

    document.querySelectorAll('.hero-cta, .contact-cta, .nav-link-cta').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.02)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });

    // ========================================
    // LOADING OPTIMIZATION
    // ========================================

    window.addEventListener('load', function () {
        document.body.classList.add('loaded');
        // Initial check for visible elements
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('active');
            }
        });
    });

})();
