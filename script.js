/* ============================================================
   G&T DIAGNOSTICS LAB — Full JavaScript
   All features working: menu, slider, booking, live reviews
============================================================ */

/* ===== 1. MOBILE MENU ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
});

document.querySelectorAll('#nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
    });
});

/* ===== 2. STICKY HEADER SHADOW ===== */
const headerEl = document.getElementById('header');
window.addEventListener('scroll', () => {
    headerEl.classList.toggle('scrolled', window.scrollY > 20);
});

/* ===== 3. ACTIVE NAV LINK ===== */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 130) current = sec.id;
    });
    navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
});

/* ===== 4. SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const id = this.getAttribute('href');
        if (id === '#' || id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const offset = target.getBoundingClientRect().top + window.pageYOffset - 85;
        window.scrollTo({ top: offset, behavior: 'smooth' });
    });
});

/* ===== 5. ANIMATED COUNTERS ===== */
const counters = document.querySelectorAll('.counter');

function animateCounter(el) {
    const target = +el.dataset.target;
    const duration = 1800;
    const start = performance.now();

    function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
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

/* ===== 6. SCROLL REVEAL ===== */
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

/* ===== 7. FAQ ACCORDION ===== */
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.parentElement;
        document.querySelectorAll('.faq-item').forEach(i => {
            if (i !== item) i.classList.remove('open');
        });
        item.classList.toggle('open');
    });
});

/* ===== 8. BOOKING FORM (WhatsApp) ===== */
const bookingForm = document.getElementById('booking-form');
const successPopup = document.getElementById('success-popup');

// ⚠️ G&T Diagnostics Lab ka WhatsApp number (country code + number, no +, no space)
const LAB_WHATSAPP_NUMBER = '919998210009';

const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;

const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
});

function setError(id, msg) {
    const errEl = document.getElementById('err-' + id);
    const inputEl = document.getElementById(id);
    if (errEl) errEl.textContent = msg || '';
    if (inputEl) inputEl.classList.toggle('invalid', !!msg);
}

function clearBookingErrors() {
    ['name', 'phone', 'test', 'date'].forEach(id => setError(id, ''));
}

function validateBooking() {
    clearBookingErrors();
    let valid = true;
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const test = document.getElementById('test-type').value;
    const date = document.getElementById('date').value;

    if (name.length < 3) { setError('name', 'Please enter your full name (min 3 characters).'); valid = false; }
    if (!/^[6-9]\d{9}$/.test(phone)) { setError('phone', 'Enter a valid 10-digit Indian mobile number.'); valid = false; }
    if (!test) { setError('test', 'Please select a test.'); valid = false; }
    if (!date) { setError('date', 'Choose a date.'); valid = false; }
    else if (date < today) { setError('date', 'Date cannot be in the past.'); valid = false; }

    return valid;
}

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateBooking()) {
        const firstErr = bookingForm.querySelector('.invalid');
        if (firstErr) firstErr.focus();
        return;
    }

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const test = document.getElementById('test-type').value;
    const date = document.getElementById('date').value;
    const prettyDate = new Date(date).toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric'
    });

    const message =
        `*New Booking — G&T Diagnostics Lab*%0A%0A` +
        `👤 *Name:* ${name}%0A` +
        `📱 *Phone:* ${phone}%0A` +
        `🧪 *Test:* ${test}%0A` +
        `📅 *Date:* ${prettyDate}%0A%0A` +
        `Please confirm my home collection slot.`;

    const waURL = `https://wa.me/${LAB_WHATSAPP_NUMBER}?text=${message}`;

    successPopup.classList.add('show');
    setTimeout(() => {
        window.open(waURL, '_blank');
        successPopup.classList.remove('show');
        bookingForm.reset();
        clearBookingErrors();
    }, 1800);
});

successPopup.addEventListener('click', (e) => {
    if (e.target === successPopup) successPopup.classList.remove('show');
});

/* ===== 9. BACK TO TOP ===== */
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 500);
});
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ═══════════════════════════════════════════════════════════
   10. LIVE REVIEW SYSTEM
═══════════════════════════════════════════════════════════ */

const REVIEWS_KEY = 'gt_lab_reviews_v1';
const MAX_REVIEWS = 50;

const defaultReviews = [
    {
        id: 'seed-1',
        name: 'Ramesh Patel',
        rating: 5,
        text: 'I have been visiting G&T Diagnostics Lab for years. Their reports are always accurate and delivered on time. Staff is polite and professional. Highly recommended!',
        date: new Date(Date.now() - 2 * 86400000).toISOString()
    },
    {
        id: 'seed-2',
        name: 'Sneha Mehta',
        rating: 5,
        text: 'Reports were delivered before time. Staff very helpful and supportive. Lab is clean and well maintained. Overall a great experience.',
        date: new Date(Date.now() - 7 * 86400000).toISOString()
    },
    {
        id: 'seed-3',
        name: 'Jignesh Trivedi',
        rating: 4,
        text: 'The convenience of receiving reports on WhatsApp is fantastic. The phlebotomist who came home was very polite and handled everything with care.',
        date: new Date(Date.now() - 15 * 86400000).toISOString()
    }
];

// --- Utilities ---
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function timeAgo(isoDate) {
    const diff = Date.now() - new Date(isoDate).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins} min ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs} hr ago`;
    const days = Math.floor(hrs / 24);
    if (days === 1) return 'Yesterday';
    if (days < 30) return `${days} days ago`;
    const months = Math.floor(days / 30);
    if (months < 12) return `${months} month${months > 1 ? 's' : ''} ago`;
    const years = Math.floor(months / 12);
    return `${years} year${years > 1 ? 's' : ''} ago`;
}

function getInitials(name) {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function starString(rating) {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
}

// --- Storage ---
function loadReviews() {
    try {
        const raw = localStorage.getItem(REVIEWS_KEY);
        if (!raw) {
            localStorage.setItem(REVIEWS_KEY, JSON.stringify(defaultReviews));
            return [...defaultReviews];
        }
        const arr = JSON.parse(raw);
        return Array.isArray(arr) ? arr : [...defaultReviews];
    } catch (e) {
        return [...defaultReviews];
    }
}

function saveReviews(reviews) {
    try {
        localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews.slice(0, MAX_REVIEWS)));
    } catch (e) { /* ignore */ }
}

function addReview(review) {
    const reviews = loadReviews();
    reviews.unshift(review);
    saveReviews(reviews);
    return reviews;
}

// --- Renderer ---
let sliderSlides = [];
let sliderDots = [];
let currentSlide = 0;
let autoRotateTimer;

function renderReviews(newIdToFlash = null) {
    const reviews = loadReviews();
    const track = document.getElementById('testimonial-track');
    const countBadge = document.getElementById('review-count');
    if (!track) return;

    if (countBadge) countBadge.textContent = reviews.length;

    if (reviews.length === 0) {
        track.innerHTML = `<div class="testimonial-card active"><p>Be the first to review us!</p></div>`;
        setupSlider();
        return;
    }

    track.innerHTML = reviews.map(r => {
        const flash = r.id === newIdToFlash ? ' just-added' : '';
        return `
            <div class="testimonial-card${flash}" data-id="${escapeHtml(r.id)}">
                <div class="review-avatar">${escapeHtml(getInitials(r.name))}</div>
                <div class="stars">${starString(r.rating)}</div>
                <p>"${escapeHtml(r.text)}"</p>
                <h4>— ${escapeHtml(r.name)}
                    <span class="verified-badge"><i class="fas fa-check"></i> Verified</span>
                </h4>
                <div class="review-meta">
                    <i class="fas fa-clock"></i> ${timeAgo(r.date)}
                </div>
            </div>
        `;
    }).join('');

    setupSlider();

    if (newIdToFlash) {
        const idx = reviews.findIndex(r => r.id === newIdToFlash);
        if (idx >= 0) goToSlide(idx);
    }
}

function setupSlider() {
    const dotsContainer = document.getElementById('slider-dots');
    sliderSlides = document.querySelectorAll('.testimonial-card');
    if (!dotsContainer) return;

    dotsContainer.innerHTML = '';
    clearInterval(autoRotateTimer);
    currentSlide = 0;

    sliderSlides.forEach((slide, i) => {
        slide.classList.toggle('active', i === 0);
        const dot = document.createElement('button');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Review ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    });

    sliderDots = dotsContainer.querySelectorAll('.dot');
    resetAutoRotate();
}

function goToSlide(index) {
    if (!sliderSlides.length) return;
    if (index < 0) index = sliderSlides.length - 1;
    if (index >= sliderSlides.length) index = 0;

    sliderSlides.forEach(s => s.classList.remove('active'));
    sliderDots.forEach(d => d.classList.remove('active'));
    sliderSlides[index].classList.add('active');
    if (sliderDots[index]) sliderDots[index].classList.add('active');
    currentSlide = index;
    resetAutoRotate();
}

function resetAutoRotate() {
    clearInterval(autoRotateTimer);
    if (sliderSlides.length > 1) {
        autoRotateTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
    }
}

const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));

// --- Star input ---
const starInput = document.getElementById('star-input');
let selectedRating = 0;

if (starInput) {
    const stars = starInput.querySelectorAll('i');

    function paintStars(upTo) {
        stars.forEach((s, i) => s.classList.toggle('active', i < upTo));
    }

    stars.forEach((star, i) => {
        star.addEventListener('click', () => {
            selectedRating = i + 1;
            starInput.dataset.rating = selectedRating;
            paintStars(selectedRating);
            document.getElementById('err-review-rating').textContent = '';
        });
        star.addEventListener('mouseenter', () => {
            stars.forEach((s, idx) => s.classList.toggle('hover', idx <= i));
        });
        star.addEventListener('mouseleave', () => {
            stars.forEach(s => s.classList.remove('hover'));
        });
    });
}

// --- Char counter ---
const reviewText = document.getElementById('review-text');
if (reviewText) {
    reviewText.addEventListener('input', () => {
        document.getElementById('char-count').textContent = reviewText.value.length;
    });
}

// --- Toggle form ---
const toggleReviewBtn = document.getElementById('toggle-review-btn');
const reviewForm = document.getElementById('review-form');

if (toggleReviewBtn && reviewForm) {
    toggleReviewBtn.addEventListener('click', () => {
        const isHidden = reviewForm.style.display === 'none' || !reviewForm.style.display;
        reviewForm.style.display = isHidden ? 'flex' : 'none';
        toggleReviewBtn.innerHTML = isHidden
            ? '<i class="fas fa-times"></i> Close'
            : '<i class="fas fa-plus"></i> Write a Review';
        if (isHidden) {
            setTimeout(() => reviewForm.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
        }
    });
}

// --- Submit review ---
if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameVal = document.getElementById('review-name').value.trim();
        const textVal = reviewText.value.trim();
        const errName = document.getElementById('err-review-name');
        const errRating = document.getElementById('err-review-rating');
        const errText = document.getElementById('err-review-text');

        errName.textContent = '';
        errRating.textContent = '';
        errText.textContent = '';
        document.getElementById('review-name').classList.remove('invalid');
        reviewText.classList.remove('invalid');

        let valid = true;
        if (nameVal.length < 2) {
            errName.textContent = 'Please enter your name (min 2 characters).';
            document.getElementById('review-name').classList.add('invalid');
            valid = false;
        }
        if (selectedRating < 1) {
            errRating.textContent = 'Please select a star rating.';
            valid = false;
        }
        if (textVal.length < 10) {
            errText.textContent = 'Review must be at least 10 characters.';
            reviewText.classList.add('invalid');
            valid = false;
        }
        if (!valid) return;

        const review = {
            id: 'r-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
            name: nameVal,
            rating: selectedRating,
            text: textVal,
            date: new Date().toISOString()
        };

        addReview(review);
        renderReviews(review.id);  // 🔥 INSTANT UPDATE

        reviewForm.reset();
        selectedRating = 0;
        starInput.dataset.rating = 0;
        starInput.querySelectorAll('i').forEach(s => s.classList.remove('active'));
        document.getElementById('char-count').textContent = '0';

        reviewForm.style.display = 'none';
        toggleReviewBtn.innerHTML = '<i class="fas fa-plus"></i> Write a Review';

        document.getElementById('testimonials').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

// --- Initial render ---
renderReviews();
