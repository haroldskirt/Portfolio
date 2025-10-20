// script.js - JavaScript for interactivity in the IT Portfolio Website

// Select elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const form = document.getElementById('contact-form'); // Only on contact.html
const formMessage = document.getElementById('form-message');
const projectButtons = document.querySelectorAll('.project-btn'); // Only on projects.html

// Add event listener for hamburger menu (on all pages with navigation)
if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.textContent = navLinks.classList.contains('active') ? '✖' : '☰';
    });
}

// Project buttons to show alerts (on projects.html)
if (projectButtons.length > 0) {
    projectButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert('More details: This is a placeholder for project details.');
        });
    });
}

// Form validation (on contact.html)
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (name === '' || email === '' || message === '') {
            formMessage.textContent = 'Please fill in all fields.';
            formMessage.style.color = '#FF0000'; // Error color
            return;
        }

        if (!validateEmail(email)) {
            formMessage.textContent = 'Please enter a valid email address.';
            formMessage.style.color = '#FF0000';
            return;
        }

        formMessage.textContent = 'Message sent successfully! (Simulated)';
        formMessage.style.color = '#FFFFFF';
        form.reset();
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}

// Additional interactivity if needed (e.g., for typing text on home page)
const typingText = document.querySelector('.typing-text span');
if (typingText) {
    const words = ["Web Developer", "Software Engineer", "UI/UX Designer"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
        const currentWord = words[wordIndex];
        const currentChar = isDeleting ? currentWord.substring(0, charIndex - 1) : currentWord.substring(0, charIndex + 1);
        typingText.textContent = currentChar;
        
        if (!isDeleting && currentChar === currentWord) {
            isDeleting = true;
            setTimeout(type, 1000); // Pause before deleting
        } else if (isDeleting && currentChar === '') {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 500);
        } else {
            const speed = isDeleting ? 50 : 100;
            setTimeout(type, speed);
        }
    };

    if (typingText) type(); // Start typing effect if element exists
}