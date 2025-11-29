document.addEventListener('DOMContentLoaded', () => {
  // ----------------------
  // Tabs toggle (center category tabs)
  // ----------------------
  document.querySelectorAll('.nav-tabs .tab').forEach(tab => {
    tab.addEventListener('click', e => {
      e.preventDefault();
      document.querySelectorAll('.nav-tabs .tab').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
    });
  });

  // ----------------------
  // Profile dropdown toggle
  // ----------------------
  (function setupProfileDropdown() {
    const toggle = document.querySelector('.profile-toggle');
    const dropdown = document.querySelector('.profile-menu .dropdown');
    if (!toggle || !dropdown) return;

    function setOpen(open) {
      dropdown.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', e => {
      e.stopPropagation();
      const isOpen = !dropdown.hidden;
      setOpen(!isOpen);
    });

    document.addEventListener('click', e => {
      if (!dropdown.contains(e.target) && !toggle.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') setOpen(false);
    });
  })();

  // ----------------------
  // Product search form (demo)
  // ----------------------
  (function setupSearchForm() {
    const form = document.querySelector('.search-card');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const category = document.getElementById('category')?.value || 'All Categories';
      const keyword = document.getElementById('keyword')?.value || 'Search term';
      const price = document.getElementById('price')?.value || 'Any price';
      const sort = document.getElementById('sort')?.value || 'Best Deals';

      const summary = `Searching products:
- Category: ${category}
- Keyword: ${keyword}
- Price: ${price}
- Sort: ${sort}`;

      console.log(summary);
      alert('Product search triggered (demo).');
    });
  })();

  // ----------------------
  // Sequential reveal animations
  // ----------------------
  (function sequentialReveal() {
    function reveal(el, delay = 0) {
      if (!el) return;
      el.style.opacity = 0;
      el.style.transform = 'translateY(20px)';
      setTimeout(() => {
        el.style.transition = 'opacity 600ms ease, transform 600ms ease';
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      }, delay);
    }

    const headline = document.querySelector('.hero-title');
    const searchCard = document.querySelector('.search-card');
    const mosaic = document.querySelector('.hero-right .mosaic');
    const deals = document.querySelector('.deals');

    reveal(headline, 0);
    reveal(searchCard, 600);
    reveal(mosaic, 1200);
    reveal(deals, 1800);
  })();

  // ----------------------
  // Cart & Wishlist Arrays
  // ----------------------
  let cart = [];
  let wishlist = [];

  function notify(message) {
    alert(message); // simple demo; replace with toast later
  }

  // ----------------------
  // Handle Product Actions
  // ----------------------
  document.querySelectorAll('.product-card').forEach(card => {
    const title = card.querySelector('h3')?.textContent || 'Unknown Item';
    const price = card.querySelector('.price')?.textContent || '';

    const cartBtn = card.querySelector('.btn.btn-primary');
    if (cartBtn) {
      cartBtn.addEventListener('click', () => {
        cart.push({ title, price });
        notify(`${title} added to cart 🛒`);
        console.log('Cart:', cart);
      });
    }

    const wishBtn = card.querySelector('.btn.btn-secondary');
    if (wishBtn) {
      wishBtn.addEventListener('click', () => {
        wishlist.push({ title, price });
        notify(`${title} saved to wishlist ❤️`);
        console.log('Wishlist:', wishlist);
      });
    }
  });
});
