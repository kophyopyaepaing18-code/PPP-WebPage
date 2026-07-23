// Simple interaction script for your portfolio

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Smooth dynamic highlight for Navbar navigation
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Remove active style from all links
            navLinks.forEach(l => l.style.color = '#ccd6f6');
            // Add accent color to clicked link
            e.target.style.color = '#00bcd4';
        });
    });

    // 2. Contact Form Simple Handling 
    const form = document.getElementById('portfolioForm');
    
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Temporary alert for testing functionality
            alert('Awesome! Thanks for reaching out. I will get back to you as soon as possible.');
            form.reset();
        });
    }
});