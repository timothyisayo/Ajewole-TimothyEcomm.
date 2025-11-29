document.addEventListener('DOMContentLoaded', () => {
  // Typewriter effect for header
  const typewriterEl = document.getElementById('typewriter');
  const text = "Verify your MoyinTrades email";
  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      typewriterEl.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  }
  typeWriter();

  // Sequential reveal for messages
  const msgs = document.querySelectorAll('.auth-messages .msg');
  msgs.forEach((msg, idx) => {
    setTimeout(() => {
      msg.classList.add('visible');
    }, 2000 + idx * 1000);
  });

  // Show email from sessionStorage
  const emailDisplay = document.getElementById('emailDisplay');
  const storedEmail = sessionStorage.getItem('userEmail');
  if (storedEmail) emailDisplay.value = storedEmail;

  // Countdown timer
  const countdownEl = document.getElementById('countdown');
  const resendBtn = document.getElementById('resendBtn');
  let timeLeft = 5 * 60;
  function updateCountdown() {
    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const seconds = String(timeLeft % 60).padStart(2, '0');
    countdownEl.textContent = `${minutes}:${seconds}`;
  }
  updateCountdown();
  const timer = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateCountdown();
    } else {
      clearInterval(timer);
      resendBtn.disabled = false;
      resendBtn.classList.add('enabled');
      resendBtn.textContent = 'Resend code';
    }
  }, 1000);

  // OTP form validation
  const otpForm = document.getElementById('otpForm');
  otpForm.addEventListener('submit', e => {
    e.preventDefault();
    const otpInput = document.getElementById('otpInput').value.trim();
    if (/^\d{6}$/.test(otpInput)) {
      alert('✅ Email verified successfully!');
      window.location.href = 'homee.html';
    } else {
      alert('❌ Please enter a valid 6-digit code.');
    }
  });

  // Resend button
  resendBtn.addEventListener('click', () => {
    if (!resendBtn.disabled) {
      alert('📧 A new code has been sent to your email.');
      timeLeft = 5 * 60;
      resendBtn.disabled = true;
      resendBtn.classList.remove('enabled');
      resendBtn.textContent = 'Resend code';
    }
  });
});
