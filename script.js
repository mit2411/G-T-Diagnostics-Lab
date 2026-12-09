/* ============================================================
   G&T DIAGNOSTICS LAB — Full JavaScript
============================================================ */

/* ===== 1. MOBILE MENU ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (hamburger && navLinks) {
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
}

/* ===== 2. STICKY HEADER SHADOW ===== */
const headerEl = document.getElementById('header');
if (headerEl) {
    window.addEventListener('scroll', () => {
        headerEl.classList.toggle('scrolled', window.scrollY > 20);
    });
}

/* ===== 3. ACTIVE NAV LINK ===== */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');
if (sections.length && navItems.length) {
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 130) current = sec.id;
        });
        navItems.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    });
}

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

/* ===== 6. SCROLL REVEAL ===== */
const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealElements.forEach(el => revealObserver.observe(el));
}

/* ===== 8. BOOKING FORM (WhatsApp) ===== */
const bookingForm = document.getElementById('booking-form');
const successPopup = document.getElementById('success-popup');
const LAB_WHATSAPP_NUMBER = '919998210009';

if (bookingForm) {
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    if (dateInput) dateInput.min = today;

    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', () => {
            phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
        });
    }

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

        if (successPopup) successPopup.classList.add('show');
        setTimeout(() => {
            window.open(waURL, '_blank');
            if (successPopup) successPopup.classList.remove('show');
            bookingForm.reset();
            clearBookingErrors();
        }, 1800);
    });

    if (successPopup) {
        successPopup.addEventListener('click', (e) => {
            if (e.target === successPopup) successPopup.classList.remove('show');
        });
    }
}

/* ===== 9. BACK TO TOP ===== */
const backToTop = document.getElementById('backToTop');
if (backToTop) {
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('show', window.scrollY > 500);
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ============================================================
   10. LIVE REVIEW SYSTEM
============================================================ */

/* ⚠️ KEY CHANGED v5 → v6 — જેથી જૂનું Ashirvad વાળું cache ના વપરાય */
const REVIEWS_KEY = 'gt_lab_reviews_v6';
const MAX_REVIEWS = 50;

const defaultReviews = [
    {
        id: 'seed-1',
        name: 'Maya Pathak',
        rating: 5,
        text: 'I am regular customer of G&T Diagnostics Lab since 2012. I am a cancer patient. Services are best of best. All staffs are caring and polite. Thank you',
        date: new Date(Date.now() - 2 * 86400000).toISOString()
    },
    {
        id: 'seed-2',
        name: 'Hitesh Shamwani',
        rating: 5,
        text: 'Satisfied. Reports delivered before time. Staff very helpful, polite and supportive. Lab clean and well maintained. Overall a very good experience. Thank you',
        date: new Date(Date.now() - 4 * 86400000).toISOString()
    },
    {
        id: 'seed-3',
        name: 'Kuldeep Rathod',
        rating: 5,
        text: 'I had a great experience with this laboratory in Gandhinagar. The convenience of receiving reports via WhatsApp is fantastic. The staff who came to collect the samples were very polite and handled the process with care. This is definitely one of the most trustworthy laboratories in Gandhinagar.',
        date: new Date(Date.now() - 6 * 86400000).toISOString()
    },
    {
        id: 'seed-4',
        name: 'Manoj Thakker',
        rating: 5,
        text: 'Experience is ok, but you should send the report on WhatsApp of registered mobile number as it is a popular way of communication now a days and generally many people neither have email addresses nor they are that much comfortable in using the mail ID.',
        date: new Date(Date.now() - 8 * 86400000).toISOString()
    },
    {
        id: 'seed-5',
        name: 'Tpzindia',
        rating: 5,
        text: 'I am incredibly grateful to G&T Diagnostics Lab for their exceptional service and support. The staff here is not only professional but also very compassionate and understanding. They provided me with the right advice and made the entire process smooth and stress-free. Their commitment to patient care is evident in every interaction.',
        date: new Date(Date.now() - 10 * 86400000).toISOString()
    },
    {
        id: 'seed-6',
        name: 'Dhatri Trivedi',
        rating: 5,
        text: 'This lab provides very prompt and accurate services. The staff is very not only very well trained and experienced but also very helpful and caring. The owner of the lab always goes beyond the limit when in people are in need. He is also very caring and reachable when required. Last but not least, the timings of the lab hours is a boon to public. Keep on doing great eat job! Way to go!',
        date: new Date(Date.now() - 12 * 86400000).toISOString()
    },
    {
        id: 'seed-7',
        name: 'Rushikesh Mehta',
        rating: 5,
        text: 'Excellent home sample collection service! The staff was very polite, punctual, and professional. The sample was collected hygienically and without any discomfort. Reports were delivered on time and were easy to understand. Very convenient and reliable service, especially for home collection.',
        date: new Date(Date.now() - 14 * 86400000).toISOString()
    },
    {
        id: 'seed-8',
        name: 'Palak Patel',
        rating: 5,
        text: 'I highly recommend this lab , it has nice staff they attain so softly with respect as service is fast also there are a so many branches so we can find it near by us .',
        date: new Date(Date.now() - 16 * 86400000).toISOString()
    },
    {
        id: 'seed-9',
        name: 'Reshmi Munda',
        rating: 5,
        text: 'I have been provided with such quick and hassle free cbc reports and response just before a day of my international trip so that I can manage my reports and medication as I asked. Thank you each and everyone who guided me through call and help me with home blood sample pick up.',
        date: new Date(Date.now() - 18 * 86400000).toISOString()
    },
    {
        id: 'seed-10',
        name: 'Abhishek Sheth',
        rating: 5,
        text: 'Very well trained staff. Experts in taking blood sample of kids also. Almost all tests are done here at very economical rate. Discounted rates of other labs are higher than the rack rates of G&T Diagnostics Lab Randesan. Raksha Madam or any senior staff is always present and reviews reports and consults patients if needed.',
        date: new Date(Date.now() - 20 * 86400000).toISOString()
    },
    {
        id: 'seed-11',
        name: 'Mehul Patel',
        rating: 5,
        text: 'Good experience, They have good blood collection boy for home visit. Just call and book apointent and he will come at that given time at home. Very well service.',
        date: new Date(Date.now() - 22 * 86400000).toISOString()
    },
    {
        id: 'seed-12',
        name: 'Mayur Limbachiya',
        rating: 5,
        text: 'Nice work, Team is very responsible to collect blood in home visit. Also they share reports in WhatsApp or mail.',
        date: new Date(Date.now() - 24 * 86400000).toISOString()
    }
];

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
            const err = document.getElementById('err-review-rating');
            if (err) err.textContent = '';
        });
        star.addEventListener('mouseenter', () => {
            stars.forEach((s, idx) => s.classList.toggle('hover', idx <= i));
        });
        star.addEventListener('mouseleave', () => {
            stars.forEach(s => s.classList.remove('hover'));
        });
    });
}

const reviewText = document.getElementById('review-text');
if (reviewText) {
    reviewText.addEventListener('input', () => {
        const cc = document.getElementById('char-count');
        if (cc) cc.textContent = reviewText.value.length;
    });
}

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
        renderReviews(review.id);

        reviewForm.reset();
        selectedRating = 0;
        starInput.dataset.rating = 0;
        starInput.querySelectorAll('i').forEach(s => s.classList.remove('active'));
        document.getElementById('char-count').textContent = '0';

        reviewForm.style.display = 'none';
        toggleReviewBtn.innerHTML = '<i class="fas fa-plus"></i> Write a Review';

        const testi = document.getElementById('testimonials');
        if (testi) testi.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

/* --- Initial render --- */
renderReviews();
