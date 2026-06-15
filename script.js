const header = document.getElementById('header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 120) {
        header.classList.add('header-hidden');
    } else {
        header.classList.remove('header-hidden');
    }

    if (currentScrollY > 60) {
        header.classList.add('header-scrolled');
        header.classList.remove('text-white', 'glass-dark');
    } else {
        header.classList.remove('header-scrolled');
        header.classList.add('text-white', 'glass-dark');
    }

    lastScrollY = currentScrollY;
});

const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    if (!mobileMenu.classList.contains('hidden')) {
        header.classList.add('header-scrolled');
        header.classList.remove('glass-dark', 'text-white');
    } else if (window.scrollY <= 60) {
        header.classList.remove('header-scrolled');
        header.classList.add('glass-dark', 'text-white');
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        e.preventDefault();
        mobileMenu.classList.add('hidden');
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

const modal = document.getElementById('privacy-modal');
const openModalBtn = document.getElementById('open-modal');
const closeModalBtn = document.getElementById('close-modal');
const closeModalBtnAlt = document.getElementById('close-modal-btn');

openModalBtn.addEventListener('click', (e) => {
    e.preventDefault();
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
});

const closeModal = () => {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
};

closeModalBtn.addEventListener('click', closeModal);
closeModalBtnAlt.addEventListener('click', closeModal);

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach((el) => {
    observer.observe(el);
});