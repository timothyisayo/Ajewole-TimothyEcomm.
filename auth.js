document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".auth-form");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const email = form.querySelector("input[type='email']");
      const password = form.querySelector("input[type='password']");
      const phone = form.querySelector("input[type='tel']");
      const name = form.querySelector("input[type='text']");

      // so basically if it isnt  name it will retrn as abeg use head  put the right thing
      if (name && !name.value.trim()) {
        alert("Please enter your full name.");
        return;
      }
      // sends error if there isnt an @ those werey wan whine mi kee
      if (!email.value.trim() || !email.value.includes("@")) { 
        alert("Please enter a valid email address.");
        return;
      }
      // if the number is less than 10  gree for them
      if (phone && phone.value.trim().length < 10) {
        alert("Please enter a valid phone number (at least 10 digits).");
        return;
      }
      // not less than 6 asapu
      if (!password.value.trim() || password.value.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
      }

      // send like the ansewr feom email and 
      // alert(`Success! Welcome ${name ? name.value : email.value}`);

      // === NEW: Call backend register API ===
      try {
        const res = await fetch("http://localhost:4000/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name ? name.value.trim() : "",
            email: email.value.trim(),
            password: password.value.trim()
          })
        });
        const data = await res.json();

        if (res.ok) {
          //  Save email so verify.html can display it
          sessionStorage.setItem("mt_pending_email", email.value.trim());

          //  Redirect to verify.html instead of signin.html
          window.location.href = "verify.html";
        } else {
          alert(data.message || "Registration error");
        }
      } catch (err) {
        console.error("Signup error:", err);
        alert("Something went wrong. Please try again.");
      }
    });
  }

  // reveal image sone after the other at 1.5 secomds interval then leave then till you reload the page type shi
  const images = document.querySelectorAll(".auth-images img");

  function revealImagesSequentially() {
    images.forEach((img, index) => {
      setTimeout(() => {
        img.style.opacity = "1";
        img.style.transform = "scale(1)"; // scale up to normal size
      }, index * 1500); // INDEXhash that kini gives a 1. secs delay each 
    });
  }

  if (images.length > 0) {
    revealImagesSequentially();
  }
});
document.addEventListener('DOMContentLoaded', () => {
  // Sequential reveal for images
  const images = document.querySelectorAll('.auth-images img');
  images.forEach((img, i) => {
    setTimeout(() => {
      img.style.opacity = 1;
      img.style.transform = 'scale(1)';
    }, i * 400);
  });

  // Password toggle
  const passwordInput = document.querySelector('input[type="password"]');
  if (passwordInput) {
    const toggle = document.createElement('span');
    toggle.textContent = '';
    toggle.style.cursor = 'pointer';
    toggle.style.marginLeft = '8px';
    passwordInput.insertAdjacentElement('afterend', toggle);

    toggle.addEventListener('click', () => {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
    });
  }

  // Signup form: store email in sessionStorage
  const signupForm = document.querySelector('.auth-form');
  if (signupForm) {
    signupForm.addEventListener('submit', e => {
      const emailInput = signupForm.querySelector('input[type="email"]');
      if (emailInput && emailInput.value.trim()) {
        sessionStorage.setItem('userEmail', emailInput.value.trim());
      }
    });
  }
});
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.auth-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // stop default form submission
    // TODO: add real authentication check here later
    alert('Signed in successfully!');
    window.location.href = 'index.html'; // redirect to home page
  });
});
