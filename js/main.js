// ===== Header Scroll Effect =====
const header = document.getElementById('mainHeader');
window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== Mobile Menu =====
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

menuToggle.addEventListener('click', () => {
    mobileNav.style.display = mobileNav.style.display === 'none' || mobileNav.style.display === '' ? 'block' : 'none';
});

mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.style.display = 'none';
    });
});

// ===== Form Submit → WhatsApp =====
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('formName').value.trim();
    const contact = document.getElementById('formContact').value.trim();
    const message = document.getElementById('formMessage').value.trim();

    const waMessage = 
`Заявка с портфолио

👤 Имя: ${name}
📞 Контакт: ${contact}
📝 Задача: ${message}`;

    const waUrl = `https://wa.me/79990000000?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, '_blank');

    form.reset();
});

// ===== Scroll Reveal (IntersectionObserver) =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});

// ===== Stagger Cards Observer =====
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            entry.target.style.transitionDelay = `${delay * 0.1}s`;
            entry.target.classList.add('is-visible');
            cardObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.project-card, .service-card, .pricing-card').forEach(el => {
    cardObserver.observe(el);
});

// ===== Contact Wrapper Observer =====
const contactWrapper = document.querySelector('.contact-wrapper');
if (contactWrapper) {
    const contactObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                contactObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    contactObserver.observe(contactWrapper);
}