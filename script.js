// Main JavaScript file for MOVES website

document.addEventListener('DOMContentLoaded', function() {
    // These should run on every page
    lucide.createIcons();
    setupNavigation();
    setupMobileMenu();

    // This will only run if the carousel element exists (i.e., on the homepage)
    if (document.getElementById('hero-carousel')) {
        initializeCarousel();
    }
    
    // Initialize testimonials carousel if it exists
    if (document.getElementById('testimonials-carousel')) {
        initializeTestimonialsCarousel();
    }
    
    // Initialize reviews auto-scroll if the reviews container exists
    if (document.getElementById('reviews-container')) {
        initializeReviewsScroll();
    }
    
    // Initialize FAQ accordion functionality
    initializeFAQ();
    
    // Initialize gallery carousel if it exists
    if (document.getElementById('gallery-carousel')) {
        initializeGalleryCarousel();
    }
});

// --- NAVIGATION ---
// This function correctly redirects to the separate HTML pages. No changes needed.
function showPage(page) {
    switch(page) {
        case 'home':
            window.location.href = 'index.html';
            break;
        // case 'about':
        //     window.location.href = 'about.html';
        //     break;
        // case 'gallery':
        //     window.location.href = 'gallery.html';
        //     break;
        // case 'news':
        //     window.location.href = 'news.html';
        //     break;
        // case 'team':
        //     window.location.href = 'team.html';
        //     break;
        // case 'contact':
        //     window.location.href = 'contact.html';
        //     break;
        default:
            window.location.href = 'index.html';
    }
}

// This function now dynamically determines the active page from the URL
function setupNavigation() {
    // Get the current page's filename (e.g., "about.html", "index.html")
    const path = window.location.pathname;
    const currentPageFile = path.split('/').pop();

    let activePage = 'home'; // Default to home

    if (currentPageFile.includes('about')) {
        activePage = 'about';
    } else if (currentPageFile.includes('gallery')) {
        activePage = 'gallery';
    } else if (currentPageFile.includes('products')) {
        activePage = 'products';
    } else if (currentPageFile.includes('news')) {
        activePage = 'news';
    } else if (currentPageFile.includes('team')) {
        activePage = 'team';
    } else if (currentPageFile.includes('career')) {
        activePage = 'career';
    } else if (currentPageFile.includes('contact')) {
        activePage = 'contact';
    }
    
    updateNavigation(activePage);
}

// This function updates the nav links with the 'active' class. No changes needed.
function updateNavigation(activePage) {
    // Update desktop navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('data-page') === activePage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Update mobile navigation
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        if (link.getAttribute('data-page') === activePage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// This toggles the mobile menu and changes icon between hamburger and cross.
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        // Ensure menu starts closed
        mobileMenu.classList.add('hidden');
        
        // Set initial hamburger icon
        mobileMenuBtn.innerHTML = '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>';
        
        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden');
            
            // Toggle icon between menu and x
            if (isHidden) {
                // Menu is opening, show X icon
                mobileMenuBtn.innerHTML = '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>';
            } else {
                // Menu is closing, show hamburger icon
                mobileMenuBtn.innerHTML = '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>';
            }
        });
    }
}

// --- HERO CAROUSEL (for Homepage) ---
let currentSlide = 0;
let carouselInterval;

const carouselSlides = [
    {
        image: './img_animal/hero-mobile-van.jpg',
        title: 'Professional Mobile Veterinary Care',
        description: 'State-of-the-art medical van bringing expert veterinary services directly to your farm.'
    },
    {
        image: './img_animal/vet-examining-cow.jpg',
        title: 'Expert Care for Your Farm Animals',
        description: 'Experienced veterinarians providing compassionate care for cows, buffaloes, and bulls.'
    },
    {
        image: './img_animal/farm-animals-pasture.jpg',
        title: 'Healthy Animals, Thriving Farms',
        description: 'Comprehensive health services ensuring the wellbeing of your valuable livestock.'
    },
    {
        image: './img_animal/rural-landscape.jpg',
        title: 'Serving Rural Communities',
        description: 'Dedicated to supporting farmers and their animals across rural areas with reliable care.'
    }
];

function initializeCarousel() {
    createCarouselSlides();
    createCarouselIndicators();
    startCarousel();
}

function createCarouselSlides() {
    const carousel = document.getElementById('hero-carousel');
    carouselSlides.forEach((slide, index) => {
        const slideElement = document.createElement('div');
        slideElement.className = `carousel-slide absolute inset-0 transition-opacity duration-1000 ${index === 0 ? 'opacity-100' : 'opacity-0'}`;
        slideElement.innerHTML = `
            <img src="${slide.image}" alt="${slide.title}" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
            <div class="absolute inset-0 flex items-center">
                <div class="container mx-auto px-4">
                    <div class="max-w-2xl text-white">
                        <h2 class="text-3xl md:text-5xl font-bold mb-4 leading-tight">${slide.title}</h2>
                        <p class="text-lg md:text-xl opacity-90 leading-relaxed">${slide.description}</p>
                    </div>
                </div>
            </div>
        `;
        carousel.appendChild(slideElement);
    });
}

function createCarouselIndicators() {
    const carousel = document.getElementById('hero-carousel');
    if (carouselSlides.length > 1) {
        const indicatorsContainer = document.createElement('div');
        indicatorsContainer.className = 'absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2';
        
        carouselSlides.forEach((_, index) => {
            const indicator = document.createElement('button');
            indicator.className = `carousel-indicator w-3 h-3 rounded-full transition-all duration-300 ${index === 0 ? 'active' : ''}`;
            indicator.onclick = () => {
                goToSlide(index);
                stopCarousel(); // Optional: stop auto-play when user interacts
                startCarousel(); // Optional: restart auto-play after interaction
            };
            indicatorsContainer.appendChild(indicator);
        });
        
        carousel.appendChild(indicatorsContainer);
    }
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.carousel-indicator');
    
    slides[currentSlide].classList.remove('opacity-100');
    indicators[currentSlide]?.classList.remove('active');
    
    currentSlide = index;
    
    slides[currentSlide].classList.add('opacity-100');
    indicators[currentSlide]?.classList.add('active');
}

function nextSlide() {
    const nextIndex = (currentSlide + 1) % carouselSlides.length;
    goToSlide(nextIndex);
}

function startCarousel() {
    stopCarousel(); // Prevent multiple intervals from running
    carouselInterval = setInterval(nextSlide, 5000);
}

function stopCarousel() {
    clearInterval(carouselInterval);
}

// --- FORM HANDLING (for Contact Page) ---
// This function needs to be available for the form on contact.html
function handleContactForm(event) {
    event.preventDefault();
    
    // Simple form submission simulation
    alert('Thank you for contacting MOVES! We\'ll get back to you within 24 hours.');
    
    // Reset form
    event.target.reset();
}

// --- REVIEWS AUTO-SCROLL ---
function initializeReviewsScroll() {
    const reviewsContainer = document.getElementById('reviews-container');
    
    if (reviewsContainer) {
        // Clone the review cards for infinite scrolling
        const reviewCards = reviewsContainer.querySelectorAll('.flex-shrink-0');
        reviewCards.forEach(card => {
            const clone = card.cloneNode(true);
            reviewsContainer.appendChild(clone);
        });
        
        // Set the animation
        reviewsContainer.style.animation = 'scroll-reviews 20s linear infinite';
        
        // Pause animation when user interacts
        reviewsContainer.addEventListener('mouseenter', () => {
            reviewsContainer.style.animationPlayState = 'paused';
        });
        
        // Resume animation when user stops interacting
        reviewsContainer.addEventListener('mouseleave', () => {
            reviewsContainer.style.animationPlayState = 'running';
        });
        
        // Add touch support for mobile
        reviewsContainer.addEventListener('touchstart', () => {
            reviewsContainer.style.animationPlayState = 'paused';
        });
        
        reviewsContainer.addEventListener('touchend', () => {
            reviewsContainer.style.animationPlayState = 'running';
        });
    }
}

// --- TESTIMONIALS CAROUSEL ---
let currentTestimonial = 0;
let testimonialCount = 0;

function initializeTestimonialsCarousel() {
    const carousel = document.getElementById('testimonials-carousel');
    const slides = document.querySelectorAll('.testimonial-slide');
    const indicatorsContainer = document.getElementById('testimonial-indicators');
    const prevButton = document.getElementById('prev-testimonial');
    const nextButton = document.getElementById('next-testimonial');
    
    testimonialCount = slides.length;
    
    // Create indicators
    for (let i = 0; i < testimonialCount; i++) {
        const indicator = document.createElement('button');
        indicator.className = `w-3 h-3 rounded-full transition-all duration-300 ${i === 0 ? 'bg-primary' : 'bg-primary/30'}`;
        indicator.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
        indicator.onclick = () => goToTestimonial(i);
        indicatorsContainer.appendChild(indicator);
    }
    
    // Set up event listeners for buttons
    prevButton.addEventListener('click', previousTestimonial);
    nextButton.addEventListener('click', nextTestimonial);
    
    // Set up responsive behavior
    updateTestimonialDisplay();
    window.addEventListener('resize', updateTestimonialDisplay);
    
    // Auto-advance every 5 seconds
    setInterval(nextTestimonial, 5000);
}

function updateTestimonialDisplay() {
    const carousel = document.getElementById('testimonials-carousel');
    const slides = document.querySelectorAll('.testimonial-slide');
    let slidesToShow = 1;
    
    // Determine how many slides to show based on screen width
    if (window.innerWidth >= 1024) { // lg breakpoint
        slidesToShow = 4;
    } else if (window.innerWidth >= 768) { // md breakpoint
        slidesToShow = 2;
    }
    
    // Update slide widths
    slides.forEach(slide => {
        if (slidesToShow === 4) {
            slide.classList.remove('min-w-full', 'min-w-1/2');
            slide.classList.add('min-w-1/4');
        } else if (slidesToShow === 2) {
            slide.classList.remove('min-w-full', 'min-w-1/4');
            slide.classList.add('min-w-1/2');
        } else {
            slide.classList.remove('min-w-1/2', 'min-w-1/4');
            slide.classList.add('min-w-full');
        }
    });
    
    // Ensure current position is valid
    goToTestimonial(currentTestimonial);
}

function goToTestimonial(index) {
    const carousel = document.getElementById('testimonials-carousel');
    const indicators = document.querySelectorAll('#testimonial-indicators button');
    const slides = document.querySelectorAll('.testimonial-slide');
    let slidesToShow = 1;
    
    // Determine how many slides to show based on screen width
    if (window.innerWidth >= 1024) { // lg breakpoint
        slidesToShow = 4;
    } else if (window.innerWidth >= 768) { // md breakpoint
        slidesToShow = 2;
    }
    
    // Ensure index is within bounds
    if (index < 0) index = 0;
    if (index > testimonialCount - slidesToShow) index = testimonialCount - slidesToShow;
    
    currentTestimonial = index;
    
    // Calculate the translation amount
    const slideWidth = 100 / slidesToShow;
    const translateX = -index * slideWidth;
    carousel.style.transform = `translateX(${translateX}%)`;
    
    // Update indicators
    indicators.forEach((indicator, i) => {
        if (i === index) {
            indicator.classList.remove('bg-primary/30');
            indicator.classList.add('bg-primary');
        } else {
            indicator.classList.remove('bg-primary');
            indicator.classList.add('bg-primary/30');
        }
    });
}

function nextTestimonial() {
    const slides = document.querySelectorAll('.testimonial-slide');
    let slidesToShow = 1;
    
    // Determine how many slides to show based on screen width
    if (window.innerWidth >= 1024) { // lg breakpoint
        slidesToShow = 4;
    } else if (window.innerWidth >= 768) { // md breakpoint
        slidesToShow = 2;
    }
    
    if (currentTestimonial < testimonialCount - slidesToShow) {
        goToTestimonial(currentTestimonial + 1);
    } else {
        // Loop back to the beginning with animation
        goToTestimonial(0);
    }
}

function previousTestimonial() {
    if (currentTestimonial > 0) {
        goToTestimonial(currentTestimonial - 1);
    } else {
        // Loop to the end
        const slides = document.querySelectorAll('.testimonial-slide');
        let slidesToShow = 1;
        
        // Determine how many slides to show based on screen width
        if (window.innerWidth >= 1024) { // lg breakpoint
            slidesToShow = 4;
        } else if (window.innerWidth >= 768) { // md breakpoint
            slidesToShow = 2;
        }
        
        goToTestimonial(testimonialCount - slidesToShow);
    }
}

// --- FAQ ACCORDION ---
function initializeFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            // Toggle current FAQ item
            const faqItem = question.parentElement;
            const answer = question.nextElementSibling;
            const icon = question.querySelector('.faq-icon');
            
            // Toggle the answer visibility
            answer.classList.toggle('hidden');
            
            // Rotate the icon
            if (answer.classList.contains('hidden')) {
                icon.style.transform = 'rotate(0deg)';
            } else {
                icon.style.transform = 'rotate(45deg)';
            }
        });
    });
}

// --- GALLERY CAROUSEL ---
let currentGallery = 0;
let galleryCount = 0;

function initializeGalleryCarousel() {
    const carousel = document.getElementById('gallery-carousel');
    const slides = document.querySelectorAll('.gallery-slide');
    const indicatorsContainer = document.getElementById('gallery-indicators');
    const prevButton = document.getElementById('prev-gallery');
    const nextButton = document.getElementById('next-gallery');
    
    galleryCount = slides.length;
    
    if (galleryCount === 0) return; // No images to display
    
    // Clear existing indicators
    indicatorsContainer.innerHTML = '';
    
    // Create indicators
    for (let i = 0; i < galleryCount; i++) {
        const indicator = document.createElement('button');
        indicator.className = `w-3 h-3 rounded-full transition-all duration-300 ${i === 0 ? 'bg-primary' : 'bg-primary/30'}`;
        indicator.setAttribute('aria-label', `Go to gallery ${i + 1}`);
        indicator.onclick = () => goToGallery(i);
        indicatorsContainer.appendChild(indicator);
    }
    
    // Set up event listeners for buttons
    if (prevButton && nextButton) {
        prevButton.addEventListener('click', previousGallery);
        nextButton.addEventListener('click', nextGallery);
    }
    
    // Set up responsive behavior
    updateGalleryDisplay();
    window.addEventListener('resize', updateGalleryDisplay);
    
    // Auto-advance every 4 seconds
    setInterval(nextGallery, 4000);
}

function updateGalleryDisplay() {
    const carousel = document.getElementById('gallery-carousel');
    const slides = document.querySelectorAll('.gallery-slide');
    let slidesToShow = 1;
    
    // Show 2 images on desktop, 1 on mobile
    if (window.innerWidth >= 768) {
        slidesToShow = 2;
    }
    
    // Update slide widths
    slides.forEach(slide => {
        if (slidesToShow === 2) {
            slide.classList.remove('min-w-full');
            slide.classList.add('min-w-1/2');
        } else {
            slide.classList.remove('min-w-1/2');
            slide.classList.add('min-w-full');
        }
    });
    
    // Ensure current position is valid
    goToGallery(currentGallery);
}

function goToGallery(index) {
    const carousel = document.getElementById('gallery-carousel');
    const indicators = document.querySelectorAll('#gallery-indicators button');
    const slides = document.querySelectorAll('.gallery-slide');
    let slidesToShow = 1;
    
    // Show 2 images on desktop, 1 on mobile
    if (window.innerWidth >= 768) {
        slidesToShow = 2;
    }
    
    // Ensure index is within bounds
    if (index < 0) index = 0;
    if (index > galleryCount - slidesToShow) index = galleryCount - slidesToShow;
    
    currentGallery = index;
    
    // Calculate the translation amount
    const slideWidth = 100 / slidesToShow;
    const translateX = -index * slideWidth;
    carousel.style.transform = `translateX(${translateX}%)`;
    
    // Update indicators
    indicators.forEach((indicator, i) => {
        if (i === index) {
            indicator.classList.remove('bg-primary/30');
            indicator.classList.add('bg-primary');
        } else {
            indicator.classList.remove('bg-primary');
            indicator.classList.add('bg-primary/30');
        }
    });
}

function nextGallery() {
    const slides = document.querySelectorAll('.gallery-slide');
    let slidesToShow = 1;
    
    // Show 2 images on desktop, 1 on mobile
    if (window.innerWidth >= 768) {
        slidesToShow = 2;
    }
    
    if (currentGallery < galleryCount - slidesToShow) {
        goToGallery(currentGallery + 1);
    } else {
        // Loop back to the beginning
        goToGallery(0);
    }
}

function previousGallery() {
    if (currentGallery > 0) {
        goToGallery(currentGallery - 1);
    } else {
        // Loop to the end
        const slides = document.querySelectorAll('.gallery-slide');
        let slidesToShow = 1;
        
        // Show 2 images on desktop, 1 on mobile
        if (window.innerWidth >= 768) {
            slidesToShow = 2;
        }
        
        goToGallery(galleryCount - slidesToShow);
    }
}