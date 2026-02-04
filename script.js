// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Sticky Navigation
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.boxShadow = 'none';
    }
});

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Accordion for FAQ section
document.querySelectorAll('.accordion-header').forEach(button => {
    button.addEventListener('click', () => {
        const accordionItem = button.parentElement;
        const content = accordionItem.querySelector('.accordion-content');
        
        // Close all other accordion items
        document.querySelectorAll('.accordion-item').forEach(item => {
            if(item !== accordionItem) {
                item.classList.remove('active');
            }
        });
        
        // Toggle current item
        accordionItem.classList.toggle('active');
    });
});

// Testimonial Carousel
let currentTestimonialIndex = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
const prevBtn = document.querySelector('.nav-btn.prev');
const nextBtn = document.querySelector('.nav-btn.next');

// Hide all testimonials except the first one
for(let i = 1; i < testimonials.length; i++) {
    testimonials[i].style.display = 'none';
}

// Show next testimonial
nextBtn.addEventListener('click', () => {
    hideCurrentTestimonial();
    currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
    showCurrentTestimonial();
});

// Show previous testimonial
prevBtn.addEventListener('click', () => {
    hideCurrentTestimonial();
    currentTestimonialIndex = (currentTestimonialIndex - 1 + testimonials.length) % testimonials.length;
    showCurrentTestimonial();
});

function hideCurrentTestimonial() {
    testimonials[currentTestimonialIndex].style.display = 'none';
}

function showCurrentTestimonial() {
    testimonials[currentTestimonialIndex].style.display = 'block';
}

// Auto-rotate testimonials every 8 seconds
setInterval(() => {
    hideCurrentTestimonial();
    currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
    showCurrentTestimonial();
}, 8000);

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe sections for animations
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Add animation classes to elements when they come into view
const animateOnScroll = (elements, className) => {
    const elementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add(className);
                elementObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    elements.forEach(element => {
        elementObserver.observe(element);
    });
};

// Animate cards when they come into view
const cards = document.querySelectorAll('.card, .bento-card, .product-card, .service-card, .feature');
animateOnScroll(cards, 'animate-in');

// Add CSS for animation effects
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .card, .bento-card, .product-card, .service-card, .feature {
        opacity: 0;
        transform: translateY(30px);
    }
`;
document.head.appendChild(style);

// Handle form submissions (if any contact forms are added later)
document.addEventListener('DOMContentLoaded', function() {
    const contactForms = document.querySelectorAll('form');
    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            form.reset();
        });
    });
});

// Initialize everything when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Add active class to navigation items when corresponding section is in view
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if(pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if(link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});