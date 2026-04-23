// 1. Initialize Lucide Icons
lucide.createIcons();

// 2. Typewriter Effect Logic
const roles = ["Machine learning", "Frontend Developer", "Backend Developer"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeTarget = document.getElementById("type-target");

function type() {
    // FIX: Only run if we are on the page that has the typewriter (Home page)
    if (!typeTarget) return;

    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typeTarget.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typeTarget.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 60 : 150;

    if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2000; 
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length; 
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

// Start the animation when the page loads
document.addEventListener("DOMContentLoaded", type);

// 3. WhatsApp Function
function sendToWhatsapp() {
    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const messageField = document.getElementById('message');

    if (nameField && emailField && messageField) {
        let name = nameField.value;
        let email = emailField.value;
        let message = messageField.value;

        // Validation: Don't send empty messages
        if(!name || !message) {
            alert("Please fill in your name and message!");
            return;
        }

        let phoneNumber = "254705111596"; 

        let finalMessage = "Hello Meshack! %0a%0a" +
            "*Name:* " + name + "%0a" +
            "*Email:* " + email + "%0a" +
            "*Message:* " + message;

        let url = "https://wa.me/" + phoneNumber + "?text=" + finalMessage;
        window.open(url, '_blank').focus();
    } else {
        console.error("Form fields not found!");
    }
}
