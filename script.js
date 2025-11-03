
// Modal functions
function openModal(id) {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const success = document.getElementById('contact-success');
    const error = document.getElementById('contact-error');
    
    if (validateEmail(document.getElementById('contact-email').value)) {
        success.textContent = 'Message sent! We\'ll respond within 24 hours.';
        success.className = 'form-message success';
        success.style.display = 'block';
        error.style.display = 'none';
        this.reset();
        setTimeout(() => success.style.display = 'none', 5000);
    } else {
        error.textContent = 'Please fill all fields correctly.';
        error.className = 'form-message error';
        error.style.display = 'block';
        setTimeout(() => error.style.display = 'none', 5000);
    }
});

// Help form submission
document.getElementById('helpForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const success = document.getElementById('help-success');
    const error = document.getElementById('help-error');
    
    if (validateEmail(document.getElementById('help-email').value)) {
        success.textContent = 'Query submitted! We\'ll respond within 24-48 hours.';
        success.className = 'form-message success';
        success.style.display = 'block';
        error.style.display = 'none';
        this.reset();
        setTimeout(() => success.style.display = 'none', 5000);
    } else {
        error.textContent = 'Please fill all fields correctly.';
        error.className = 'form-message error';
        error.style.display = 'block';
        setTimeout(() => error.style.display = 'none', 5000);
    }
});

// Mobile menu toggle
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Close menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('active');
    });
});

// Scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-scale').forEach(el => {
    observer.observe(el);
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Get all FAQ items
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
const question = item.querySelector('.faq-question');
const answer = item.querySelector('.faq-answer');

question.addEventListener('click', () => {
// Check if current item is active
const isActive = item.classList.contains('active');

// Close all FAQ items
faqItems.forEach(faqItem => {
faqItem.classList.remove('active');
const ans = faqItem.querySelector('.faq-answer');
ans.style.maxHeight = null;
});

// If the clicked item wasn't active, open it
if (!isActive) {
item.classList.add('active');
// Set max-height to the actual scroll height of the content
answer.style.maxHeight = answer.scrollHeight + 50 + 'px';
}
});
});


// Optional: Open first FAQ by default
// Uncomment the lines below to auto-open the first question
/*
const firstItem = faqItems[0];
firstItem.classList.add('active');
firstItem.querySelector('.faq-answer').style.maxHeight = 
firstItem.querySelector('.faq-answer').scrollHeight + 'px';
*/

// WAITLIST FORM AJAX SUBMISSION
document.getElementById('waitlistForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = document.getElementById('waitlistEmail').value;
    const submitBtn = document.getElementById('waitlistBtn');
    const errorDiv = document.getElementById('waitlistError');
    
    // Validate email
    if (!validateEmail(email)) {
        errorDiv.textContent = 'Please enter a valid email address';
        errorDiv.classList.add('show');
        return;
    }
    
    // Hide error and show loading
    errorDiv.classList.remove('show');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    try {
        const response = await fetch('send-waitlist.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `email=${encodeURIComponent(email)}`
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Show success message
            document.getElementById('successBackdrop').classList.add('show');
            document.getElementById('successMessage').classList.add('show');
            
            // Reset form
            document.getElementById('waitlistForm').reset();
        } else {
            // Show error
            errorDiv.textContent = data.message || 'Something went wrong. Please try again.';
            errorDiv.classList.add('show');
        }
    } catch (error) {
        console.error('Error:', error);
        errorDiv.textContent = 'Network error. Please check your connection and try again.';
        errorDiv.classList.add('show');
    } finally {
        // Remove loading state
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
});

// Close success message
function closeSuccessMessage() {
    document.getElementById('successBackdrop').classList.remove('show');
    document.getElementById('successMessage').classList.remove('show');
}

// Close on backdrop click
document.getElementById('successBackdrop').addEventListener('click', closeSuccessMessage);

// Email validation function
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Theme Toggle Functions
function setTheme(theme) {
    const body = document.body;
    const themeIcon = document.getElementById('themeIcon');
    const lightCard = document.getElementById('lightPreviewCard');
    const darkCard = document.getElementById('darkPreviewCard');
    
    if (theme === 'dark') {
        body.classList.add('dark-mode');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
        localStorage.setItem('theme', 'dark');
        
        if (lightCard && darkCard) {
            lightCard.classList.remove('active');
            darkCard.classList.add('active');
        }
    } else {
        body.classList.remove('dark-mode');
        if (themeIcon) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
        localStorage.setItem('theme', 'light');
        
        if (lightCard && darkCard) {
            lightCard.classList.add('active');
            darkCard.classList.remove('active');
        }
    }
}

function toggleTheme() {
    const body = document.body;
    if (body.classList.contains('dark-mode')) {
        setTheme('light');
    } else {
        setTheme('dark');
    }
}

// Load saved theme on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
});

// Add animation class to hero on load
window.addEventListener('load', () => {
    document.querySelector('.hero-content').classList.add('active');
});