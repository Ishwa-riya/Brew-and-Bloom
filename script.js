/* ==========================================================================
   BREW & BLOOM — Interactive JavaScript Engine
   Features: Mobile Nav, Category Filter, Menu Search, Live Open Hours Status,
   WhatsApp Order Deep Linker, Scroll Reveal, Form Validation.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       1. STICKY NAVBAR & MOBILE MENU TOGGLE
       -------------------------------------------------------------------------- */
    const header = document.getElementById('header');
    const hamburgerToggle = document.getElementById('hamburger-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Hamburger Menu Toggle
    hamburgerToggle.addEventListener('click', () => {
        hamburgerToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
        document.body.classList.toggle('no-scroll');
    });

    // Close mobile nav when clicking any menu link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerToggle.classList.remove('open');
            navMenu.classList.remove('open');
            document.body.classList.remove('no-scroll');
        });
    });

    /* --------------------------------------------------------------------------
       2. ACTIVE NAVIGATION LINK HIGHLIGHT ON SCROLL
       -------------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section[id]');

    function highlightActiveNavLink() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const correspondingNavLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

            if (correspondingNavLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    correspondingNavLink.classList.add('active');
                } else {
                    correspondingNavLink.classList.remove('active');
                }
            }
        });
    }

    window.addEventListener('scroll', highlightActiveNavLink);

    /* --------------------------------------------------------------------------
       3. LIVE OPENING HOURS STATUS CALCULATOR
       -------------------------------------------------------------------------- */
    function checkOperatingStatus() {
        const liveStatusBadge = document.getElementById('live-status');
        if (!liveStatusBadge) return;

        const now = new Date();
        const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
        const hour = now.getHours();
        const minute = now.getMinutes();
        const currentTime = hour + minute / 60;

        let isOpen = false;

        if (day >= 1 && day <= 5) {
            // Monday to Friday: 8:00 AM - 10:00 PM (8.0 to 22.0)
            isOpen = currentTime >= 8.0 && currentTime < 22.0;
        } else {
            // Saturday & Sunday: 9:00 AM - 11:00 PM (9.0 to 23.0)
            isOpen = currentTime >= 9.0 && currentTime < 23.0;
        }

        const statusDot = liveStatusBadge.querySelector('.status-dot');
        const statusText = liveStatusBadge.querySelector('.status-text');

        if (isOpen) {
            statusDot.className = 'status-dot green';
            statusText.textContent = 'Open Now';
        } else {
            statusDot.className = 'status-dot red';
            statusText.textContent = 'Closed Now';
        }
    }

    checkOperatingStatus();
    setInterval(checkOperatingStatus, 60000); // Re-check every minute

    /* --------------------------------------------------------------------------
       4. MENU CATEGORY FILTER & LIVE SEARCH
       -------------------------------------------------------------------------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');
    const searchInput = document.getElementById('menu-search');

    function filterMenuItems() {
        const activeCategory = document.querySelector('.filter-btn.active').dataset.category;
        const searchQuery = searchInput.value.toLowerCase().trim();

        menuCards.forEach(card => {
            const cardCategory = card.dataset.category;
            const itemTitle = card.querySelector('.item-title').textContent.toLowerCase();
            const itemDesc = card.querySelector('.item-desc').textContent.toLowerCase();

            const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;
            const matchesSearch = itemTitle.includes(searchQuery) || itemDesc.includes(searchQuery);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 200);
            }
        });
    }

    // Category Button Click Handler
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterMenuItems();
        });
    });

    // Search Input Real-time Handler
    if (searchInput) {
        searchInput.addEventListener('input', filterMenuItems);
    }

    /* --------------------------------------------------------------------------
       5. WHATSAPP ORDER BUTTON DEEP LINK GENERATOR
       -------------------------------------------------------------------------- */
    const orderButtons = document.querySelectorAll('.order-item-btn');
    const whatsappBaseUrl = 'https://wa.me/919876543210?text=';

    orderButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const itemName = button.getAttribute('data-name');
            const itemPrice = button.getAttribute('data-price');

            const message = `Hi Brew & Bloom! ☕ I would like to order 1x ${itemName} (₹${itemPrice}). Please confirm availability and delivery time.`;
            const encodedMessage = encodeURIComponent(message);
            const finalUrl = `${whatsappBaseUrl}${encodedMessage}`;

            window.open(finalUrl, '_blank', 'noopener,noreferrer');
        });
    });

    /* --------------------------------------------------------------------------
       6. CONTACT FORM VALIDATION & SUBMISSION
       -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const formAlert = document.getElementById('form-alert');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('user-name');
            const emailInput = document.getElementById('user-email');
            const phoneInput = document.getElementById('user-phone');
            const messageInput = document.getElementById('user-message');

            let isValid = true;

            // Name Validation
            if (!nameInput.value.trim()) {
                setError(nameInput, 'name-error');
                isValid = false;
            } else {
                clearError(nameInput, 'name-error');
            }

            // Email Validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                setError(emailInput, 'email-error');
                isValid = false;
            } else {
                clearError(emailInput, 'email-error');
            }

            // Phone Validation
            if (!phoneInput.value.trim() || phoneInput.value.trim().length < 8) {
                setError(phoneInput, 'phone-error');
                isValid = false;
            } else {
                clearError(phoneInput, 'phone-error');
            }

            // Message Validation
            if (!messageInput.value.trim()) {
                setError(messageInput, 'message-error');
                isValid = false;
            } else {
                clearError(messageInput, 'message-error');
            }

            if (isValid) {
                formAlert.className = 'form-status-alert success';
                formAlert.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Your message has been sent successfully. We will contact you shortly.';
                contactForm.reset();

                setTimeout(() => {
                    formAlert.style.display = 'none';
                }, 6000);
            }
        });
    }

    function setError(inputElement, errorId) {
        const parentGroup = inputElement.closest('.form-group');
        parentGroup.classList.add('error');
    }

    function clearError(inputElement, errorId) {
        const parentGroup = inputElement.closest('.form-group');
        parentGroup.classList.remove('error');
    }

    /* --------------------------------------------------------------------------
       7. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
       -------------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll(
        '.reveal-up, .reveal-fade, .reveal-left, .reveal-right, .reveal-scale'
    );

    const observerOptions = {
        root: null,
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                // Unobserve once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

});
