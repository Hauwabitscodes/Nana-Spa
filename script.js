// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// Smooth Scroll (Optional)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
        navLinks.classList.remove('show');
    });
});

// Contact

document.getElementById("contact").addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent page reload

  // Immediately show “Message was sent”
  const statusMessage = document.getElementById("statusMessage");
  statusMessage.textContent = "Message was sent!";
  statusMessage.style.display = "block";

  // (Optional) Send data to backend via fetch
  const formData = new FormData(this);
  
  fetch("/api/contact", {
    method: "POST",
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    // You can update the message if the server confirms success
    statusMessage.textContent = "Message sent successfully!";
  })
  .catch(error => {
    statusMessage.textContent = "Error sending message. Please try again.";
    statusMessage.style.color = "red";
  });

  // (Optional) Reset form after submission
  this.reset();
});