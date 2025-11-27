document.addEventListener('DOMContentLoaded', () => {

  // 1. Initialize AOS (Animation Library)
  AOS.init({
    duration: 800,
    once: true,
    offset: 100
  });

  // 2. Mobile Menu Toggle Logic
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if(menuBtn && mobileMenu){
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // 3. Contact Form Validation
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      let valid = true;

      // Get input elements
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const tel = document.getElementById('tel');
      const address = document.getElementById('address');

      // Reset previous error messages
      document.querySelectorAll('.error-msg').forEach(el => el.remove());

      // Helper function to show error
      const showError = (input, message) => {
        const error = document.createElement('small');
        error.className = "error-msg";
        error.innerText = message;
        input.parentElement.appendChild(error);
        input.style.borderColor = "#ef4444";
        valid = false;
      };

      // Reset border colors
      [name, email, tel, address].forEach(input => {
        if(input) input.style.borderColor = "#334155"; // Slate-700
      });

      // Validate Name
      if (name.value.trim() === "") {
        showError(name, "Name is required.");
      }

      // Validate Email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value)) {
        showError(email, "Please enter a valid email.");
      }

      // Validate Telephone (Simple length check)
      if (tel.value.trim().length < 7) {
        showError(tel, "Please enter a valid phone number.");
      }

      // Validate Address
      if (address.value.trim() === "") {
        showError(address, "Address is required.");
      }

      // Stop form submission if invalid
      if (!valid) {
        e.preventDefault();
      } else {
        // Optional: Alert for demo purposes if not actually connected to backend yet
        // alert("Form Validated! Submitting...");
      }
    });
  }
});
