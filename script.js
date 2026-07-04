// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const overlay = document.getElementById('mobileOverlay');
const navLinks = document.querySelectorAll('.nav-link');

function toggleMenu() {
    if (!menuToggle || !nav || !overlay) return;
    menuToggle.classList.toggle('active');
    nav.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
}

function closeMenu() {
    if (!menuToggle || !nav || !overlay) return;
    menuToggle.classList.remove('active');
    nav.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

if (menuToggle) menuToggle.addEventListener('click', toggleMenu);
if (overlay) overlay.addEventListener('click', closeMenu);
navLinks.forEach(link => link.addEventListener('click', closeMenu));

// ===== NAV LINK CLICK EFFECTS =====
navLinks.forEach(link => {
    link.addEventListener('click', function () {
        this.classList.add('nav-clicked');
        setTimeout(() => this.classList.remove('nav-clicked'), 500);
    });

    link.addEventListener('mouseenter', function () {
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.background = 'rgba(245, 166, 35, 0.3)';
        ripple.style.borderRadius = '50%';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple 0.6s ease-out';

        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (rect.width - size) / 2 + 'px';
        ripple.style.top = (rect.height - size) / 2 + 'px';

        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        0% { transform: scale(0); opacity: 1; }
        100% { transform: scale(1); opacity: 0; }
    }
`;
document.head.appendChild(rippleStyle);

// ===== HEADER SCROLL =====
const header = document.getElementById('header');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (header) header.classList.toggle('scrolled', scrollY > 80);
    if (backToTop) backToTop.classList.toggle('visible', scrollY > 500);
});

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== ACTIVE NAV ON SCROLL (within-page anchors) =====
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    if (!sections.length) return;
    const scrollY = window.scrollY + 150;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollY >= top && scrollY < top + height) {
            navLinks.forEach(link => {
                const href = link.getAttribute('href') || '';
                if (href.endsWith('#' + id)) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ===== SCROLL ANIMATIONS =====
const animatedElements = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .scale-in');

const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

animatedElements.forEach(el => observer.observe(el));

// ===== ADVANCED CARD ANIMATIONS =====
const actionCards = document.querySelectorAll('.action-card');
const valueCards = document.querySelectorAll('.value-card');
const allCards = [...actionCards, ...valueCards];

allCards.forEach((card, index) => {
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !card.classList.contains('animated')) {
                card.classList.add('animated');
                card.style.animation = `bounceIn 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) ${index * 0.1}s forwards`;
                cardObserver.unobserve(card);
            }
        });
    }, { threshold: 0.1 });

    cardObserver.observe(card);

    card.addEventListener('mouseenter', function () {
        this.style.perspective = '1000px';
        this.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease';

        const glow = document.createElement('div');
        glow.style.position = 'absolute';
        glow.style.top = '0';
        glow.style.left = '0';
        glow.style.right = '0';
        glow.style.bottom = '0';
        glow.style.background = 'radial-gradient(circle, rgba(245, 166, 35, 0.1) 0%, transparent 70%)';
        glow.style.borderRadius = this.style.borderRadius;
        glow.style.pointerEvents = 'none';
        glow.style.animation = 'pulse 2s ease-in-out';
        this.appendChild(glow);

        setTimeout(() => glow.remove(), 2000);
    });

    card.addEventListener('mousemove', function (e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 10;
        const rotateY = -(x - centerX) / 10;

        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// ===== ANIMATED COUNTERS =====
let countersAnimated = false;

function animateCounters() {
    if (countersAnimated) return;
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'), 10);
        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);

            counter.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        }

        requestAnimationFrame(updateCounter);
    });

    countersAnimated = true;
}

const statsSection = document.getElementById('chiffres');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
}

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', () => {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    parallaxElements.forEach(element => {
        const scrollPosition = window.scrollY;
        const elementPosition = element.getBoundingClientRect().top + scrollPosition;
        const distance = scrollPosition - (elementPosition - window.innerHeight / 2);
        const parallaxAmount = distance * 0.5;
        element.style.transform = `translateY(${parallaxAmount}px)`;
    });
});

// ===== GALLERY LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const galleryItems = document.querySelectorAll('[data-gallery]');

const galleryData = [
    { emoji: '🦁', bg: 'linear-gradient(135deg, #dbeafe, #bfdbfe)', label: 'Lions Club Majunga' },
    { emoji: '🎓', bg: 'linear-gradient(135deg, #fef3c7, #fde68a)', label: 'Programme éducatif' },
    { emoji: '🏥', bg: 'linear-gradient(135deg, #dcfce7, #bbf7d0)', label: 'Mission santé' },
    { emoji: '🌱', bg: 'linear-gradient(135deg, #d1fae5, #a7f3d0)', label: 'Reboisement' },
    { emoji: '🤝', bg: 'linear-gradient(135deg, #ede9fe, #ddd6fe)', label: 'Action solidaire' },
    { emoji: '🎉', bg: 'linear-gradient(135deg, #e0f2fe, #bae6fd)', label: 'Événement' }
];

function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

if (galleryItems.length && lightbox && lightboxImg) {
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.getAttribute('data-gallery'), 10);
            const data = galleryData[index];
            if (!data) return;
            lightboxImg.style.background = data.bg;
            lightboxImg.innerHTML = data.emoji;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });
}

// ===== TESTIMONIALS SLIDER =====
const track = document.getElementById('testimonialTrack');
const dotsContainer = document.getElementById('sliderDots');

if (track && dotsContainer) {
    const cards = track.querySelectorAll('.testimonial-card');
    let currentSlide = 0;
    let slidesPerView = 3;
    let autoSlideInterval;

    function updateSlidesPerView() {
        if (window.innerWidth <= 768) {
            slidesPerView = 1;
        } else if (window.innerWidth <= 1024) {
            slidesPerView = 2;
        } else {
            slidesPerView = 3;
        }
    }

    function getTotalSlides() {
        return Math.ceil(cards.length / slidesPerView);
    }

    function createDots() {
        dotsContainer.innerHTML = '';
        const total = getTotalSlides();
        for (let i = 0; i < total; i++) {
            const dot = document.createElement('button');
            dot.classList.add('slider-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    function goToSlide(index) {
        if (!cards.length) return;
        const total = getTotalSlides();
        currentSlide = index % total;

        const cardWidth = cards[0].offsetWidth + 30;
        const offset = currentSlide * slidesPerView * cardWidth;
        track.style.transform = `translateX(-${offset}px)`;

        const dots = dotsContainer.querySelectorAll('.slider-dot');
        dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    function initSlider() {
        updateSlidesPerView();
        createDots();
        goToSlide(0);
        stopAutoSlide();
        startAutoSlide();
    }

    initSlider();

    window.addEventListener('resize', () => {
        updateSlidesPerView();
        createDots();
        goToSlide(0);
    });

    const wrapper = track.closest('.testimonials-slider-wrapper');
    if (wrapper) {
        wrapper.addEventListener('mouseenter', stopAutoSlide);
        wrapper.addEventListener('mouseleave', startAutoSlide);
    }
}

// ===== CONTACT FORM VALIDATION =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        let isValid = true;

        const fields = [
            { id: 'lastName', type: 'text' },
            { id: 'firstName', type: 'text' },
            { id: 'email', type: 'email' },
            { id: 'subject', type: 'select' },
            { id: 'message', type: 'text' }
        ];

        fields.forEach(field => {
            const input = document.getElementById(field.id);
            if (!input) return;
            const group = input.closest('.form-group');
            let valid = true;

            if (field.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                valid = emailRegex.test(input.value.trim());
            } else if (field.type === 'select') {
                valid = input.value !== '';
            } else {
                valid = input.value.trim() !== '';
            }

            if (!valid) {
                if (group) group.classList.add('error');
                isValid = false;
            } else {
                if (group) group.classList.remove('error');
            }
        });

        if (isValid) {
            contactForm.style.display = 'none';
            formSuccess.classList.add('show');

            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'block';
                formSuccess.classList.remove('show');
                document.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
            }, 5000);
        }
    });

    document.querySelectorAll('#contactForm input, #contactForm textarea, #contactForm select').forEach(input => {
        input.addEventListener('input', function () {
            const g = this.closest('.form-group');
            if (g) g.classList.remove('error');
        });
        input.addEventListener('change', function () {
            const g = this.closest('.form-group');
            if (g) g.classList.remove('error');
        });
    });
}

// ===== USER AUTH CARD: LOGIN / SIGN UP BOUNCE TOGGLE =====
const signupButton = document.getElementById('signup-button');
const loginButton = document.getElementById('login-button');
const userForms = document.getElementById('user_options-forms');

if (signupButton && loginButton && userForms) {
    signupButton.addEventListener('click', () => {
        userForms.classList.remove('bounceRight');
        userForms.classList.add('bounceLeft');
    }, false);

    loginButton.addEventListener('click', () => {
        userForms.classList.remove('bounceLeft');
        userForms.classList.add('bounceRight');
    }, false);
}

// ===== USER AUTH CARD: LOGIN FORM =====
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail');
        const password = document.getElementById('loginPassword');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.value.trim()) || password.value.trim() === '') {
            return;
        }

        const button = loginForm.querySelector('.forms_buttons-action');
        const originalValue = button.value;
        button.value = 'Connexion...';
        setTimeout(() => {
            button.value = originalValue;
            loginForm.reset();
        }, 1200);
    });
}

// ===== USER AUTH CARD: SIGNUP FORM =====
const signupForm = document.getElementById('signupForm');

if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('signupName');
        const email = document.getElementById('signupEmail');
        const password = document.getElementById('signupPassword');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.value.trim() === '' || !emailRegex.test(email.value.trim()) || password.value.length < 8) {
            return;
        }

        const button = signupForm.querySelector('.forms_buttons-action');
        const originalValue = button.value;
        button.value = 'Inscription...';
        setTimeout(() => {
            button.value = originalValue;
            signupForm.reset();
            if (loginButton) loginButton.click();
        }, 1200);
    });
}

// ===== JOIN MODAL (rejoindre.html) =====
const openJoinModalBtn = document.getElementById('openJoinModal');
const joinModalOverlay = document.getElementById('joinModalOverlay');
const joinModalClose = document.getElementById('joinModalClose');
const joinModalDone = document.getElementById('joinModalDone');
const joinForm = document.getElementById('joinForm');
const joinModalContent = document.getElementById('joinModalContent');
const joinModalSuccess = document.getElementById('joinModalSuccess');

function openJoinModal() {
    if (!joinModalOverlay) return;
    joinModalOverlay.classList.add('active');
    document.body.classList.add('modal-open');
}

function closeJoinModal() {
    if (!joinModalOverlay) return;
    joinModalOverlay.classList.remove('active');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
        if (joinForm) {
            joinForm.reset();
            joinForm.style.display = 'block';
            joinForm.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
        }
        if (joinModalContent) joinModalContent.style.display = 'block';
        if (joinModalSuccess) joinModalSuccess.classList.remove('show');
    }, 300);
}

if (openJoinModalBtn) {
    openJoinModalBtn.addEventListener('click', openJoinModal);
}

if (joinModalClose) joinModalClose.addEventListener('click', closeJoinModal);
if (joinModalDone) joinModalDone.addEventListener('click', closeJoinModal);

if (joinModalOverlay) {
    joinModalOverlay.addEventListener('click', (e) => {
        if (e.target === joinModalOverlay) closeJoinModal();
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && joinModalOverlay && joinModalOverlay.classList.contains('active')) {
        closeJoinModal();
    }
});

if (joinForm && joinModalSuccess) {
    joinForm.addEventListener('submit', function (e) {
        e.preventDefault();
        let isValid = true;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const fields = [
            { id: 'joinFirstName', type: 'text' },
            { id: 'joinLastName', type: 'text' },
            { id: 'joinEmail', type: 'email' },
            { id: 'joinPhone', type: 'text' },
            { id: 'joinSource', type: 'select' },
            { id: 'joinMotivation', type: 'text' }
        ];

        fields.forEach(field => {
            const input = document.getElementById(field.id);
            if (!input) return;
            const group = input.closest('.form-group');
            let valid = true;

            if (field.type === 'email') {
                valid = emailRegex.test(input.value.trim());
            } else if (field.type === 'select') {
                valid = input.value !== '';
            } else {
                valid = input.value.trim() !== '';
            }

            if (!valid) {
                if (group) group.classList.add('error');
                isValid = false;
            } else {
                if (group) group.classList.remove('error');
            }
        });

        const joinTermsInput = document.getElementById('joinTerms');
        if (joinTermsInput && !joinTermsInput.checked) isValid = false;

        if (isValid) {
            if (joinModalContent) joinModalContent.style.display = 'none';
            joinModalSuccess.classList.add('show');
        }
    });

    joinForm.querySelectorAll('input, textarea, select').forEach(input => {
        input.addEventListener('input', function () {
            const g = this.closest('.form-group');
            if (g) g.classList.remove('error');
        });
        input.addEventListener('change', function () {
            const g = this.closest('.form-group');
            if (g) g.classList.remove('error');
        });
    });
}

// ===== PARTICLES (hero only) =====
const particlesContainer = document.getElementById('particles');

if (particlesContainer) {
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 8 + 4;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}
