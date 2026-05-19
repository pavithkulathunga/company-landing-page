// Language Dropdown Functionality
const langIcon = document.getElementById('lang-icon');
const langList = document.getElementById('lang-list');
const langDisplay = document.getElementById('lang-display');
const langItems = document.querySelectorAll('.lang-list li');

// Toggle dropdown
langIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    langList.classList.toggle('active');
});

// Language selection
langItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.stopPropagation();
        const selectedLang = item.getAttribute('data-lang');
        langDisplay.textContent = selectedLang;
        
        langItems.forEach(li => li.classList.remove('active'));
        item.classList.add('active');
        

        langList.classList.remove('active');
    });
});

// Close dropdown
document.addEventListener('click', () => {
    langList.classList.remove('active');
});



// Mobile Menu Toggle
const hamburgerBtn = document.querySelector('.hamburger-item .nav-link');
const navItems = document.getElementById('nav-items');

if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        navItems.classList.toggle('menu-open');
    });
}

// Close menu
document.querySelectorAll('.nav-item:not(.hamburger-item) .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navItems.classList.remove('menu-open');
    });
});



// News Carousel
const swiper = new Swiper('#news .swiper', {

    loop: true,

    spaceBetween: 30,

    slidesPerView: 1,

    pagination: {
        el: '#news .swiper-pagination',
        clickable: true,
    },

    breakpoints: {

        768: {
            slidesPerView: 2,
        },

        992: {
            slidesPerView: 3,
        }

    }

});



// Testimonial Carousel
const testimonialSwiper = new Swiper(".testimonialSwiper", {

    loop: true,

    slidesPerView: 1,

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    }

});

