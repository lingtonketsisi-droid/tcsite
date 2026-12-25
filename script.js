document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle && navLinks) {
        const openMenu = () => {
            navLinks.classList.add('active');
            navToggle.setAttribute('aria-expanded', 'true');
            navToggle.setAttribute('aria-label', 'Close menu');
        };

        const closeMenu = () => {
            navLinks.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.setAttribute('aria-label', 'Open menu');
        };

        navToggle.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                closeMenu();
            });
        });

        // Close on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                closeMenu();
                navToggle.focus();
            }
        });

        // Close on outside tap/click
        document.addEventListener('click', (e) => {
            if (!navLinks.classList.contains('active')) return;
            if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
                closeMenu();
            }
        });
    }

    // FAQ Accordion Logic
    const faqs = document.querySelectorAll('.faq-item');
    faqs.forEach(faq => {
        faq.addEventListener('toggle', () => {
            if (faq.open) {
                faqs.forEach(otherFaq => {
                    if (otherFaq !== faq) {
                        otherFaq.removeAttribute('open');
                    }
                });
            }
        });
    });
});
