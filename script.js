// MENU TOGGLE
const menuButton = document.getElementById('menu-button');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuButton.innerHTML = navLinks.classList.contains("open") ? "✕" : "☰";
});

// CONTACT FORM VALIDATION
const contactForm = document.getElementById('contact-form-id');
const messageDiv = document.getElementById('form-message');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if (!name || !email) {
        messageDiv.textContent = "Please fill all fields.";
        messageDiv.style.color = "red";
    } else {
        messageDiv.textContent = "Thank you! I’ll contact you soon.";
        messageDiv.style.color = "lightgreen";
        contactForm.reset();
    }
});

// SCROLL REVEAL ANIMATION
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach((sec) => {
        let sectionTop = sec.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight - 100) {
            sec.classList.add("active");
        }
    });
});

