/* ===== PRODUCTS DATA ===== */
const products = [
  { id:1, name:"Aarambh Nebula X",     price:189, img:"images/hero-sneaker.png",    category:"limited", badge:"Limited" },
  { id:2, name:"Aarambh Venom Runner",  price:149, img:"images/sneaker-runner.png",  category:"running", badge:null },
  { id:3, name:"Aarambh Phantom Street", price:169, img:"images/sneaker-street.png", category:"street",  badge:null },
  { id:4, name:"Aarambh Electric Surge", price:199, img:"images/sneaker-neon-blue.png", category:"street", badge:"New" },
  { id:5, name:"Aarambh Blaze Pro",     price:179, img:"images/sneaker-fire-red.png", category:"running", badge:null },
  { id:6, name:"Aarambh Midas Touch",   price:229, img:"images/sneaker-gold.png",     category:"limited", badge:"Limited" },
  { id:7, name:"Aarambh Stealth Runner",price:159, img:"images/sneaker-runner.png",   category:"running", badge:null },
  { id:8, name:"Aarambh Shadow Elite",  price:209, img:"images/sneaker-street.png",   category:"street",  badge:"New" },
];

const trendingProducts = [
  { id:9,  name:"Aarambh Nova Drift",  price:189, img:"images/sneaker-neon-blue.png" },
  { id:10, name:"Aarambh Crimson Fury", price:199, img:"images/sneaker-fire-red.png" },
  { id:11, name:"Aarambh Luxe One",    price:249, img:"images/sneaker-gold.png" },
  { id:12, name:"Aarambh Ghost Walker", price:179, img:"images/hero-sneaker.png" },
  { id:13, name:"Aarambh Viper Strike", price:169, img:"images/sneaker-street.png" },
  { id:14, name:"Aarambh Pulse Run",   price:159, img:"images/sneaker-runner.png" },
  { id:15, name:"Aarambh Solar Flare",  price:219, img:"images/sneaker-fire-red.png" },
  { id:16, name:"Aarambh Titan Edge",   price:209, img:"images/sneaker-neon-blue.png" },
];

/* ===== CART STATE ===== */
let cart = [];

/* ===== DOM ELEMENTS ===== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const navbar        = $('#navbar');
const hamburger     = $('#hamburger');
const navLinks      = $('#navLinks');
const cartBtn       = $('#cartBtn');
const cartPanel     = $('#cartPanel');
const cartOverlay   = $('#cartOverlay');
const cartClose     = $('#cartClose');
const cartItems     = $('#cartItems');
const cartEmpty     = $('#cartEmpty');
const cartFooter    = $('#cartFooter');
const cartCount     = $('#cartCount');
const cartTotal     = $('#cartTotal');
const productsGrid  = $('#productsGrid');
const sliderTrack   = $('#sliderTrack');
const sliderPrev    = $('#sliderPrev');
const sliderNext    = $('#sliderNext');
const scrollProgress= $('#scrollProgress');
const cursorGlow    = $('#cursorGlow');
const heroShoe      = $('#heroShoe');
const toast         = $('#toast');
const toastMsg      = $('#toastMsg');

/* ===== SCROLL PROGRESS BAR ===== */
function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = progress + '%';
}

/* ===== NAVBAR SCROLL EFFECT ===== */
function updateNavbar() {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}

/* ===== ACTIVE NAV LINK ===== */
function updateActiveLink() {
  const sections = $$('section[id]');
  const scrollY = window.scrollY + 200;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = $(`.nav-link[href="#${id}"]`);
    if (link) {
      link.classList.toggle('active', scrollY >= top && scrollY < top + height);
    }
  });
}

/* ===== CURSOR GLOW ===== */
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});

/* ===== HERO PARALLAX ===== */
function heroParallax() {
  if (!heroShoe) return;
  const scrollY = window.scrollY;
  const speed = 0.3;
  heroShoe.style.transform = `translateY(${scrollY * speed * -0.3}px) rotate(${-5 + scrollY * 0.01}deg)`;
}

/* ===== HERO PARTICLES ===== */
function createParticles() {
  const container = $('#heroParticles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.style.cssText = `
      position:absolute;
      width:${Math.random() * 4 + 1}px;
      height:${Math.random() * 4 + 1}px;
      background: rgba(108,92,231,${Math.random() * 0.5 + 0.1});
      border-radius:50%;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      animation: particleFloat ${Math.random() * 10 + 10}s linear infinite;
      animation-delay: ${Math.random() * 5}s;
    `;
    container.appendChild(particle);
  }
  // Inject keyframe
  if (!$('#particleStyle')) {
    const style = document.createElement('style');
    style.id = 'particleStyle';
    style.textContent = `
      @keyframes particleFloat {
        0%   { transform: translate(0,0)   rotate(0deg);   opacity:0; }
        10%  { opacity:1; }
        90%  { opacity:1; }
        100% { transform: translate(${Math.random()>0.5?'':'-'}100px, -200px) rotate(360deg); opacity:0; }
      }
    `;
    document.head.appendChild(style);
  }
}

/* ===== SCROLL REVEAL ===== */
function revealOnScroll() {
  const elements = $$('.reveal-up');
  const windowHeight = window.innerHeight;
  elements.forEach((el, i) => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - 80) {
      setTimeout(() => el.classList.add('revealed'), i * 50);
    }
  });
}

/* ===== RENDER PRODUCTS ===== */
function renderProducts(filter = 'all') {
  const filtered = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  productsGrid.innerHTML = filtered.map((p, i) => `
    <div class="product-card reveal-up revealed" style="animation-delay:${i * 0.08}s">
      <div class="product-card-inner">
        <div class="product-img-wrap">
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
          <div class="product-quick-view">
            <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">Quick Add</button>
          </div>
        </div>
        <div class="product-info">
          <h3 class="product-name">${p.name}</h3>
          <div class="product-price-row">
            <span class="product-price">$${p.price}</span>
            <button class="add-to-cart-btn" onclick="addToCart(${p.id})" aria-label="Add ${p.name} to cart">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Apply 3D tilt effect
  apply3DTilt();
}

/* ===== 3D TILT EFFECT ===== */
function apply3DTilt() {
  const cards = $$('.product-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;
      const inner = card.querySelector('.product-card-inner');
      if (inner) {
        inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      }
    });
    card.addEventListener('mouseleave', () => {
      const inner = card.querySelector('.product-card-inner');
      if (inner) {
        inner.style.transform = 'rotateX(0) rotateY(0)';
      }
    });
  });
}

/* ===== FILTER BUTTONS ===== */
$$('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    // Fade out
    productsGrid.style.opacity = '0';
    productsGrid.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      renderProducts(filter);
      // Force reflow
      void productsGrid.offsetHeight;
      productsGrid.style.opacity = '1';
      productsGrid.style.transform = 'translateY(0)';
    }, 300);
  });
});

// Add transition to grid
productsGrid.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

/* ===== RENDER TRENDING SLIDER ===== */
function renderSlider() {
  sliderTrack.innerHTML = trendingProducts.map(p => `
    <div class="slider-card">
      <div class="slider-card-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="slider-card-info">
        <h4 class="slider-card-name">${p.name}</h4>
        <span class="slider-card-price">$${p.price}</span>
      </div>
    </div>
  `).join('');
}

/* ===== SLIDER CONTROLS ===== */
let sliderPos = 0;
const SLIDER_STEP = 324; // card width + gap

function updateSlider() {
  sliderTrack.style.transform = `translateX(${-sliderPos}px)`;
}

sliderPrev.addEventListener('click', () => {
  sliderPos = Math.max(0, sliderPos - SLIDER_STEP);
  updateSlider();
});

sliderNext.addEventListener('click', () => {
  const maxScroll = sliderTrack.scrollWidth - sliderTrack.parentElement.offsetWidth;
  sliderPos = Math.min(maxScroll, sliderPos + SLIDER_STEP);
  updateSlider();
});

// Auto-scroll slider
let autoSliderInterval;
function startAutoSlider() {
  autoSliderInterval = setInterval(() => {
    const maxScroll = sliderTrack.scrollWidth - sliderTrack.parentElement.offsetWidth;
    sliderPos += SLIDER_STEP;
    if (sliderPos > maxScroll) sliderPos = 0;
    updateSlider();
  }, 4000);
}

function stopAutoSlider() {
  clearInterval(autoSliderInterval);
}

const slider = $('#slider');
slider.addEventListener('mouseenter', stopAutoSlider);
slider.addEventListener('mouseleave', startAutoSlider);

// Drag support
let isDragging = false, startX, scrollLeft;
slider.addEventListener('mousedown', (e) => {
  isDragging = true;
  startX = e.pageX;
  scrollLeft = sliderPos;
  stopAutoSlider();
});
document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  const dx = e.pageX - startX;
  const maxScroll = sliderTrack.scrollWidth - slider.offsetWidth;
  sliderPos = Math.max(0, Math.min(maxScroll, scrollLeft - dx));
  updateSlider();
});
document.addEventListener('mouseup', () => {
  if (isDragging) {
    isDragging = false;
    startAutoSlider();
  }
});

/* ===== CART FUNCTIONALITY ===== */
function openCart() {
  cartPanel.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartPanel.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function addToCart(productId) {
  const allProducts = [...products, ...trendingProducts];
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Update count badge
  cartCount.textContent = totalItems;
  cartCount.classList.toggle('visible', totalItems > 0);

  // Update cart items
  if (cart.length === 0) {
    cartEmpty.style.display = 'flex';
    cartFooter.style.display = 'none';
    // Remove all cart-item elements
    $$('.cart-item').forEach(el => el.remove());
  } else {
    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'block';

    // Remove existing items
    $$('.cart-item').forEach(el => el.remove());

    // Re-render
    cart.forEach(item => {
      const div = document.createElement('div');
      div.classList.add('cart-item');
      div.innerHTML = `
        <div class="cart-item-img"><img src="${item.img}" alt="${item.name}" /></div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price} × ${item.qty}</div>
          <div class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</div>
        </div>
      `;
      cartItems.insertBefore(div, cartEmpty);
    });
  }

  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
}

/* ===== TOAST ===== */
let toastTimer;
function showToast(msg) {
  toastMsg.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

/* ===== MOBILE MENU ===== */
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
  document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

// Close menu on link click
$$('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    document.body.style.overflow = '';
  });
});

/* ===== FORMS ===== */
$('#newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Welcome to the Aarambh Club! 🎉');
  e.target.reset();
});

$('#contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Message sent successfully! We\'ll get back to you soon.');
  e.target.reset();
});

/* ===== CHECKOUT ===== */
$('#checkoutBtn').addEventListener('click', () => {
  showToast('Checkout flow coming soon! 🚀');
});

/* ===== SCROLL EVENT ===== */
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateScrollProgress();
      updateNavbar();
      updateActiveLink();
      heroParallax();
      revealOnScroll();
      ticking = false;
    });
    ticking = true;
  }
});

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  renderProducts();
  renderSlider();
  startAutoSlider();
  revealOnScroll();
  updateNavbar();

  // Initial delay reveal for hero elements
  setTimeout(() => {
    $$('.hero .reveal-up').forEach((el, i) => {
      setTimeout(() => el.classList.add('revealed'), i * 150);
    });
  }, 200);
});
