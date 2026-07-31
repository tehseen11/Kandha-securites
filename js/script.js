// Modern JavaScript for Kandha Security Services

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initSmoothScrolling();
    initScrollReveal();
    initCounters();
    initTestimonialCarousel();
    initMenuToggle();
    initBackToTop();
    initFormHandlers();
});

// Navigation initialization
function initNavigation() {
    const navbar = document.querySelector('header');
    const header = document.querySelector('.header');
    const menuBtn = document.getElementById('menu-btn');
    const menu = document.querySelector('.menu');

    // Add shadow to header on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 25, 41, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.4)';
        } else {
            header.style.background = 'var(--primary-dark)';
            header.style.boxShadow = 'none';
        }
    });

    // Handle menu toggle
    if (menuBtn && menu) {
        menuBtn.addEventListener('click', function() {
            menu.classList.toggle('active');
            menuBtn.textContent = menu.classList.contains('active') ? '✕' : '☰';
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (menu && !menu.contains(e.target) && !menuBtn.contains(e.target)) {
            menu.classList.remove('active');
            if (menuBtn) menuBtn.textContent = '☰';
        }
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"], a[href^="/"]:not([href*="google"])');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            // Handle same-page navigation
            if (link.hash && this === e.target) {
                e.preventDefault();
                const targetId = link.hash;
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }

            // Handle navigation to other pages
            if (!link.hash && link.getAttribute('href').startsWith('/')) {
                setTimeout(() => {
                    window.scrollTo(0, 0);
                }, 100);
            }

            // Close mobile menu after click
            const menu = document.querySelector('.menu');
            const menuBtn = document.getElementById('menu-btn');
            if (menu && menu.classList.contains('active')) {
                menu.classList.remove('active');
                if (menuBtn) menuBtn.textContent = '☰';
            }
        });
    });
}

// Scroll reveal animation
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.feature-card, .service-card, .industry-card, .testimonial-card, .stat-item'
    );

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Counter animation for statistics
function initCounters() {
    const statsSection = document.querySelector('.stats-section');
    if (!statsSection) return;

    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stats = document.querySelectorAll('.stat-number');
                stats.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target')) || 0;
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps
                    let current = 0;

                    const updateCounter = () => {
                        if (current < target) {
                            current += increment;
                            if (current > target) current = target;

                            // Handle decimals for targets like 99.99%
                            if (target < 100 && target > 10) {
                                stat.textContent = current.toFixed(1);
                            } else {
                                stat.textContent = Math.floor(current);
                            }

                            setTimeout(updateCounter, 16);
                        }
                    };

                    updateCounter();
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
}

// Initialize menu toggle functionality
function initMenuToggle() {
    const menuBtn = document.getElementById('menu-btn');
    const menu = document.querySelector('.menu');

    // Mobile menu toggle
    if (menuBtn && menu) {
        menuBtn.addEventListener('click', function() {
            menu.classList.toggle('active');
            menuBtn.textContent = menu.classList.contains('active') ? '✕' : '☰';
        });
    }

    // Close menu when clicking on a link
    const menuLinks = document.querySelectorAll('.menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            menu.classList.remove('active');
            if (menuBtn) menuBtn.textContent = '☰';
        });
    });
}

// Back to top button functionality
function initBackToTop() {
    const backToTop = document.getElementById('back-to-top');
    if (!backToTop) return;

    // Show/hide button on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.style.display = 'flex';
            backToTop.style.opacity = '1';
        } else {
            backToTop.style.opacity = '0';
            setTimeout(() => {
                if (window.scrollY <= 500) {
                    backToTop.style.display = 'none';
                }
            }, 300);
        }
    });

    // Smooth scroll to top
    backToTop.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Form handlers
function initFormHandlers() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Simple form validation
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = '';
                }
            });

            if (isValid) {
                // Simulate form submission
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Submitting...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    alert('Thank you for your message! We will contact you soon.');
                    form.reset();
                }, 2000);
            } else {
                alert('Please fill in all required fields.');
            }
        });

        // Real-time validation
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                if (this.value.trim()) {
                    this.style.borderColor = '';
                }
            });
        });
    });
}

// Testimonial carousel functionality (for mobile)
function initTestimonialCarousel() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    if (testimonials.length <= 1) return;

    let currentTestimonial = 0;

    // Create navigation dots
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'testimonial-dots';
    dotsContainer.style.cssText = `
        display: flex;
        justify-content: center;
        gap: 10px;
        margin-top: 30px;
    `;

    testimonials.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'testimonial-dot';
        dot.style.cssText = `
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: var(--gold);
            opacity: 0.3;
            border: none;
            cursor: pointer;
            transition: all 0.3s ease;
        `;
        if (index === 0) dot.style.opacity = '1';

        dot.addEventListener('click', () => {
            showTestimonial(index);
            updateDots(index);
        });

        dotsContainer.appendChild(dot);
    });

    // Insert dots after testimonials
    const testimonialsSection = document.querySelector('.testimonials-section');
    if (testimonialsSection) {
        testimonialsSection.appendChild(dotsContainer);
    }

    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            if (i === index) {
                testimonial.style.display = 'block';
                testimonial.style.animation = 'fadeInUp 0.6s ease';
            } else {
                testimonial.style.display = 'none';
            }
        });
    }

    function updateDots(activeIndex) {
        const dots = document.querySelectorAll('.testimonial-dot');
        dots.forEach((dot, i) => {
            if (i === activeIndex) {
                dot.style.opacity = '1';
                dot.style.transform = 'scale(1.2)';
            } else {
                dot.style.opacity = '0.3';
                dot.style.transform = 'scale(1)';
            }
        });
    }

    // Auto-rotate testimonials on mobile
    if (window.innerWidth <= 768) {
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
            updateDots(currentTestimonial);
        }, 5000);
    }
}

// Add CSS animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.testimonial-dot:hover {
    opacity: 0.8 !important;
    transform: scale(1.2) !important;
}
`;
document.head.appendChild(style);

// Utility function to format phone numbers for phone links
function formatPhoneNumber(phone) {
    // Remove non-numeric characters
    const cleaned = phone.replace(/\D/g, '');
    // Format: +91 XXXXX XXXXX
    if (cleaned.length === 10) {
        return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
    }
    return phone;
}

// Initialize all the time
function initApp() {
    // Set current year in footer
    const yearElement = document.querySelector('.copyright-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Run initialization
initApp();

// Handle resize events
window.addEventListener('resize', function() {
    initTestimonialCarousel();
});