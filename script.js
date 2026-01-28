/* ========================================
   GENERAL CONTRACTING COMPANY WEBSITE
   Interactive JavaScript Features
   ======================================== */

// ========== MOBILE NAVIGATION TOGGLE ==========
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');

// Show menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Hide menu
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Hide menu when clicking on nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

// ========== ACTIVE LINK HIGHLIGHTING ==========
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const link = document.querySelector(`.nav__link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            link?.classList.add('active-link');
        } else {
            link?.classList.remove('active-link');
        }
    });
}

window.addEventListener('scroll', scrollActive);

// ========== HEADER SHADOW ON SCROLL ==========
function scrollHeader() {
    const header = document.getElementById('header');
    // Add shadow when scroll is greater than 50 viewport height
    if (window.scrollY >= 50) {
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    }
}

window.addEventListener('scroll', scrollHeader);

// ========== PORTFOLIO LIGHTBOX ==========
const portfolioButtons = document.querySelectorAll('.portfolio__btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

// Open lightbox when clicking on portfolio item button
portfolioButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const imgSrc = btn.getAttribute('data-img');
        lightboxImg.src = imgSrc;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling when lightbox is open
    });
});

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});

// ========== CONTACT FORM VALIDATION ==========
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation functions
function validateName(name) {
    return name.trim().length >= 2;
}

function validateEmail(email) {
    return emailRegex.test(email.trim());
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

// Show error message
function showError(inputId, message) {
    const errorElement = document.getElementById(`${inputId}-error`);
    const inputElement = document.getElementById(inputId);
    
    if (errorElement) {
        errorElement.textContent = message;
    }
    
    if (inputElement) {
        inputElement.style.borderColor = '#E74C3C';
    }
}

// Clear error message
function clearError(inputId) {
    const errorElement = document.getElementById(`${inputId}-error`);
    const inputElement = document.getElementById(inputId);
    
    if (errorElement) {
        errorElement.textContent = '';
    }
    
    if (inputElement) {
        inputElement.style.borderColor = '#E1E8ED';
    }
}

// Real-time validation
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

if (nameInput) {
    nameInput.addEventListener('blur', () => {
        const value = nameInput.value;
        if (!validateName(value)) {
            showError('name', 'Please enter a valid name (at least 2 characters)');
        } else {
            clearError('name');
        }
    });

    nameInput.addEventListener('input', () => {
        if (nameInput.value.trim().length >= 2) {
            clearError('name');
        }
    });
}

if (emailInput) {
    emailInput.addEventListener('blur', () => {
        const value = emailInput.value;
        if (!validateEmail(value)) {
            showError('email', 'Please enter a valid email address');
        } else {
            clearError('email');
        }
    });

    emailInput.addEventListener('input', () => {
        if (validateEmail(emailInput.value)) {
            clearError('email');
        }
    });
}

if (messageInput) {
    messageInput.addEventListener('blur', () => {
        const value = messageInput.value;
        if (!validateMessage(value)) {
            showError('message', 'Please enter a message (at least 10 characters)');
        } else {
            clearError('message');
        }
    });

    messageInput.addEventListener('input', () => {
        if (messageInput.value.trim().length >= 10) {
            clearError('message');
        }
    });
}

// Form submission handler
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = nameInput.value;
        const email = emailInput.value;
        const message = messageInput.value;

        // Clear previous errors
        clearError('name');
        clearError('email');
        clearError('message');

        // Validate all fields
        let isValid = true;

        if (!validateName(name)) {
            showError('name', 'Please enter a valid name (at least 2 characters)');
            isValid = false;
        }

        if (!validateEmail(email)) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        }

        if (!validateMessage(message)) {
            showError('message', 'Please enter a message (at least 10 characters)');
            isValid = false;
        }

        // If valid, show success message and reset form
        if (isValid) {
            // Show success message
            formSuccess.classList.add('active');

            // Reset form
            contactForm.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                formSuccess.classList.remove('active');
            }, 5000);

            // In a real application, you would send the form data to a server here
            console.log('Form submitted successfully:', { name, email, message });
        } else {
            // Scroll to first error
            const firstError = document.querySelector('.form__error:not(:empty)');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
}

// ========== SCROLL TO TOP BUTTON ==========
const scrollTopBtn = document.getElementById('scroll-top');

function showScrollTop() {
    // Show button when scrolled down 400px
    if (window.scrollY >= 400) {
        scrollTopBtn?.classList.add('active');
    } else {
        scrollTopBtn?.classList.remove('active');
    }
}

window.addEventListener('scroll', showScrollTop);

// Scroll to top when button is clicked
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== SMOOTH SCROLL FOR ALL ANCHOR LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Only prevent default if it's not just '#'
        if (href !== '#') {
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = document.getElementById('header')?.offsetHeight || 0;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ========== PORTFOLIO ITEM HOVER EFFECTS ==========
const portfolioItems = document.querySelectorAll('.portfolio__item');

portfolioItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
// Add fade-in animation to sections as they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards, portfolio items, and testimonials
document.querySelectorAll('.service__card, .portfolio__item, .testimonial__card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========== PREVENT PORTFOLIO OVERLAY CLICK PROPAGATION ==========
// Click on portfolio item itself should also open lightbox
portfolioItems.forEach(item => {
    item.addEventListener('click', function() {
        const btn = this.querySelector('.portfolio__btn');
        if (btn) {
            const imgSrc = btn.getAttribute('data-img');
            lightboxImg.src = imgSrc;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// ========== CONSOLE MESSAGE ==========
console.log('%c🏗️ Apex General Contracting Website', 'font-size: 20px; font-weight: bold; color: #FF6B35;');
console.log('%cBuilding Your Dreams Into Reality', 'font-size: 14px; color: #004E89;');
console.log('%cWebsite loaded successfully!', 'font-size: 12px; color: #1A659E;');

// ========== PREVENT FORM DOUBLE SUBMISSION ==========
let formSubmitting = false;

if (contactForm) {
    const submitButton = contactForm.querySelector('button[type="submit"]');
    
    contactForm.addEventListener('submit', () => {
        if (formSubmitting) {
            return false;
        }
        
        formSubmitting = true;
        
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.style.opacity = '0.7';
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        }
        
        // Re-enable after 3 seconds
        setTimeout(() => {
            formSubmitting = false;
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.style.opacity = '1';
                submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            }
        }, 3000);
    });
}
