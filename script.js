/* =====================================================
   ASHIRVAD PATHOLOGY LAB — JavaScript
   All interactive features + Booking form logic
===================================================== */

/* ==========================================================
   1️⃣ MOBILE MENU TOGGLE
   Hamburger click → menu open/close
========================================================== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
});

// Menu close on link click
document.querySelectorAll('#nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
    });
});

/* ==========================================================
   2️⃣ STICKY HEADER SHADOW ON SCROLL
========================================================== */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
});

/* ==========================================================
   3️⃣ ACTIVE NAV LINK HIGHLIGHT BASED ON SECTION
========================================================== */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
        const top = sec.offsetTop - 120;
        if (window.scrollY >= top) current = sec.id;
    });
    navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
});

/* ==========================================================
   4️⃣ SMOOTH SCROLL WITH HEADER OFFSET
========================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const id = this.getAttribute('href');
        if (id === '#' || id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const offset = target.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: offset, behavior: 'smooth' });
    });
});

/* ==========================================================
   5️⃣ ANIMATED COUNTERS (Stats Section)
   Jab section view mein aaye, tab count-up animation chale
========================================================== */
const counters = document.querySelectorAll('.counter');

function animateCounter(el) {
    const target = +el.dataset.target;
    const duration = 1800;
    const start = performance.now();

    function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out
        el.textContent = Math.floor(eased * target).toLocaleString('en-IN');
        if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.4 });

counters.forEach(c => counterObserver.observe(c));

/* ==========================================================
   6️⃣ SCROLL REVEAL ANIMATION
   Sections fade in as they appear
========================================================== */
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

/* ==========================================================
   7️⃣ FAQ ACCORDION
========================================================== */
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.parentElement;
        // Close others
        document.querySelectorAll('.faq-item').forEach(i => {
            if (i !== item) i.classList.remove('open');
        });
        item.classList.toggle('open');
    });
});

/* ==========================================================
   8️⃣ TESTIMONIAL SLIDER (with arrows + dots + auto-rotate)
========================================================== */
const slides = document.querySelectorAll('.testimonial-card');
const dotsContainer = document.getElementById('slider-dots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentSlide = 0;
let autoRotate;

// Create dots dynamically
slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot';
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.slider-dots .dot');

function goToSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
    resetAutoRotate();
}

function nextSlide() { goToSlide((currentSlide + 1) % slides.length); }
function prevSlide() { goToSlide((currentSlide - 1 + slides.length) % slides.length); }

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

function resetAutoRotate() {
    clearInterval(autoRotate);
    autoRotate = setInterval(nextSlide, 5000);
}
resetAutoRotate();

/* ==========================================================
   9️⃣ BOOKING FORM — THE CORE LOGIC 💡
   
   FLOW:
   - User fills form
   - We validate (name, 10-digit phone, test, date)
   - If valid → show success popup
   - After 2 seconds → open WhatsApp with pre-filled message
   - Lab receives booking on WhatsApp
========================================================== */

const bookingForm = document.getElementById('booking-form');
const successPopup = document.getElementById('success-popup');

// 👉 YAHAN apna lab ka WhatsApp number daalein (91 + number, no +, no spaces)
const LAB_WHATSAPP_NUMBER = '919876543210';  // ⚠️ CHANGE THIS!

// Set minimum date = today (past date allow nahi hogi)
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;

// Phone field: only digits allowed
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
});

// ---- Validation helpers ----
function setError(id, msg) {
    const errEl = document.getElementById('err-' + id);
    const inputEl = document.getElementById(id);
    if (errEl) errEl.textContent = msg || '';
    if (inputEl) inputEl.classList.toggle('invalid', !!msg);
}

function clearErrors() {
    ['name', 'phone', 'test-type', 'date'].forEach(id => setError(id, ''));
}

function validateForm() {
    clearErrors();
    let valid = true;

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const test = document.getElementById('test-type').value;
    const date = document.getElementById('date').value;

    if (name.length < 3) {
        setError('name', 'Please enter your full name (min 3 characters).');
        valid = false;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
        setError('phone', 'Enter a valid 10-digit Indian mobile number.');
        valid = false;
    }
    if (!test) {
        setError('test-type', 'Please select a test or package.');
        valid = false;
    }
    if (!date) {
        setError('date', 'Please choose a preferred date.');
        valid = false;
    } else if (date < today) {
        setError('date', 'Date cannot be in the past.');
        valid = false;
    }

    return valid;
}

// ---- Form submit handler ----
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validateForm()) {
        // Scroll to first error
        const firstErr = bookingForm.querySelector('.invalid');
        if (firstErr) firstErr.focus();
        return;
    }

    // Get values
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const test = document.getElementById('test-type').value;
    const date = document.getElementById('date').value;

    // Format date nicely: 2025-12-15 → 15 Dec 2025
    const prettyDate = new Date(date).toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric'
    });

    // Build WhatsApp message
    const message =
        `*New Booking Request — Ashirvad Lab*%0A%0A` +
        `👤 *Name:* ${name}%0A` +
        `📱 *Phone:* ${phone}%0A` +
        `🧪 *Test:* ${test}%0A` +
        `📅 *Date:* ${prettyDate}%0A%0A` +
        `Please confirm my home collection slot. Thank you!`;

    const waURL = `https://wa.me/${LAB_WHATSAPP_NUMBER}?text=${message}`;

    // Show success popup
    successPopup.classList.add('show');

    // After 2 seconds: open WhatsApp + hide popup + reset form
    setTimeout(() => {
        window.open(waURL, '_blank');
        successPopup.classList.remove('show');
        bookingForm.reset();
        clearErrors();
    }, 2000);
});

// Close popup if clicked outside
successPopup.addEventListener('click', (e) => {
    if (e.target === successPopup) successPopup.classList.remove('show');
});

/* ==========================================================
   🔟 BACK TO TOP BUTTON
========================================================== */
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 500);
});
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
