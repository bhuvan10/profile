// Mobile Navigation Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

mobileMenu.addEventListener('click', function() {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for animations
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(element => {
        observer.observe(element);
    });
};

// Add animation classes to elements
const addAnimationClasses = () => {
    // Add animation classes to various elements
    const elementsToAnimate = [
        '.about-content',
        '.skill-category',
        '.timeline-item',
        '.education-item',
        '.project-card',
        '.contact-content'
    ];

    elementsToAnimate.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.classList.add('animate-on-scroll');
        });
    });
};

// Skill bar animation
const animateSkillBars = () => {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.getAttribute('data-progress');
                entry.target.style.width = progress + '%';
            }
        });
    }, {
        threshold: 0.5
    });

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
};

// Counter animation for stats (disabled to prevent auto-changing)
const animateCounters = () => {
    // Disabled counter animation to keep static values
    // If you want to re-enable, uncomment below and fix the parsing logic
    
    /* 
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const originalText = counter.getAttribute('data-original') || counter.textContent;
                counter.setAttribute('data-original', originalText);
                
                // Handle different number formats (3+, 10+, 9.03)
                if (originalText.includes('.')) {
                    // Decimal numbers like 9.03 - don't animate
                    counter.textContent = originalText;
                } else {
                    // Regular numbers with suffixes
                    const target = parseInt(originalText.replace(/[^\d]/g, ''));
                    const suffix = originalText.replace(/[\d]/g, '');
                    let current = 0;
                    const increment = target / 30;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            counter.textContent = target + suffix;
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current) + suffix;
                        }
                    }, 50);
                }
            }
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        observer.observe(counter);
    });
    */
};

// Contact form handling
const handleContactForm = () => {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Validate form (basic validation)
        if (!data.name || !data.email || !data.subject || !data.message) {
            alert('Please fill in all fields.');
            return;
        }
        
        if (!isValidEmail(data.email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Show success message (replace with actual form handling)
        alert('Thank you for your message! I\'ll get back to you soon.');
        form.reset();
        
        // Here you would typically send the data to your server
        // Example: fetch('/contact', { method: 'POST', body: formData })
    });
};

// Email validation helper
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Typing animation for hero title
const typeWriter = () => {
    const heroTitle = document.querySelector('.hero-title');
    const originalText = heroTitle.innerHTML;
    const textToType = "Hi, I'm Your Name";
    
    // Only run typing animation on desktop
    if (window.innerWidth > 768) {
        heroTitle.innerHTML = "Hi, I'm <span class='highlight'></span>";
        const highlightSpan = heroTitle.querySelector('.highlight');
        let i = 0;
        const nameText = "Your Name";
        
        const typeInterval = setInterval(() => {
            if (i < nameText.length) {
                highlightSpan.textContent += nameText.charAt(i);
                i++;
            } else {
                clearInterval(typeInterval);
            }
        }, 100);
    }
};

// Parallax effect for hero section
const parallaxEffect = () => {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const rate = scrolled * -0.5;
        
        if (hero) {
            hero.style.transform = `translate3d(0, ${rate}px, 0)`;
        }
    });
};

// Theme toggle (optional feature)
const themeToggle = () => {
    const toggleButton = document.createElement('button');
    toggleButton.innerHTML = '<i class="fas fa-moon"></i>';
    toggleButton.className = 'theme-toggle';
    toggleButton.style.cssText = `
        position: fixed;
        top: 50%;
        right: 20px;
        transform: translateY(-50%);
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background: #4f46e5;
        color: white;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(79, 70, 229, 0.3);
        z-index: 1000;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(toggleButton);
    
    toggleButton.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        toggleButton.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
};

// Cursor trail effect (optional)
const cursorTrail = () => {
    const trail = [];
    const trailLength = 10;
    
    for (let i = 0; i < trailLength; i++) {
        const dot = document.createElement('div');
        dot.className = 'cursor-dot';
        dot.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: #4f46e5;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: ${1 - i / trailLength};
            transition: all 0.1s ease;
        `;
        document.body.appendChild(dot);
        trail.push(dot);
    }
    
    document.addEventListener('mousemove', (e) => {
        trail.forEach((dot, index) => {
            setTimeout(() => {
                dot.style.left = e.clientX + 'px';
                dot.style.top = e.clientY + 'px';
            }, index * 30);
        });
    });
};

// Smooth scroll for experience timeline
const initExperienceTimeline = () => {
    const timelineContainer = document.querySelector('.experience-timeline-container');
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    if (!timelineContainer) return;
    
    // Add smooth scroll behavior
    timelineContainer.style.scrollBehavior = 'smooth';
    
    // Optional: Add scroll indicator or navigation
    const addScrollIndicator = () => {
        const indicator = document.createElement('div');
        indicator.className = 'timeline-scroll-indicator';
        indicator.innerHTML = '<i class="fas fa-chevron-down"></i>';
        indicator.style.cssText = `
            position: absolute;
            bottom: 10px;
            left: 50%;
            transform: translateX(-50%);
            color: #4f46e5;
            animation: bounce 2s infinite;
            cursor: pointer;
            font-size: 18px;
        `;
        
        indicator.addEventListener('click', () => {
            timelineContainer.scrollTop += 200;
        });
        
        // Hide indicator when fully scrolled
        timelineContainer.addEventListener('scroll', () => {
            const isScrolledToBottom = timelineContainer.scrollHeight - timelineContainer.clientHeight <= timelineContainer.scrollTop + 1;
            indicator.style.opacity = isScrolledToBottom ? '0' : '1';
        });
        
        timelineContainer.style.position = 'relative';
        timelineContainer.appendChild(indicator);
    };
    
    // Add scroll indicator if timeline is scrollable
    if (timelineContainer.scrollHeight > timelineContainer.clientHeight) {
        addScrollIndicator();
    }
};

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    addAnimationClasses();
    animateOnScroll();
    animateSkillBars();
    animateCounters();
    handleContactForm();
    initExperienceTimeline();
    enhanceVisualElements();
    
    // Optional features (uncomment to enable)
    // typeWriter();
    // parallaxEffect();
    // themeToggle();
    // cursorTrail();
});

// Enhanced visual effects for new design elements
const enhanceVisualElements = () => {
    // Add interactive effects to floating shapes
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        shape.addEventListener('mouseenter', () => {
            shape.style.transform = 'scale(1.1) translateY(-10px)';
        });
        
        shape.addEventListener('mouseleave', () => {
            shape.style.transform = 'scale(1) translateY(0px)';
        });
        
        // Add random rotation for more dynamic feel
        const randomRotation = Math.random() * 20 - 10;
        shape.style.transform += ` rotate(${randomRotation}deg)`;
    });
    
    // Add staggered animation to achievement badges
    const badges = document.querySelectorAll('.badge');
    badges.forEach((badge, index) => {
        badge.style.animationDelay = `${index * 0.2}s`;
        badge.classList.add('fade-in');
    });
};

// Performance optimization: debounce scroll events
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Optimize scroll event handling
window.addEventListener('scroll', debounce(() => {
    // Any scroll-based animations or effects go here
}, 16)); // ~60fps

// Add loading animation
window.addEventListener('load', function() {
    // Hide loading screen if you add one
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.display = 'none';
    }
    
    // Trigger entrance animations
    document.body.classList.add('loaded');
});

// Handle resize events
window.addEventListener('resize', debounce(() => {
    // Handle any resize-specific logic
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
}, 250));

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        navMenu.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
});

// Enhanced accessibility
const enhanceAccessibility = () => {
    // Add skip link
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: #4f46e5;
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 10000;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main landmark if not present
    if (!document.getElementById('main')) {
        const main = document.querySelector('.hero') || document.querySelector('main');
        if (main) {
            main.id = 'main';
            main.setAttribute('role', 'main');
        }
    }
};

// Call accessibility enhancements
enhanceAccessibility();
