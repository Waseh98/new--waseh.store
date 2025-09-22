// Enhanced Motion Effects and Animations
document.addEventListener('DOMContentLoaded', function() {
    // Intersection Observer for fade-in animations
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

    // Observe all sections for fade-in effect
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(section);
    });

    // Enhanced smooth scrolling with easing
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const targetPosition = target.offsetTop - 80; // Account for fixed navbar
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 1000;
                let start = null;

                function animation(currentTime) {
                    if (start === null) start = currentTime;
                    const timeElapsed = currentTime - start;
                    const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
                    window.scrollTo(0, run);
                    if (timeElapsed < duration) requestAnimationFrame(animation);
                }

                function easeInOutCubic(t, b, c, d) {
                    t /= d / 2;
                    if (t < 1) return c / 2 * t * t * t + b;
                    t -= 2;
                    return c / 2 * (t * t * t + 2) + b;
                }

                requestAnimationFrame(animation);
            }
        });
    });

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    const shapes = document.querySelectorAll('.hero-shape');
    if (hero && shapes.length) {
        window.addEventListener('mousemove', (e) => {
            const { innerWidth, innerHeight } = window;
            const x = (e.clientX / innerWidth - 0.5);
            const y = (e.clientY / innerHeight - 0.5);
            shapes.forEach(shape => {
                const speed = parseFloat(shape.getAttribute('data-speed') || '0.05');
                shape.style.transform = `translate(${x * 40 * speed}px, ${y * 40 * speed}px)`;
            });
        });
    }

    // Enhanced hover effects for service cards
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02) rotate3d(1, 0, 0, 2deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotate3d(1, 0, 0, 0deg)';
        });
    });

    // Enhanced hover effects for portfolio items
    document.querySelectorAll('.portfolio-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-20px) scale(1.03)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Error handling and logging
window.addEventListener('error', function(e) {
    console.error('Global error:', e.message);
});

// Mobile Navigation Toggle
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Toggle menu icon
        const icon = menuBtn.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        }
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        });
    });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        } else {
            console.error('Target element not found:', this.getAttribute('href'));
        }
    });
});

// Navbar Background Change on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'linear-gradient(90deg, #60efff 0%, #0061ff 100%)';
            navbar.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
            navbar.classList.add('scrolled');
        } else {
            navbar.style.background = 'transparent';
            navbar.style.boxShadow = 'none';
            navbar.classList.remove('scrolled');
        }
    }
});

// Simple Contact Form Handling
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const successMessage = document.getElementById('successMessage');
    
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        console.log('Form submission started');
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
        
        // Let the form submit naturally to Formspree
        // Don't prevent default
        
        // Show success message after a delay
        setTimeout(() => {
            if (successMessage) {
                successMessage.style.display = 'block';
            }
            
            // Reset button
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                if (successMessage) {
                    successMessage.style.display = 'none';
                }
            }, 5000);
        }, 2000);
    });
}

// Newsletter Form Handling
const newsletterForm = document.querySelector('#newsletterForm');
if (newsletterForm) {
    const newsletterBtn = newsletterForm.querySelector('.newsletter-btn');
    const newsletterSuccess = document.getElementById('newsletterSuccess');
    const newsletterEmail = document.getElementById('newsletterEmail');
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = newsletterEmail.value.trim();
        if (!email) return;
        
        // Show loading state
        newsletterBtn.disabled = true;
        newsletterBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Subscribing...</span>';
        
        // Simulate subscription process
        setTimeout(() => {
            // Show success message
            newsletterForm.style.display = 'none';
            newsletterSuccess.style.display = 'flex';
            
            // Reset form
            newsletterEmail.value = '';
            
            // Hide success message after 5 seconds and show form again
            setTimeout(() => {
                newsletterSuccess.style.display = 'none';
                newsletterForm.style.display = 'block';
                
                // Reset button
                newsletterBtn.disabled = false;
                newsletterBtn.innerHTML = '<i class="fas fa-paper-plane"></i><span>Subscribe</span>';
            }, 5000);
        }, 1500);
    });
}

// Form validation is now handled by HTML5 required attributes

// Success message is now handled inline in the HTML

// Portfolio Item Hover Effect
document.querySelectorAll('.portfolio-item').forEach(item => {
    const overlay = item.querySelector('.portfolio-overlay');
    if (overlay) {
        item.addEventListener('mouseenter', () => {
            overlay.style.bottom = '0';
        });
        
        item.addEventListener('mouseleave', () => {
            overlay.style.bottom = '-100%';
        });
    }
});

// Testimonials Slider
document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.testimonials-slider');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const totalSlides = document.querySelectorAll('.testimonial-group').length;

    function updateSlider() {
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
    });

    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    });

    // Click on dots to navigate
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            updateSlider();
        });
    });

    // Auto slide every 5 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }, 5000);
});

// Add animation on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.service-card, .portfolio-item, .testimonial');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial styles for animation
document.querySelectorAll('.service-card, .portfolio-item, .testimonial').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Add scroll event listener
window.addEventListener('scroll', animateOnScroll);
// Initial check for elements in view
animateOnScroll();

// Log when the script is loaded
console.log('Script loaded successfully');

// --- Section fade-in on scroll (Intersection Observer) ---
function sectionFadeIn() {
    const sections = document.querySelectorAll('.why-choose, .process');
    const observer = new window.IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, { threshold: 0.2 });
    sections.forEach(section => observer.observe(section));
}
sectionFadeIn();

// --- Parallax blobs (subtle) ---
function parallaxBlobs() {
    const allBlobs = document.querySelectorAll('.blobs .blob');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        allBlobs.forEach((blob, i) => {
            const speed = 0.03 + i * 0.02; // much less movement
            blob.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });
}
parallaxBlobs();

// Testimonials Carousel Functionality
document.addEventListener('DOMContentLoaded', function() {
    const testimonialsGrid = document.querySelector('.testimonials__grid');
    const prevBtn = document.querySelector('.testimonials__nav-btn--prev');
    const nextBtn = document.querySelector('.testimonials__nav-btn--next');
    const dots = document.querySelectorAll('.testimonials__dot');
    
    if (!testimonialsGrid || !prevBtn || !nextBtn) return;
    
    let currentSlide = 0;
    const totalSlides = 3; // 6 testimonials in groups of 2
    const testimonialsPerSlide = 2;
    
    // Function to show specific slide
    function showSlide(slideIndex) {
        if (slideIndex < 0) slideIndex = totalSlides - 1;
        if (slideIndex >= totalSlides) slideIndex = 0;
        
        currentSlide = slideIndex;
        
        // Calculate which testimonials to show
        const startIndex = slideIndex * testimonialsPerSlide;
        const endIndex = startIndex + testimonialsPerSlide;
        
        // Hide all testimonials
        const allTestimonials = testimonialsGrid.querySelectorAll('.testimonial-card');
        allTestimonials.forEach((testimonial, index) => {
            if (index >= startIndex && index < endIndex) {
                testimonial.style.display = 'block';
                testimonial.style.animation = 'fadeInUp 0.6s ease-out';
            } else {
                testimonial.style.display = 'none';
            }
        });
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === slideIndex);
        });
    }
    
    // Event listeners for navigation buttons
    prevBtn.addEventListener('click', () => {
        showSlide(currentSlide - 1);
    });
    
    nextBtn.addEventListener('click', () => {
        showSlide(currentSlide + 1);
    });
    
    // Event listeners for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
    
    // Auto-play functionality (optional)
    let autoPlayInterval;
    
    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000); // Change slide every 5 seconds
    }
    
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }
    }
    
    // Start auto-play on mobile
    if (window.innerWidth <= 576) {
        startAutoPlay();
        
        // Stop auto-play when user interacts
        testimonialsGrid.addEventListener('mouseenter', stopAutoPlay);
        testimonialsGrid.addEventListener('mouseleave', startAutoPlay);
    }
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth <= 576) {
            // Mobile view - show carousel
            showSlide(currentSlide);
            if (!autoPlayInterval) startAutoPlay();
        } else {
            // Desktop view - show all testimonials
            const allTestimonials = testimonialsGrid.querySelectorAll('.testimonial-card');
            allTestimonials.forEach(testimonial => {
                testimonial.style.display = 'block';
            });
            stopAutoPlay();
        }
    });
    
    // Initialize first slide on mobile
    if (window.innerWidth <= 576) {
        showSlide(0);
    }
});

// Intersection Observer for testimonials animations
const testimonialObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const testimonialObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, testimonialObserverOptions);

// Observe testimonial cards for animation
document.addEventListener('DOMContentLoaded', function() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach(card => {
        testimonialObserver.observe(card);
    });
});
