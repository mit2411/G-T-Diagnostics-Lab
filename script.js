// ===== MOBILE MENU TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// Close menu when a link is clicked
document.querySelectorAll('#nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('show');
    });
});

// ===== TESTIMONIAL SLIDER =====
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dotsContainer = document.getElementById('slider-dots');
let currentSlide = 0;

// Create dots
testimonialCards.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => showSlide(index));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
}

// Auto-rotate every 5 seconds
setInterval(() => {
    currentSlide = (currentSlide + 1) % testimonialCards.length;
    showSlide(currentSlide);
}, 5000);

// ===== BOOKING FORM (WhatsApp Integration) =====
const bookingForm = document.getElementById('booking-form');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const testType = document.getElementById('test-type').value;
    const date = document.getElementById('date').value;

    // Basic validation
    if (!name || !phone || !testType || !date) {
        alert('Please fill all the fields.');
        return;
    }

    // Format the WhatsApp message
    const message = `Hello Ashirvad Pathology Lab,%0A%0AI would like to book a test.%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Test/Package:* ${testType}%0A*Preferred Date:* ${date}%0A%0APlease confirm my slot.`;

    // Replace the number below with your lab's WhatsApp number (including country code, without + or spaces)
    const labWhatsAppNumber = '919876543210'; // Example: 91 for India

    const whatsappURL = `https://wa.me/${labWhatsAppNumber}?text=${message}`;
    window.open(whatsappURL, '_blank');
});

// ===== SMOOTH SCROLLING FOR ANCHOR LINKS (Fallback) =====
// (Already handled by CSS `scroll-behavior: smooth`, but this ensures offset for sticky header)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            const headerHeight = document.querySelector('header').offsetHeight;
            const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - headerHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});
