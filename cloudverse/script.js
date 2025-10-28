// script.js

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initServiceToggles();
    initScrollAnimations();
    initSmoothScrolling();
    initHoverEffects();
    initCounterAnimations();
});

// Service section toggle functionality
function initServiceToggles() {
    const serviceHeaders = document.querySelectorAll('.service-header');
    
    serviceHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const serviceItem = this.parentElement;
            const details = this.nextElementSibling;
            const plusIcon = this.querySelector('.plus-icon');
            
            // Close all other service items
            document.querySelectorAll('.service-details').forEach(item => {
                if (item !== details) {
                    item.classList.remove('active');
                    item.parentElement.querySelector('.plus-icon').textContent = '+';
                }
            });
            
            // Toggle current service item
            details.classList.toggle('active');
            plusIcon.textContent = details.classList.contains('active') ? '−' : '+';
            
            // Add animation to the active item
            if (details.classList.contains('active')) {
                serviceItem.style.transform = 'translateX(0)';
                serviceItem.style.opacity = '1';
            }
        });
    });
}

// Scroll animations for elements
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Section animation
                if (entry.target.tagName === 'SECTION') {
                    entry.target.classList.add('visible');
                }
                
                // Individual element animations
                if (entry.target.classList.contains('service-item')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, 100);
                }
                
                if (entry.target.classList.contains('reshaping-item')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0) scale(1)';
                    }, 200);
                }
                
                if (entry.target.classList.contains('work-item')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 300);
                }
                
                if (entry.target.classList.contains('milestone-item')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        // Start counter animation
                        if (!entry.target.dataset.animated) {
                            animateCounter(entry.target.querySelector('.milestone-number'));
                            entry.target.dataset.animated = 'true';
                        }
                    }, 400);
                }
                
                if (entry.target.classList.contains('team-item')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 500);
                }
                
                if (entry.target.classList.contains('brand-item')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 600);
                }
                
                if (entry.target.classList.contains('services-image')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, 700);
                }
                
                if (entry.target.classList.contains('testimonial-box')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, 800);
                }
                
                if (entry.target.classList.contains('book-call-btn')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, 900);
                }
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    const animatableElements = document.querySelectorAll(
        'section, .service-item, .reshaping-item, .work-item, .milestone-item, .team-item, .brand-item, .services-image, .testimonial-box, .book-call-btn'
    );
    
    animatableElements.forEach(element => {
        observer.observe(element);
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                updateActiveNavLink(targetId);
            }
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY + 100;
        
        document.querySelectorAll('section[id]').forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                updateActiveNavLink('#' + sectionId);
            }
        });
    });
}

function updateActiveNavLink(targetId) {
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === targetId) {
            link.classList.add('active');
        }
    });
}

// Enhanced hover effects
function initHoverEffects() {
    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
            if (this.classList.contains('btn-primary')) {
                this.style.transform = 'translateY(-3px) scale(1.05)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            if (this.classList.contains('btn-primary')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
    
    // Card hover effects with parallax
    const cards = document.querySelectorAll('.reshaping-item, .work-item, .team-item, .brand-item');
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateY = (x - centerX) / 25;
            const rotateX = (centerY - y) / 25;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
    
    // Text reveal animation on hover
    const serviceHeaders = document.querySelectorAll('.service-header h3');
    serviceHeaders.forEach(header => {
        header.addEventListener('mouseenter', function() {
            this.style.background = 'linear-gradient(45deg, #6C63FF, #FF6B6B)';
            this.style.webkitBackgroundClip = 'text';
            this.style.backgroundClip = 'text';
            this.style.color = 'transparent';
            this.style.transition = 'all 0.3s ease';
        });
        
        header.addEventListener('mouseleave', function() {
            this.style.background = 'none';
            this.style.color = '';
        });
    });
}

// Counter animation for milestones
function initCounterAnimations() {
    // This will be triggered by the scroll animation
}

function animateCounter(element) {
    const target = parseInt(element.textContent.replace('+', ''));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
    }, 16);
}

// Parallax effect for header
function initParallax() {
    const header = document.querySelector('header');
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        header.style.transform = `translateY(${rate}px)`;
    });
}

// Initialize parallax
initParallax();

// Loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add loading animation removal
    setTimeout(() => {
        const loadingElements = document.querySelectorAll('[style*="animation"]');
        loadingElements.forEach(el => {
            el.style.animation = 'none';
        });
    }, 1000);
});

// Cursor effect
function initCursorEffect() {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', function(e) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Add cursor styles
    const style = document.createElement('style');
    style.textContent = `
        .custom-cursor {
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid #6C63FF;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
            mix-blend-mode: difference;
        }
        
        .loaded .custom-cursor {
            animation: cursorPulse 2s infinite;
        }
        
        @keyframes cursorPulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.5); opacity: 0.5; }
            100% { transform: scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

// Initialize cursor effect
initCursorEffect();

// Mobile menu functionality
function initMobileMenu() {
    const nav = document.getElementById('navLinks');
    const menuToggle = document.getElementById('mobileMenuToggle');
    const overlay = document.getElementById('navOverlay');
    const body = document.body;

    // Toggle menu function
    function toggleMenu() {
        const isOpening = !nav.classList.contains('active');
        
        nav.classList.toggle('active');
        menuToggle.classList.toggle('active');
        overlay.classList.toggle('active');
        body.classList.toggle('menu-open');
        
        // Update aria-expanded for accessibility
        menuToggle.setAttribute('aria-expanded', isOpening);
    }

    // Toggle menu on button click
    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleMenu();
    });

    // Close menu when clicking on overlay
    overlay.addEventListener('click', function() {
        toggleMenu();
    });

    // Close menu when clicking on nav links
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            toggleMenu();
        });
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && nav.classList.contains('active')) {
            toggleMenu();
        }
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (nav.classList.contains('active') && 
            !nav.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            toggleMenu();
        }
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && nav.classList.contains('active')) {
            toggleMenu();
        }
    });
}

// Initialize mobile menu when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
});

// Form handling for contact section
function initFormHandling() {
    const bookCallButtons = document.querySelectorAll('.btn, .book-call-btn');
    
    bookCallButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Create modal for booking call
            createBookingModal();
        });
    });
}

function createBookingModal() {
    const modal = document.createElement('div');
    modal.classList.add('booking-modal');
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <h2>Book a Call</h2>
            <form class="booking-form">
                <input type="text" placeholder="Your Name" required>
                <input type="email" placeholder="Your Email" required>
                <input type="tel" placeholder="Your Phone">
                <select required>
                    <option value="">Select Service</option>
                    <option value="brand-identity">Brand Identity</option>
                    <option value="ui-ux">UI/UX Design</option>
                    <option value="development">Development</option>
                </select>
                <textarea placeholder="Tell us about your project..." rows="4"></textarea>
                <button type="submit" class="btn btn-primary">Schedule Call</button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        .booking-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            backdrop-filter: blur(5px);
        }
        
        .modal-content {
            background: white;
            padding: 40px;
            border-radius: 15px;
            max-width: 500px;
            width: 90%;
            position: relative;
            animation: modalSlideIn 0.3s ease;
        }
        
        @keyframes modalSlideIn {
            from { transform: translateY(-50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        .close-modal {
            position: absolute;
            top: 15px;
            right: 20px;
            font-size: 1.5rem;
            cursor: pointer;
        }
        
        .booking-form {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        
        .booking-form input,
        .booking-form select,
        .booking-form textarea {
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: 8px;
            font-size: 1rem;
        }
        
        .booking-form button {
            margin-top: 10px;
        }
    `;
    document.head.appendChild(modalStyle);
    
    // Close modal functionality
    modal.querySelector('.close-modal').addEventListener('click', function() {
        document.body.removeChild(modal);
        document.head.removeChild(modalStyle);
    });
    
    // Form submission
    modal.querySelector('.booking-form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you! We will contact you soon to schedule your call.');
        document.body.removeChild(modal);
        document.head.removeChild(modalStyle);
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
            document.head.removeChild(modalStyle);
        }
    });
}

// Initialize form handling
initFormHandling();

// Add some interactive background elements
function initBackgroundEffects() {
    const canvas = document.createElement('canvas');
    canvas.classList.add('background-canvas');
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createParticles() {
        particles = [];
        for (let i = 0; i < 50; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                speedX: Math.random() * 0.5 - 0.25,
                speedY: Math.random() * 0.5 - 0.25,
                color: `rgba(108, 99, 255, ${Math.random() * 0.1})`
            });
        }
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            if (particle.x > canvas.width) particle.x = 0;
            if (particle.x < 0) particle.x = canvas.width;
            if (particle.y > canvas.height) particle.y = 0;
            if (particle.y < 0) particle.y = canvas.height;
            
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    // Add canvas styles
    const canvasStyle = document.createElement('style');
    canvasStyle.textContent = `
        .background-canvas {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        }
    `;
    document.head.appendChild(canvasStyle);
    
    resizeCanvas();
    createParticles();
    animateParticles();
    
    window.addEventListener('resize', function() {
        resizeCanvas();
        createParticles();
    });
}

// Initialize background effects
// initBackgroundEffects(); // Uncomment if you want animated background particles

// Performance optimization
function initPerformanceOptimization() {
    // Lazy loading for images
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        if (img.dataset.src) {
            imageObserver.observe(img);
        }
    });
}

// Initialize performance optimization
initPerformanceOptimization();

// Add some console fun
console.log(`
     Boulevard Agency Landing Page
     Built with passion and creativity
     Enjoy the smooth animations!
    
    Thank you for checking out our code!
`);