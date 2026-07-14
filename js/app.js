// =====================================================
//  SHOPKART - Complete E-Commerce Application Logic
// =====================================================

// ===== DATA STORE =====
const AppState = {
  currentUser: null,
  currentPage: 'home',
  cart: [],
  orders: [],
  couponApplied: false,
  couponDiscount: 0,
  checkoutStep: 1,
  selectedAddress: 0,
  selectedPayment: null,
  paymentDetails: {},
  adminView: 'dashboard',
  filterCategory: 'all',
};

// ===== DEMO CREDENTIALS =====
const DEMO_USERS = [
  { id: 1, email: 'user@shopkart.com', password: 'user123', name: 'Alex Johnson', role: 'user', avatar: 'AJ' },
  { id: 2, email: 'admin@shopkart.com', password: 'admin123', name: 'Admin User', role: 'admin', avatar: 'AU' },
];

// ===== PRODUCTS DATA =====
let PRODUCTS = [
  { id: 1, name: 'Apple AirPods Pro (2nd Gen)', category: 'electronics', price: 24999, originalPrice: 29999, rating: 4.8, reviews: 2341, emoji: '🎧', badge: 'hot', description: 'Active Noise Cancellation, Adaptive Transparency' },
  { id: 2, name: 'Nike Air Max 270 Running Shoes', category: 'fashion', price: 8999, originalPrice: 12999, rating: 4.6, reviews: 1876, emoji: '👟', badge: 'sale', description: 'Breathable mesh upper, Max Air cushioning' },
  { id: 3, name: 'Sony WH-1000XM5 Headphones', category: 'electronics', price: 29999, originalPrice: 34999, rating: 4.9, reviews: 3120, emoji: '🎵', badge: 'new', description: 'Industry-leading noise cancellation' },
  { id: 4, name: 'Organic Green Tea Set', category: 'food', price: 799, originalPrice: 999, rating: 4.3, reviews: 654, emoji: '🍵', badge: null, description: 'Premium Darjeeling first flush green tea' },
  { id: 5, name: 'LEGO Technic Ferrari Supercar', category: 'toys', price: 12999, originalPrice: 15999, rating: 4.7, reviews: 987, emoji: '🚗', badge: 'hot', description: '1677 pieces, detailed Ferrari replica' },
  { id: 6, name: 'Samsung Galaxy Watch 6', category: 'electronics', price: 27999, originalPrice: 32999, rating: 4.5, reviews: 1543, emoji: '⌚', badge: 'new', description: 'Advanced health monitoring, 40mm' },
  { id: 7, name: 'Artisan Coffee Beans 1kg', category: 'food', price: 1299, originalPrice: 1599, rating: 4.6, reviews: 423, emoji: '☕', badge: null, description: 'Single origin Colombian arabica beans' },
  { id: 8, name: 'Yoga Mat Premium Non-Slip', category: 'sports', price: 2499, originalPrice: 3499, rating: 4.4, reviews: 789, emoji: '🧘', badge: 'sale', description: 'Eco-friendly TPE material, 6mm thick' },
  { id: 9, name: 'Mechanical Gaming Keyboard', category: 'electronics', price: 6999, originalPrice: 8999, rating: 4.7, reviews: 2100, emoji: '⌨️', badge: 'hot', description: 'RGB backlit, Cherry MX switches' },
  { id: 10, name: 'Levi\'s 511 Slim Fit Jeans', category: 'fashion', price: 3499, originalPrice: 4999, rating: 4.5, reviews: 3421, emoji: '👖', badge: null, description: 'Classic slim fit, stretch denim' },
  { id: 11, name: 'Instant Pot Duo 7-in-1', category: 'home', price: 7999, originalPrice: 9999, rating: 4.8, reviews: 5670, emoji: '🍲', badge: 'sale', description: 'Pressure cooker, slow cooker & more' },
  { id: 12, name: 'Wilson Pro Staff Tennis Racket', category: 'sports', price: 9999, originalPrice: 12999, rating: 4.6, reviews: 432, emoji: '🎾', badge: 'new', description: 'Pro performance, 97 sq inch head' },
];

const CATEGORIES = [
  { id: 'all', label: 'All Products', emoji: '🛍️' },
  { id: 'electronics', label: 'Electronics', emoji: '📱' },
  { id: 'fashion', label: 'Fashion', emoji: '👕' },
  { id: 'food', label: 'Food & Drinks', emoji: '🍕' },
  { id: 'sports', label: 'Sports', emoji: '⚽' },
  { id: 'toys', label: 'Toys', emoji: '🧸' },
  { id: 'home', label: 'Home & Kitchen', emoji: '🏠' },
];

const ADDRESSES = [
  { id: 0, name: 'Alex Johnson', line1: '42 MG Road, Koramangala', line2: 'Bangalore, Karnataka 560034', phone: '9876543210' },
  { id: 1, name: 'Alex Johnson', line1: '15 Anna Salai, T. Nagar', line2: 'Chennai, Tamil Nadu 600017', phone: '9876543210' },
];

const PAYMENT_METHODS = [
  { id: 'upi', icon: '📱', label: 'UPI / GPay / PhonePe', sub: 'Pay instantly with UPI' },
  { id: 'card', icon: '💳', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', icon: '🏦', label: 'Net Banking', sub: 'All major banks' },
  { id: 'cod', icon: '💵', label: 'Cash on Delivery', sub: 'Pay when delivered' },
  { id: 'emi', icon: '📅', label: 'EMI (No Cost)', sub: '3, 6, 12 month options' },
];

const COUPONS = { SAVE10: 10, FLAT15: 15, SHOPKART20: 20 };

// ===== UTILS =====
const formatPrice = (p) => `₹${p.toLocaleString('en-IN')}`;
const getDiscount = (orig, cur) => `${Math.round((1 - cur/orig)*100)}% off`;
const generateOrderId = () => 'SKT' + Date.now().toString().slice(-8);

function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  t.innerHTML = `<span>${icons[type]}</span> ${msg}`;
  t.className = `toast show ${type}`;
  setTimeout(() => t.className = 'toast', 3000);
}

function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    html += i <= Math.floor(rating) ? '★' : (i - rating < 1 ? '½' : '☆');
  }
  return html;
}

// ===== CART LOGIC =====
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = AppState.cart.find(i => i.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    AppState.cart.push({ ...product, qty: 1 });
  }

  updateCartBadge();
  renderCart();
  showToast(`${product.name} added to cart!`, 'success');

  // Animate the add button
  const btn = document.querySelector(`[data-product-id="${productId}"]`);
  if (btn) {
    btn.textContent = '✓ Added!';
    btn.style.background = '#27AE60';
    setTimeout(() => {
      btn.innerHTML = '🛒 Add to Cart';
      btn.style.background = '';
    }, 1500);
  }
}

function removeFromCart(productId) {
  AppState.cart = AppState.cart.filter(i => i.id !== productId);
  updateCartBadge();
  renderCart();
}

function updateQty(productId, delta) {
  const item = AppState.cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else { updateCartBadge(); renderCart(); }
}

function updateCartBadge() {
  const total = AppState.cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (badge) {
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
  }
}

function getCartTotal() {
  return AppState.cart.reduce((s, i) => s + i.price * i.qty, 0);
}

function renderCart() {
  const body = document.getElementById('cartBody');
  if (!body) return;

  if (AppState.cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <span class="cart-empty-icon">🛒</span>
        <h3 style="color: #555; margin-bottom: 8px;">Your cart is empty</h3>
        <p>Add products to get started!</p>
      </div>`;
    renderOrderSummary();
    return;
  }

  body.innerHTML = AppState.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${item.id})">✕</button>
    </div>`).join('');

  renderOrderSummary();
}

function renderOrderSummary() {
  const summary = document.getElementById('orderSummary');
  if (!summary) return;

  const subtotal = getCartTotal();
  const shipping = subtotal > 0 ? (subtotal > 499 ? 0 : 49) : 0;
  const discount = AppState.couponApplied ? Math.round(subtotal * AppState.couponDiscount / 100) : 0;
  const total = subtotal + shipping - discount;

  summary.innerHTML = `
    <div class="coupon-row">
      <input class="coupon-input" id="couponInput" type="text" placeholder="Enter coupon code" value="${AppState.couponCode || ''}">
      <button class="coupon-btn" onclick="applyCoupon()">Apply</button>
    </div>
    ${AppState.couponApplied ? `<div class="coupon-success">🎉 Coupon applied! You save ${AppState.couponDiscount}%</div>` : ''}
    <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:#27AE60">FREE</span>' : formatPrice(shipping)}</span></div>
    ${discount > 0 ? `<div class="summary-row discount-row"><span>Discount (${AppState.couponDiscount}%)</span><span>−${formatPrice(discount)}</span></div>` : ''}
    <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
    ${AppState.cart.length > 0 ? `
    <button class="btn-checkout" onclick="proceedToCheckout()">🚀 Proceed to Checkout</button>
    <a class="continue-shopping" onclick="closeCart()">← Continue Shopping</a>
    ` : ''}
  `;
}

function applyCoupon() {
  const code = document.getElementById('couponInput')?.value.toUpperCase().trim();
  if (COUPONS[code]) {
    AppState.couponApplied = true;
    AppState.couponDiscount = COUPONS[code];
    AppState.couponCode = code;
    renderOrderSummary();
    showToast(`Coupon ${code} applied! ${COUPONS[code]}% discount.`, 'success');
  } else {
    showToast('Invalid coupon code. Try SAVE10, FLAT15 or SHOPKART20', 'error');
  }
}

// ===== CART DRAWER =====
function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  renderCart();
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
}

// ===== AUTH LOGIC =====
function showLogin() {
  document.getElementById('loginModal').classList.add('show');
  showLoginForm();
}

function hideLogin() {
  document.getElementById('loginModal').classList.remove('show');
}

function showLoginForm() {
  document.getElementById('loginForm').style.display = 'block';
  document.getElementById('registerForm').style.display = 'none';
}

function showRegisterForm() {
  document.getElementById('loginForm').style.display = 'none';
  document.getElementById('registerForm').style.display = 'block';
}

function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  const user = DEMO_USERS.find(u => u.email === email && u.password === password);
  if (user) {
    AppState.currentUser = user;
    updateNavForUser();
    hideLogin();
    showToast(`Welcome back, ${user.name}! 👋`, 'success');
    if (user.role === 'admin') navigateTo('admin');
  } else {
    showToast('Invalid credentials. Please try again.', 'error');
  }
}

function doRegister() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;

  if (!name || !email || !password) {
    showToast('Please fill all fields!', 'error');
    return;
  }

  if (DEMO_USERS.find(u => u.email === email)) {
    showToast('Email already registered. Please login.', 'error');
    return;
  }

  const newUser = {
    id: Date.now(),
    email, password, name,
    role: 'user',
    avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  };

  DEMO_USERS.push(newUser);
  AppState.currentUser = newUser;
  updateNavForUser();
  hideLogin();
  showToast(`Welcome, ${name}! Account created successfully! 🎉`, 'success');
}

function doLogout() {
  AppState.currentUser = null;
  AppState.cart = [];
  updateCartBadge();
  updateNavForUser();
  navigateTo('home');
  showToast('Logged out successfully.', 'info');
  closeDropdown();
}

function updateNavForUser() {
  const loginBtn = document.getElementById('loginBtn');
  const userMenu = document.getElementById('userMenu');

  if (AppState.currentUser) {
    loginBtn.style.display = 'none';
    userMenu.style.display = 'flex';
    document.getElementById('userAvatar').textContent = AppState.currentUser.avatar;
  } else {
    loginBtn.style.display = 'block';
    userMenu.style.display = 'none';
  }
}

function toggleDropdown() {
  document.getElementById('userDropdown').classList.toggle('show');
}

function closeDropdown() {
  document.getElementById('userDropdown').classList.remove('show');
}

// ===== NAVIGATION =====
function navigateTo(page) {
  AppState.currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));

  const pageEl = document.getElementById(`page-${page}`);
  if (pageEl) pageEl.classList.add('active');

  const navEl = document.querySelector(`[data-nav="${page}"]`);
  if (navEl) navEl.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (page === 'home') renderHomePage();
  else if (page === 'orders') renderOrdersPage();
  else if (page === 'admin') renderAdminDashboard();
  else if (page === 'checkout') renderCheckoutPage();

  closeCart();
  closeDropdown();
}

// ===== HOME PAGE =====
function renderHomePage() {
  renderCategoryFilters();
  renderProducts();
}

function renderCategoryFilters() {
  const el = document.getElementById('categoryFilters');
  if (!el) return;
  el.innerHTML = CATEGORIES.map(cat => `
    <button class="cat-btn ${AppState.filterCategory === cat.id ? 'active' : ''}"
            onclick="filterByCategory('${cat.id}')">
      ${cat.emoji} ${cat.label}
    </button>
  `).join('');
}

function filterByCategory(cat) {
  AppState.filterCategory = cat;
  renderCategoryFilters();
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const filtered = AppState.filterCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === AppState.filterCategory);

  if (filtered.length === 0) {
    grid.innerHTML = '<div style="text-align:center;padding:60px;color:#aaa;grid-column:1/-1"><span style="font-size:48px">😕</span><p style="margin-top:12px">No products found in this category.</p></div>';
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const badgeHTML = p.badge ? `<div class="product-badge ${p.badge}">${p.badge.toUpperCase()}</div>` : '';
    const stars = renderStars(p.rating);
    const discText = p.originalPrice > p.price ? getDiscount(p.originalPrice, p.price) : '';

    return `
      <div class="product-card" onclick="openProductModal(${p.id})">
        ${badgeHTML}
        <div class="product-img" style="overflow:hidden">${p.emoji}</div>
        <div class="product-info">
          <div class="product-name">${p.name}</div>
          <div class="product-rating">
            <span class="stars">${stars}</span>
            <span style="font-size:13px;font-weight:600">${p.rating}</span>
            <span class="rating-count">(${p.reviews.toLocaleString()})</span>
          </div>
          <div class="product-price">
            <span class="price-current">${formatPrice(p.price)}</span>
            ${p.originalPrice > p.price ? `<span class="price-original">${formatPrice(p.originalPrice)}</span><span class="price-off">${discText}</span>` : ''}
          </div>
          <button class="btn-add-cart" data-product-id="${p.id}" onclick="event.stopPropagation(); addToCart(${p.id})">
            🛒 Add to Cart
          </button>
        </div>
      </div>`;
  }).join('');
}

// ===== PRODUCT MODAL =====
function openProductModal(id) {
  const p = PRODUCTS.find(pr => pr.id === id);
  if (!p) return;
  const modal = document.getElementById('productModal');
  document.getElementById('productModalContent').innerHTML = `
    <div style="text-align:center;font-size:100px;margin-bottom:20px;background:var(--gray-100);padding:30px;border-radius:12px">${p.emoji}</div>
    <h2 style="font-family:'Playfair Display',serif;font-size:22px;color:var(--secondary);margin-bottom:8px">${p.name}</h2>
    <p style="color:var(--gray-500);font-size:14px;margin-bottom:12px">${p.description}</p>
    <div class="product-rating" style="margin-bottom:14px">
      <span class="stars">${renderStars(p.rating)}</span>
      <span style="font-size:14px;font-weight:700">${p.rating}</span>
      <span class="rating-count">(${p.reviews.toLocaleString()} reviews)</span>
    </div>
    <div class="product-price" style="margin-bottom:20px">
      <span class="price-current" style="font-size:28px">${formatPrice(p.price)}</span>
      ${p.originalPrice > p.price ? `<span class="price-original" style="font-size:16px">${formatPrice(p.originalPrice)}</span><span class="price-off">${getDiscount(p.originalPrice,p.price)}</span>` : ''}
    </div>
    <button class="btn-primary" onclick="addToCart(${p.id}); closeProductModal()">🛒 Add to Cart</button>
  `;
  modal.classList.add('show');
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('show');
}

// ===== CHECKOUT =====
function proceedToCheckout() {
  if (!AppState.currentUser) {
    closeCart();
    showToast('Please login to checkout!', 'info');
    setTimeout(() => showLogin(), 500);
    return;
  }
  if (AppState.cart.length === 0) {
    showToast('Your cart is empty!', 'error');
    return;
  }
  AppState.checkoutStep = 1;
  closeCart();
  navigateTo('checkout');
}

function renderCheckoutPage() {
  updateStepIndicator();
  renderCheckoutStep();
}

function updateStepIndicator() {
  const steps = document.querySelectorAll('#checkoutSteps .step');
  steps.forEach((step, i) => {
    step.classList.remove('active', 'done');
    if (i + 1 < AppState.checkoutStep) step.classList.add('done');
    else if (i + 1 === AppState.checkoutStep) step.classList.add('active');
  });
}

function renderCheckoutStep() {
  const container = document.getElementById('checkoutMain');
  if (!container) return;

  if (AppState.checkoutStep === 1) {
    container.innerHTML = `
      <div class="checkout-card">
        <h3>📍 Select Delivery Address</h3>
        ${ADDRESSES.map((a, i) => `
          <div class="address-card ${AppState.selectedAddress === i ? 'selected' : ''}" onclick="selectAddress(${i})">
            <h4>${a.name}</h4>
            <p>${a.line1}<br>${a.line2}<br>📞 ${a.phone}</p>
          </div>`).join('')}
        <div class="address-card" onclick="showAddAddressForm()" style="text-align:center;color:var(--primary);font-weight:600;padding:20px">
          ➕ Add New Address
        </div>
        <button class="btn-continue" onclick="goToStep(2)">Continue to Payment →</button>
      </div>`;
  } else if (AppState.checkoutStep === 2) {
    container.innerHTML = `
      <div class="checkout-card">
        <h3>💳 Select Payment Method</h3>
        ${PAYMENT_METHODS.map(pm => `
          <div class="payment-option ${AppState.selectedPayment === pm.id ? 'selected' : ''}" onclick="selectPayment('${pm.id}')">
            <div class="payment-icon">${pm.icon}</div>
            <div>
              <div class="payment-label">${pm.label}</div>
              <div class="payment-sub">${pm.sub}</div>
            </div>
          </div>`).join('')}
        <div id="paymentDetailsForm" style="margin-top:16px"></div>
        <button class="btn-continue" onclick="goToStep(3)">Review Order →</button>
      </div>`;
  } else if (AppState.checkoutStep === 3) {
    renderReviewStep(container);
  }

  renderCheckoutSummary();
}

function renderReviewStep(container) {
  const addr = ADDRESSES[AppState.selectedAddress];
  const pm = PAYMENT_METHODS.find(p => p.id === AppState.selectedPayment);
  const subtotal = getCartTotal();
  const discount = AppState.couponApplied ? Math.round(subtotal * AppState.couponDiscount / 100) : 0;
  const total = subtotal + (subtotal > 499 ? 0 : 49) - discount;

  container.innerHTML = `
    <div class="review-section">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <h3 style="font-family:'Playfair Display',serif;font-size:20px;color:var(--secondary)">📋 Review Your Order</h3>
      </div>
      <div class="review-row">
        <label>📍 Delivery Address</label>
        <div style="text-align:right">
          <div style="font-weight:600;font-size:14px">${addr.name}</div>
          <div style="font-size:13px;color:#777">${addr.line1}, ${addr.line2}</div>
          <button class="btn-change" onclick="goToStep(1)">Change</button>
        </div>
      </div>
      <div class="review-row">
        <label>💳 Payment Method</label>
        <div style="text-align:right">
          <div style="font-weight:600;font-size:14px">${pm ? pm.icon + ' ' + pm.label : 'Not selected'}</div>
          <button class="btn-change" onclick="goToStep(2)">Change</button>
        </div>
      </div>
      <div class="review-row">
        <label>🛒 Items (${AppState.cart.length})</label>
        <div style="text-align:right;font-weight:600">${formatPrice(subtotal)}</div>
      </div>
      ${discount > 0 ? `<div class="review-row"><label>🏷️ Coupon (${AppState.couponCode})</label><div style="color:var(--success);font-weight:600">−${formatPrice(discount)}</div></div>` : ''}
      <div class="review-row" style="border-top:2px solid #eee;margin-top:8px;padding-top:12px">
        <label style="font-size:16px;font-weight:700;color:var(--secondary)">💰 Total Amount</label>
        <div style="font-size:20px;font-weight:700;color:var(--primary)">${formatPrice(total)}</div>
      </div>
    </div>
    <div class="checkout-card">
      <h3>🛍️ Items in Order</h3>
      ${AppState.cart.map(i => `
        <div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--gray-100)">
          <span style="font-size:32px">${i.emoji}</span>
          <div style="flex:1">
            <div style="font-weight:600;font-size:14px">${i.name}</div>
            <div style="font-size:13px;color:#aaa">Qty: ${i.qty}</div>
          </div>
          <div style="font-weight:700;color:var(--secondary)">${formatPrice(i.price * i.qty)}</div>
        </div>`).join('')}
    </div>
    <button class="btn-continue" style="background:linear-gradient(135deg,#27AE60,#2ecc71);font-size:16px;padding:18px"
            onclick="placeOrder()">
      🎉 Place Order — ${formatPrice(total)}
    </button>`;
}

function renderCheckoutSummary() {
  const el = document.getElementById('checkoutSidebar');
  if (!el) return;
  const subtotal = getCartTotal();
  const discount = AppState.couponApplied ? Math.round(subtotal * AppState.couponDiscount / 100) : 0;
  const shipping = subtotal > 499 ? 0 : 49;
  const total = subtotal + shipping - discount;

  el.innerHTML = `
    <div class="checkout-card">
      <h3>🧾 Order Summary</h3>
      ${AppState.cart.map(i => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;font-size:13px;border-bottom:1px solid #f0f0f0">
          <span>${i.emoji} ${i.name.substring(0,22)}... × ${i.qty}</span>
          <span style="font-weight:600">${formatPrice(i.price * i.qty)}</span>
        </div>`).join('')}
      <div style="margin-top:16px">
        <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:#27AE60">FREE</span>' : formatPrice(shipping)}</span></div>
        ${discount > 0 ? `<div class="summary-row" style="color:var(--success)"><span>Discount</span><span>−${formatPrice(discount)}</span></div>` : ''}
        <div class="summary-row total"><span>Total</span><span style="color:var(--primary)">${formatPrice(total)}</span></div>
      </div>
    </div>`;
}

function selectAddress(i) {
  AppState.selectedAddress = i;
  renderCheckoutStep();
}

function selectPayment(id) {
  AppState.selectedPayment = id;
  renderCheckoutStep();
  const form = document.getElementById('paymentDetailsForm');
  if (!form) return;

  if (id === 'card') {
    form.innerHTML = `
      <div class="form-group"><label class="form-label">Card Number</label>
        <input class="form-control" placeholder="1234 5678 9012 3456" maxlength="19"
          oninput="this.value=this.value.replace(/[^0-9]/g,'').replace(/(.{4})/g,'$1 ').trim()">
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div class="form-group"><label class="form-label">Expiry</label>
          <input class="form-control" placeholder="MM/YY" maxlength="5"></div>
        <div class="form-group"><label class="form-label">CVV</label>
          <input class="form-control" placeholder="123" maxlength="3" type="password"></div>
      </div>
      <div class="form-group"><label class="form-label">Cardholder Name</label>
        <input class="form-control" placeholder="Name on card"></div>`;
  } else if (id === 'upi') {
    form.innerHTML = `
      <div class="form-group"><label class="form-label">UPI ID</label>
        <input class="form-control" placeholder="yourname@upi">
      </div>`;
  } else if (id === 'netbanking') {
    form.innerHTML = `
      <div class="form-group"><label class="form-label">Select Bank</label>
        <select class="form-control">
          <option>State Bank of India</option><option>HDFC Bank</option>
          <option>ICICI Bank</option><option>Axis Bank</option>
          <option>Kotak Mahindra Bank</option>
        </select>
      </div>`;
  } else {
    form.innerHTML = '';
  }
}

function goToStep(step) {
  if (step === 2 && AppState.selectedAddress === null) {
    showToast('Please select an address!', 'error'); return;
  }
  if (step === 3 && !AppState.selectedPayment) {
    showToast('Please select a payment method!', 'error'); return;
  }
  AppState.checkoutStep = step;
  updateStepIndicator();
  renderCheckoutStep();
}

function showAddAddressForm() {
  const modal = document.getElementById('addAddressModal');
  modal.classList.add('show');
}

function saveNewAddress() {
  const name = document.getElementById('newAddrName').value.trim();
  const line1 = document.getElementById('newAddrLine1').value.trim();
  const line2 = document.getElementById('newAddrLine2').value.trim();
  const phone = document.getElementById('newAddrPhone').value.trim();
  if (!name || !line1 || !line2) { showToast('Please fill all address fields!', 'error'); return; }
  ADDRESSES.push({ id: ADDRESSES.length, name, line1, line2, phone });
  document.getElementById('addAddressModal').classList.remove('show');
  showToast('Address added successfully!', 'success');
  renderCheckoutStep();
}

// ===== PLACE ORDER =====
function placeOrder() {
  if (!AppState.selectedPayment) {
    showToast('Please select a payment method!', 'error'); return;
  }

  const subtotal = getCartTotal();
  const discount = AppState.couponApplied ? Math.round(subtotal * AppState.couponDiscount / 100) : 0;
  const total = subtotal + (subtotal > 499 ? 0 : 49) - discount;
  const orderId = generateOrderId();
  const addr = ADDRESSES[AppState.selectedAddress];

  const newOrder = {
    id: orderId,
    items: [...AppState.cart],
    total,
    address: addr,
    payment: AppState.selectedPayment,
    status: 'processing',
    date: new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }),
    timestamp: Date.now(),
  };

  AppState.orders.unshift(newOrder);
  AppState.lastOrderId = orderId;
  AppState.lastOrderTotal = total;
  AppState.cart = [];
  AppState.couponApplied = false;
  AppState.couponDiscount = 0;
  AppState.selectedPayment = null;
  AppState.checkoutStep = 1;
  updateCartBadge();

  navigateTo('success');
  renderSuccessPage(orderId, total);
}

// ===== SUCCESS PAGE =====
function renderSuccessPage(orderId, total) {
  const el = document.getElementById('successContent');
  if (!el) return;
  el.innerHTML = `
    <div class="success-icon">✅</div>
    <h1 class="success-title">Order Placed!</h1>
    <p class="success-sub">Your order has been confirmed and will be delivered in 3-5 business days.</p>
    <div class="order-id-badge">
      Order ID<strong>#${orderId}</strong>
    </div>
    <div style="background:#f8f9fa;border-radius:12px;padding:16px;margin-bottom:24px;font-size:14px;color:#555">
      💰 Amount Paid: <strong style="color:var(--primary);font-size:16px">${formatPrice(total)}</strong>
    </div>
    <div class="success-actions">
      <div class="action-card" onclick="downloadInvoice('${orderId}')">
        <div class="icon">📄</div><span>Download Invoice</span>
      </div>
      <div class="action-card" onclick="navigateTo('orders')">
        <div class="icon">📦</div><span>Track Order</span>
      </div>
      <div class="action-card" onclick="navigateTo('home')">
        <div class="icon">🛍️</div><span>Continue Shopping</span>
      </div>
    </div>`;
}

// ===== ORDERS PAGE =====
function renderOrdersPage() {
  const el = document.getElementById('ordersContent');
  if (!el) return;

  if (!AppState.currentUser) {
    el.innerHTML = `<div style="text-align:center;padding:80px;color:#aaa">
      <div style="font-size:64px;margin-bottom:16px">🔒</div>
      <h3 style="margin-bottom:8px">Please Login</h3>
      <p>Login to view your orders</p>
      <button class="btn-primary" style="width:auto;padding:12px 28px;margin-top:20px" onclick="showLogin()">Login Now</button>
    </div>`;
    return;
  }

  const userOrders = AppState.orders.filter(o => true); // all orders for demo

  if (userOrders.length === 0) {
    el.innerHTML = `<div style="text-align:center;padding:80px;color:#aaa">
      <div style="font-size:64px;margin-bottom:16px">📭</div>
      <h3 style="margin-bottom:8px">No Orders Yet</h3>
      <p>Start shopping to see your orders here!</p>
      <button class="btn-primary" style="width:auto;padding:12px 28px;margin-top:20px" onclick="navigateTo('home')">Shop Now</button>
    </div>`;
    return;
  }

  const statusMap = { processing: 'status-processing', shipped: 'status-shipped', delivered: 'status-delivered', cancelled: 'status-cancelled' };
  const trackingSteps = [
    { icon: '✅', label: 'Confirmed' },
    { icon: '📦', label: 'Packed' },
    { icon: '🚚', label: 'Shipped' },
    { icon: '🏠', label: 'Delivered' },
  ];

  el.innerHTML = userOrders.map(order => {
    const stepsDone = order.status === 'processing' ? 1 : order.status === 'shipped' ? 2 : order.status === 'delivered' ? 4 : 0;

    return `
    <div class="order-card">
      <div class="order-card-header">
        <div>
          <div class="order-num">Order <strong>#${order.id}</strong></div>
          <div class="order-date">Placed on ${order.date}</div>
        </div>
        <div>
          <span class="order-status ${statusMap[order.status] || 'status-processing'}">${order.status.toUpperCase()}</span>
        </div>
      </div>

      <div class="tracking-bar">
        ${trackingSteps.map((s, i) => `
          <div class="track-step ${i < stepsDone ? 'done' : i === stepsDone-1 ? 'active' : ''}">
            <div class="track-icon">${i < stepsDone ? '✓' : s.icon}</div>
            <div class="track-label">${s.label}</div>
          </div>
          ${i < trackingSteps.length - 1 ? '<div class="step-divider" style="flex:1;height:3px;background:var(--gray-200);margin:0 -4px;margin-top:-20px"></div>' : ''}`).join('')}
      </div>

      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:12px">
        ${order.items.map(i => `<span style="font-size:24px" title="${i.name}">${i.emoji}</span>`).join('')}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;padding-top:16px;border-top:1px solid var(--gray-100)">
        <div>
          <strong style="font-size:16px;color:var(--secondary)">${formatPrice(order.total)}</strong>
          <span style="font-size:13px;color:#aaa;margin-left:8px">${order.items.length} item(s)</span>
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn-edit" onclick="downloadInvoice('${order.id}')">📄 Invoice</button>
          <button class="btn-edit" style="background:rgba(39,174,96,0.1);color:var(--success)">🔍 Track</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ===== INVOICE =====
function downloadInvoice(orderId) {
  const order = AppState.orders.find(o => o.id === orderId);
  if (!order) { showToast('Order not found!', 'error'); return; }

  const modal = document.getElementById('invoiceModal');
  document.getElementById('invoiceContent').innerHTML = `
    <div class="invoice-header">
      <div>
        <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--primary)">ShopKart<span style="color:var(--accent)">.</span></div>
        <div style="font-size:12px;color:#aaa">Your Premium Shopping Destination</div>
      </div>
      <div style="text-align:right">
        <div style="font-size:18px;font-weight:700;color:var(--secondary)">INVOICE</div>
        <div style="font-size:13px;color:#aaa">#${order.id}</div>
        <div style="font-size:12px;color:#aaa">${order.date}</div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px;font-size:13px">
      <div><strong style="display:block;margin-bottom:6px;color:var(--secondary)">Bill To:</strong>
        ${AppState.currentUser?.name || 'Customer'}<br>
        ${order.address.line1}<br>${order.address.line2}
      </div>
      <div style="text-align:right"><strong style="display:block;margin-bottom:6px;color:var(--secondary)">Payment:</strong>
        ${PAYMENT_METHODS.find(p=>p.id===order.payment)?.label || order.payment}<br>Status: <span style="color:var(--success);font-weight:700">PAID</span>
      </div>
    </div>
    <table class="invoice-table">
      <thead><tr><th>Item</th><th>Qty</th><th>Unit Price</th><th>Total</th></tr></thead>
      <tbody>
        ${order.items.map(i => `
          <tr>
            <td>${i.emoji} ${i.name}</td>
            <td>${i.qty}</td>
            <td>${formatPrice(i.price)}</td>
            <td>${formatPrice(i.price * i.qty)}</td>
          </tr>`).join('')}
      </tbody>
    </table>
    <div class="invoice-total">Grand Total: ${formatPrice(order.total)}</div>
    <div style="margin-top:20px;padding:14px;background:var(--gray-100);border-radius:8px;font-size:12px;color:#aaa;text-align:center">
      Thank you for shopping with ShopKart! | support@shopkart.com | 1800-SKT-HELP
    </div>`;
  modal.classList.add('show');
}

// ===== ADMIN PANEL =====
function renderAdminDashboard() {
  const el = document.getElementById('adminContent');
  if (!el) return;

  const totalRevenue = AppState.orders.reduce((s, o) => s + o.total, 0);

  if (AppState.adminView === 'dashboard') {
    el.innerHTML = `
      <div class="admin-header">
        <div class="admin-title">Dashboard Overview</div>
        <div style="font-size:14px;color:#aaa">${new Date().toLocaleDateString('en-IN', {weekday:'long',year:'numeric',month:'long',day:'numeric'})}</div>
      </div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-icon">📦</div><div class="stat-value">${PRODUCTS.length}</div><div class="stat-label">Total Products</div></div>
        <div class="stat-card"><div class="stat-icon">🛍️</div><div class="stat-value">${AppState.orders.length}</div><div class="stat-label">Total Orders</div></div>
        <div class="stat-card"><div class="stat-icon">👥</div><div class="stat-value">${DEMO_USERS.length}</div><div class="stat-label">Registered Users</div></div>
        <div class="stat-card"><div class="stat-icon">💰</div><div class="stat-value">${formatPrice(totalRevenue)}</div><div class="stat-label">Total Revenue</div></div>
      </div>
      <div class="checkout-card">
        <h3>📋 Recent Orders</h3>
        ${AppState.orders.length === 0 ? '<p style="color:#aaa;text-align:center;padding:30px">No orders yet.</p>' :
          AppState.orders.slice(0,5).map(o => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #f0f0f0">
              <div><strong>#${o.id}</strong> <span style="font-size:12px;color:#aaa;margin-left:8px">${o.date}</span></div>
              <div>${formatPrice(o.total)}</div>
              <span class="order-status status-${o.status}">${o.status.toUpperCase()}</span>
            </div>`).join('')}
      </div>`;
  } else if (AppState.adminView === 'products') {
    renderAdminProducts(el);
  }
}

function renderAdminProducts(el) {
  el.innerHTML = `
    <div class="admin-header">
      <div class="admin-title">Product Management</div>
      <button class="btn-primary" style="width:auto;padding:10px 22px" onclick="showAddProductModal()">➕ Add Product</button>
    </div>
    <div class="data-table">
      <table>
        <thead><tr>
          <th>Product</th><th>Category</th><th>Price</th><th>Rating</th><th>Badge</th><th>Actions</th>
        </tr></thead>
        <tbody>
          ${PRODUCTS.map(p => `
            <tr>
              <td>${p.emoji} ${p.name}</td>
              <td>${p.category}</td>
              <td>${formatPrice(p.price)}</td>
              <td>⭐ ${p.rating}</td>
              <td>${p.badge ? `<span class="order-status status-processing">${p.badge}</span>` : '—'}</td>
              <td>
                <button class="btn-edit" onclick="editProduct(${p.id})">✏️ Edit</button>
                <button class="btn-delete" onclick="deleteProduct(${p.id})">🗑️ Delete</button>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function switchAdminView(view) {
  AppState.adminView = view;
  document.querySelectorAll('.admin-nav a').forEach(a => a.classList.remove('active'));
  document.querySelector(`[data-admin="${view}"]`)?.classList.add('active');
  renderAdminDashboard();
}

function showAddProductModal() {
  document.getElementById('addProductModal').classList.add('show');
}

function saveProduct() {
  const name = document.getElementById('prodName').value.trim();
  const category = document.getElementById('prodCategory').value;
  const price = parseInt(document.getElementById('prodPrice').value);
  const originalPrice = parseInt(document.getElementById('prodOriginalPrice').value) || price;
  const rating = parseFloat(document.getElementById('prodRating').value) || 4.0;
  const emoji = document.getElementById('prodEmoji').value || '📦';
  const badge = document.getElementById('prodBadge').value || null;

  if (!name || !price) { showToast('Please fill required fields!', 'error'); return; }

  const editId = document.getElementById('addProductModal').dataset.editId;

  if (editId) {
    const idx = PRODUCTS.findIndex(p => p.id === parseInt(editId));
    if (idx !== -1) {
      PRODUCTS[idx] = { ...PRODUCTS[idx], name, category, price, originalPrice, rating, emoji, badge: badge || null };
      showToast('Product updated!', 'success');
    }
    delete document.getElementById('addProductModal').dataset.editId;
  } else {
    PRODUCTS.push({ id: Date.now(), name, category, price, originalPrice, rating, reviews: 0, emoji, badge: badge || null, description: name });
    showToast('Product added!', 'success');
  }

  document.getElementById('addProductModal').classList.remove('show');
  document.getElementById('addProductForm').reset();
  renderAdminProducts(document.getElementById('adminContent'));
}

function editProduct(id) {
  const p = PRODUCTS.find(pr => pr.id === id);
  if (!p) return;
  document.getElementById('prodName').value = p.name;
  document.getElementById('prodCategory').value = p.category;
  document.getElementById('prodPrice').value = p.price;
  document.getElementById('prodOriginalPrice').value = p.originalPrice;
  document.getElementById('prodRating').value = p.rating;
  document.getElementById('prodEmoji').value = p.emoji;
  document.getElementById('prodBadge').value = p.badge || '';
  document.getElementById('addProductModal').dataset.editId = id;
  showAddProductModal();
}

function deleteProduct(id) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  PRODUCTS = PRODUCTS.filter(p => p.id !== id);
  showToast('Product deleted!', 'success');
  renderAdminProducts(document.getElementById('adminContent'));
}

// ===== HERO SLIDER =====
let currentSlide = 0;
const slides = [
  { tag: 'Mega Sale', title: 'Shop the <span>Future</span>', sub: 'Discover amazing products at unbeatable prices. Up to 70% off on electronics!', cta: 'Shop Electronics', emoji: '🎧' },
  { tag: 'New Arrivals', title: 'Fashion <span>Forward</span>', sub: 'Elevate your style with our latest fashion collection. Trend-setting looks.', cta: 'Explore Fashion', emoji: '👗' },
  { tag: 'Best Deals', title: 'Quality <span>Guaranteed</span>', sub: 'Premium products from trusted brands. Satisfaction guaranteed or money back!', cta: 'View Offers', emoji: '⭐' },
];

function renderSlider() {
  const container = document.getElementById('heroSlider');
  if (!container) return;

  container.innerHTML = `
    ${slides.map((s, i) => `
      <div class="slide slide-${i+1} ${i === 0 ? 'active' : ''}">
        <div class="slide-content">
          <div class="slide-tag">${s.tag}</div>
          <h1 class="slide-title">${s.title}</h1>
          <p class="slide-sub">${s.sub}</p>
          <button class="slide-cta" onclick="filterByCategory('${i===0?'electronics':i===1?'fashion':'all'}'); navigateTo('home')">${s.cta} →</button>
        </div>
        <div class="slide-emoji">${s.emoji}</div>
      </div>`).join('')}
    <div class="slider-arrows">
      <button class="arrow-btn" onclick="changeSlide(-1)">‹</button>
      <button class="arrow-btn" onclick="changeSlide(1)">›</button>
    </div>
    <div class="slider-dots">
      ${slides.map((_, i) => `<div class="dot ${i===0?'active':''}" onclick="goToSlide(${i})"></div>`).join('')}
    </div>`;

  setInterval(() => changeSlide(1), 4500);
}

function changeSlide(dir) {
  const allSlides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  allSlides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  allSlides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function goToSlide(i) {
  const allSlides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  allSlides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = i;
  allSlides[i].classList.add('active');
  dots[i].classList.add('active');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderSlider();
  renderHomePage();
  updateNavForUser();

  // Close dropdown on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.user-menu')) closeDropdown();
    if (!e.target.closest('.cart-drawer') && !e.target.closest('.cart-btn')) {
      // don't auto close
    }
  });
});
