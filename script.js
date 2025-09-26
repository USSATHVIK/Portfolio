// Mobile Navigation Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenu.addEventListener('click', function () {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Sticky Navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '0.5rem 2rem';
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.padding = '1rem 2rem';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Animation on Scroll
const animateOnScroll = function() {
    const elements = document.querySelectorAll('.skill-card, .project-card, .stat-item, .timeline-content');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial state for animated elements
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.skill-card, .project-card, .stat-item, .timeline-content');
    
    animatedElements.forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Trigger initial check
    animateOnScroll();
});

// Listen for scroll events
window.addEventListener('scroll', animateOnScroll);

// Header text animation
document.addEventListener('DOMContentLoaded', function() {
    const heroName = document.querySelector('.hero-name');
    const heroTagline = document.querySelector('.hero-tagline');
    
    if (heroName && heroTagline) {
        // Simple fade-in animation for header text
        setTimeout(() => {
            heroName.style.opacity = '1';
            heroName.style.transform = 'translateY(0)';
        }, 300);
        
        setTimeout(() => {
            heroTagline.style.opacity = '1';
            heroTagline.style.transform = 'translateY(0)';
        }, 600);
    }
});

// Initialize animations for hero section
document.addEventListener('DOMContentLoaded', function() {
    const heroName = document.querySelector('.hero-name');
    const heroTagline = document.querySelector('.hero-tagline');
    
    if (heroName && heroTagline) {
        // Set initial state
        heroName.style.opacity = '0';
        heroName.style.transform = 'translateY(20px)';
        heroName.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        heroTagline.style.opacity = '0';
        heroTagline.style.transform = 'translateY(20px)';
        heroTagline.style.transition = 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s';
    }
});

// Add current year to footer
document.addEventListener('DOMContentLoaded', function() {
    const currentYear = new Date().getFullYear();
    const footer = document.querySelector('.footer p');
    if (footer) {
        footer.innerHTML = `&copy; ${currentYear} Sathvik U S. All Rights Reserved.`;
    }
});