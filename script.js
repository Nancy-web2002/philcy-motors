// ===================================
// PHILCY MOTORS - JAVASCRIPT
// ===================================

// Car Data with Real Images
const cars = [
    {
        id: 1,
        name: 'Phantom GT-R',
        category: 'sports',
        price: '$125,000',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
        featured: true,
        specs: {
            engine: '3.8L V6',
            power: '565 HP',
            speed: '195 MPH',
            acceleration: '2.9s 0-60'
        }
    },
    {
        id: 2,
        name: 'Nexus S-Class',
        category: 'luxury',
        price: '$98,500',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
        featured: true,
        specs: {
            engine: '4.0L V8',
            power: '496 HP',
            speed: '155 MPH',
            acceleration: '4.1s 0-60'
        }
    },
    {
        id: 3,
        name: 'Titan X-Pro',
        category: 'suv',
        price: '$87,900',
        image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
        featured: true,
        specs: {
            engine: '3.5L V6',
            power: '450 HP',
            speed: '135 MPH',
            acceleration: '5.3s 0-60'
        }
    },
    {
        id: 4,
        name: 'Volt E-Sport',
        category: 'electric',
        price: '$79,000',
        image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',
        featured: true,
        specs: {
            engine: 'Dual Motor',
            power: '670 HP',
            speed: '175 MPH',
            acceleration: '3.1s 0-60'
        }
    },
    {
        id: 5,
        name: 'Apex Turbo',
        category: 'sports',
        price: '$142,000',
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80',
        featured: false,
        specs: {
            engine: '4.4L V8',
            power: '617 HP',
            speed: '205 MPH',
            acceleration: '2.7s 0-60'
        }
    },
    {
        id: 6,
        name: 'Regal Elite',
        category: 'luxury',
        price: '$156,000',
        image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80',
        featured: false,
        specs: {
            engine: '6.0L W12',
            power: '626 HP',
            speed: '207 MPH',
            acceleration: '3.6s 0-60'
        }
    },
    {
        id: 7,
        name: 'Thunder X5',
        category: 'suv',
        price: '$92,500',
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
        featured: false,
        specs: {
            engine: '3.0L I6',
            power: '380 HP',
            speed: '140 MPH',
            acceleration: '5.5s 0-60'
        }
    },
    {
        id: 8,
        name: 'Eclipse E-Coupe',
        category: 'electric',
        price: '$85,000',
        image: 'https://images.unsplash.com/photo-1617654112368-307921291f42?w=800&q=80',
        featured: false,
        specs: {
            engine: 'Electric',
            power: '536 HP',
            speed: '160 MPH',
            acceleration: '3.8s 0-60'
        }
    },
    {
        id: 9,
        name: 'Viper SRT',
        category: 'sports',
        price: '$135,000',
        image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',
        featured: false,
        specs: {
            engine: '5.2L V10',
            power: '645 HP',
            speed: '206 MPH',
            acceleration: '2.8s 0-60'
        }
    },
    {
        id: 10,
        name: 'Prestige Sedan',
        category: 'luxury',
        price: '$105,000',
        image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&q=80',
        featured: false,
        specs: {
            engine: '3.0L V6',
            power: '340 HP',
            speed: '150 MPH',
            acceleration: '5.2s 0-60'
        }
    },
    {
        id: 11,
        name: 'Atlas SUV',
        category: 'suv',
        price: '$78,000',
        image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80',
        featured: false,
        specs: {
            engine: '2.5L I4',
            power: '295 HP',
            speed: '125 MPH',
            acceleration: '6.5s 0-60'
        }
    },
    {
        id: 12,
        name: 'Ion EV',
        category: 'electric',
        price: '$72,000',
        image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80',
        featured: false,
        specs: {
            engine: 'Electric',
            power: '402 HP',
            speed: '145 MPH',
            acceleration: '4.5s 0-60'
        }
    }
];

// ===================================
// LOADING SCREEN
// ===================================
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            // Trigger entrance animations
            initScrollAnimations();
        }, 2000);
    }
});

// ===================================
// NAVIGATION
// ===================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navbar = document.getElementById('navbar');

// Mobile Menu Toggle
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (navbar && !navbar.classList.contains('scrolled')) {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// HERO SLIDER
// ===================================
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const sliderDots = document.getElementById('sliderDots');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    
    if (!slides.length) return;

    let currentSlide = 0;
    
    // Create dots
    if (sliderDots) {
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = 'slider-dot' + (index === 0 ? ' active' : '');
            dot.addEventListener('click', () => goToSlide(index));
            sliderDots.appendChild(dot);
        });
    }

    function goToSlide(n) {
        slides[currentSlide].classList.remove('active');
        document.querySelectorAll('.slider-dot')[currentSlide]?.classList.remove('active');
        
        currentSlide = (n + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        document.querySelectorAll('.slider-dot')[currentSlide]?.classList.add('active');
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    // Auto slide
    setInterval(nextSlide, 5000);
}

// ===================================
// RENDER CARS
// ===================================
function renderCars(category = 'all', container = 'carGrid') {
    const carGrid = document.getElementById(container);
    if (!carGrid) return;

    carGrid.innerHTML = '';

    const filteredCars = category === 'all' 
        ? cars 
        : cars.filter(car => car.category === category);

    filteredCars.forEach((car, index) => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card fade-in';
        carCard.style.animationDelay = `${index * 0.1}s`;
        
        carCard.innerHTML = `
            <div class="car-image" style="background-image: url('${car.image}')"></div>
            <div class="car-info">
                <h3 class="car-name">${car.name}</h3>
                <p class="car-category">${car.category.toUpperCase()}</p>
                <div class="car-specs">
                    <div class="spec">
                        <span class="spec-label">ENGINE</span>
                        <span class="spec-value">${car.specs.engine}</span>
                    </div>
                    <div class="spec">
                        <span class="spec-label">POWER</span>
                        <span class="spec-value">${car.specs.power}</span>
                    </div>
                    <div class="spec">
                        <span class="spec-label">TOP SPEED</span>
                        <span class="spec-value">${car.specs.speed}</span>
                    </div>
                    <div class="spec">
                        <span class="spec-label">0-60 MPH</span>
                        <span class="spec-value">${car.specs.acceleration}</span>
                    </div>
                </div>
                <div class="car-price">${car.price}</div>
                <button class="view-details-btn">VIEW DETAILS</button>
            </div>
        `;
        
        carGrid.appendChild(carCard);
        
        // Re-observe for animations
        setTimeout(() => {
            observer.observe(carCard);
        }, 50);
    });
}

// ===================================
// RENDER FEATURED CARS
// ===================================
function renderFeaturedCars() {
    const featuredGrid = document.getElementById('featuredGrid');
    if (!featuredGrid) return;

    featuredGrid.innerHTML = '';

    const featuredCars = cars.filter(car => car.featured);

    featuredCars.forEach((car, index) => {
        const featuredCard = document.createElement('div');
        featuredCard.className = 'featured-card fade-in';
        featuredCard.style.animationDelay = `${index * 0.1}s`;
        
        featuredCard.innerHTML = `
            <div class="featured-image" style="background-image: url('${car.image}')">
                <div class="featured-badge">FEATURED</div>
            </div>
            <div class="featured-info">
                <h3 class="featured-name">${car.name}</h3>
                <p class="featured-category">${car.category.toUpperCase()}</p>
                <div class="featured-specs">
                    <div class="spec">
                        <span class="spec-label">ENGINE</span>
                        <span class="spec-value">${car.specs.engine}</span>
                    </div>
                    <div class="spec">
                        <span class="spec-label">POWER</span>
                        <span class="spec-value">${car.specs.power}</span>
                    </div>
                    <div class="spec">
                        <span class="spec-label">TOP SPEED</span>
                        <span class="spec-value">${car.specs.speed}</span>
                    </div>
                    <div class="spec">
                        <span class="spec-label">0-60 MPH</span>
                        <span class="spec-value">${car.specs.acceleration}</span>
                    </div>
                </div>
                <div class="featured-price">${car.price}</div>
                <button class="view-details-btn">VIEW DETAILS</button>
            </div>
        `;
        
        featuredGrid.appendChild(featuredCard);
        
        // Re-observe for animations
        setTimeout(() => {
            observer.observe(featuredCard);
        }, 50);
    });
}

// ===================================
// FILTER FUNCTIONALITY
// ===================================
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const category = button.getAttribute('data-category');
        renderCars(category);
    });
});

// ===================================
// VIEW DETAILS BUTTON
// ===================================
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('view-details-btn')) {
        const carName = e.target.closest('.car-info, .featured-info').querySelector('.car-name, .featured-name').textContent;
        alert(`More details about ${carName} coming soon! Contact us for a test drive.`);
    }
});

// ===================================
// SCROLL ANIMATIONS
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

function initScrollAnimations() {
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// ===================================
// ANIMATED COUNTERS
// ===================================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;

            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target + (target === 98 ? '%' : '+');
            }
        };

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && counter.innerText === '0') {
                    updateCount();
                }
            });
        }, { threshold: 0.5 });

        counterObserver.observe(counter);
    });
}

// ===================================
// FORM SUBMISSIONS
// ===================================

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            firstName: document.getElementById('firstName')?.value,
            lastName: document.getElementById('lastName')?.value,
            name: document.getElementById('name')?.value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject')?.value,
            interest: document.getElementById('interest')?.value,
            message: document.getElementById('message').value
        };

        console.log('Contact Form submitted:', formData);
        alert('Thank you for contacting us! We will get back to you shortly.');
        contactForm.reset();
    });
}

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = e.target.querySelector('input[type="email"]').value;
        console.log('Newsletter subscription:', email);
        alert('Thank you for subscribing! You will receive our latest updates.');
        newsletterForm.reset();
    });
}

// ===================================
// BACK TO TOP BUTTON
// ===================================
const backToTop = document.getElementById('backToTop');

if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================================
// INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initHeroSlider();
    renderFeaturedCars();
    renderCars();
    initScrollAnimations();
    animateCounters();
});
