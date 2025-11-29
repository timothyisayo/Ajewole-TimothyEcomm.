document.addEventListener('DOMContentLoaded', () => {
  // Typewriter effect for hero
  const typewriterEl = document.getElementById('typewriter');
  const text = "Discover the future of gadgets";
  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      typewriterEl.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  }
  typeWriter();

  // Sequential reveal trust badges
  const badges = document.querySelectorAll('.trust-card');
  badges.forEach((badge, idx) => {
    setTimeout(() => {
      badge.style.opacity = 1;
      badge.style.transform = 'translateY(0)';
    }, 1500 + idx * 600);
  });

  // Simple carousel auto-slide
  const slides = document.querySelectorAll('.carousel .slide');
  let current = 0;
  setInterval(() => {
    slides.forEach((s, idx) => {
      s.style.display = idx === current ? 'block' : 'none';
    });
    current = (current + 1) % slides.length;
  }, 3000);

  // Cart & wishlist counters
  let cart = [];
  let wishlist = [];
  function updateBadges() {
    document.getElementById('cart-count').textContent = cart.length;
    document.getElementById('wish-count').textContent = wishlist.length;
  }
  document.querySelectorAll('.product-card').forEach(card => {
    const title = card.querySelector('h3').textContent;
    const price = card.querySelector('.price').textContent;
    card.querySelector('.btn.btn-primary').addEventListener('click', () => {
      cart.push({ title, price });
      updateBadges();
      alert(`${title} added to cart 🛒`);
    });
    card.querySelector('.btn.btn-secondary').addEventListener('click', () => {
      wishlist.push({ title, price });
      updateBadges();
      alert(`${title} saved to wishlist ❤️`);
    });
  });
});
