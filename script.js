/* =============================================
   DESIKART – SCRIPT.JS
   Full e-commerce logic with localStorage
   ============================================= */

   'use strict';

   // ============================================================
   // DATA – 50 SHOPS + PRODUCTS
   // ============================================================
   
   const SHOP_EMOJIS = ['🥦','🥛','🍞','🍎','💊','🧴','🍗','🥚','🧃','🫙','🧅','🌾','🫚','🫛','🥩','🍫','🧁','🍜','🥤','🌿','🫖','🧆','🍱','🧀','🫓','🥜','🍬','🧊','🫒','🥗'];
   
   const CATEGORIES = ['grocery','dairy','bakery','snacks','pharma','grocery','dairy','bakery','snacks','pharma'];
   
   const PRODUCT_TEMPLATES = {
     grocery: [
       { name:'Basmati Rice (5 kg)', emoji:'🌾', price:340, desc:'Premium aged basmati, long grain', unit:'5 kg' },
       { name:'Toor Dal (1 kg)', emoji:'🫛', price:140, desc:'Clean, split pigeon peas', unit:'1 kg' },
       { name:'Refined Sunflower Oil (1 L)', emoji:'🫚', price:148, desc:'100% pure refined oil', unit:'1 litre' },
       { name:'Onions (2 kg)', emoji:'🧅', price:58, desc:'Farm-fresh red onions', unit:'2 kg' },
       { name:'Tomatoes (1 kg)', emoji:'🍅', price:35, desc:'Juicy ripe tomatoes', unit:'1 kg' },
       { name:'Aata Whole Wheat (10 kg)', emoji:'🌾', price:380, desc:'Stone-ground atta', unit:'10 kg' },
       { name:'Green Chilli (250 g)', emoji:'🌶️', price:25, desc:'Fresh hot green chillies', unit:'250 g' },
     ],
     dairy: [
       { name:'Amul Full Cream Milk (1 L)', emoji:'🥛', price:72, desc:'Fresh full cream pasteurised milk', unit:'1 litre' },
       { name:'Curd (400 g)', emoji:'🥛', price:42, desc:'Thick set curd, probiotic rich', unit:'400 g' },
       { name:'Amul Butter (100 g)', emoji:'🧈', price:60, desc:'Salted table butter', unit:'100 g' },
       { name:'Paneer (200 g)', emoji:'🧀', price:90, desc:'Soft fresh paneer', unit:'200 g' },
       { name:'Cheese Slices (10 pcs)', emoji:'🧀', price:115, desc:'Processed cheese slices', unit:'10 pcs' },
       { name:'Lassi (500 ml)', emoji:'🥛', price:45, desc:'Sweet rose lassi', unit:'500 ml' },
     ],
     bakery: [
       { name:'Whole Wheat Bread (400 g)', emoji:'🍞', price:42, desc:'Soft multigrain loaf', unit:'400 g' },
       { name:'Croissant (2 pcs)', emoji:'🥐', price:55, desc:'Buttery flaky croissants', unit:'2 pcs' },
       { name:'Muffin Assorted (4 pcs)', emoji:'🧁', price:120, desc:'Chocolate & vanilla muffins', unit:'4 pcs' },
       { name:'Khari Biscuit (200 g)', emoji:'🫓', price:38, desc:'Crispy puff pastry biscuits', unit:'200 g' },
       { name:'Pav (8 pcs)', emoji:'🍞', price:35, desc:'Soft ladi pav buns', unit:'8 pcs' },
       { name:'Birthday Cake Slice', emoji:'🎂', price:95, desc:'Rich chocolate truffle', unit:'1 slice' },
     ],
     snacks: [
       { name:"Lays Classic Salted (52 g)", emoji:'🥔', price:20, desc:'Crunchy potato chips', unit:'52 g' },
       { name:'Kurkure Masala Munch', emoji:'🌽', price:20, desc:'Spicy corn puffs', unit:'90 g' },
       { name:'Bingo Mad Angles', emoji:'🍟', price:20, desc:'Tangfastic triangles', unit:'90 g' },
       { name:'Haldiram Bhujia (200 g)', emoji:'🫙', price:85, desc:'Classic Bikaner bhujia sev', unit:'200 g' },
       { name:'Dark Fantasy Choco Fills', emoji:'🍫', price:30, desc:'Chocolate-filled cookies', unit:'75 g' },
       { name:'Frooti Mango Drink (200 ml)', emoji:'🧃', price:18, desc:'Real mango drink', unit:'200 ml' },
       { name:'Parle-G (800 g)', emoji:'🍪', price:50, desc:'Original glucose biscuits', unit:'800 g' },
     ],
     pharma: [
       { name:'Dettol Handwash (250 ml)', emoji:'🧴', price:85, desc:'Original antibacterial', unit:'250 ml' },
       { name:'Band-Aid (10 strips)', emoji:'🩹', price:65, desc:'Waterproof flexible', unit:'10 pcs' },
       { name:'Paracetamol 500 mg (10 tabs)', emoji:'💊', price:18, desc:'Fever & pain relief', unit:'10 tabs' },
       { name:'Vicks VapoRub (50 g)', emoji:'🧴', price:98, desc:'Cold & cough relief rub', unit:'50 g' },
       { name:'Dolo 650 (15 tabs)', emoji:'💊', price:30, desc:'Trusted fever relief', unit:'15 tabs' },
       { name:'ORS Powder (21 g)', emoji:'🫙', price:15, desc:'Electrolyte rehydration', unit:'21 g' },
     ],
   };
   
   const OWNER_NAMES = [
     'Ramesh Kumar','Suresh Sharma','Priya Singh','Anil Mehta','Kavita Patel',
     'Vikram Rao','Sunita Gupta','Mahesh Tiwari','Rekha Joshi','Deepak Verma',
     'Anjali Nair','Sanjay Shah','Meera Iyer','Rajesh Bhatia','Pooja Reddy',
     'Amit Srivastava','Lata Desai','Sunil Pillai','Geeta Mishra','Dinesh Yadav',
     'Ritu Khanna','Pramod Agarwal','Vandana Tripathi','Hemant Chaudhary','Smita Dubey',
     'Ajay Bansal','Usha Negi','Rohit Choudhury','Lalita Prasad','Manish Gautam',
     'Shobha Pandey','Bharat Thakur','Kalpana Singh','Sanjeev Bose','Asha Dixit',
     'Girish Tandon','Madhuri Shukla','Harish Malhotra','Nirmala Kaur','Pankaj Saxena',
     'Sudha Kapoor','Vijay Rattan','Champa Lal','Manju Chauhan','Gopal Das',
     'Savita Bhatt','Raghav Pillai','Ananya Roy','Sushil Meena','Bharti Rawat',
   ];
   
   const SHOP_NAMES = [
     'Sharma General Store','Patel Kirana Corner','Annapurna Dairy','Ram Roti Bakery','MedPlus Quick Pharmacy',
     'Fresh Basket Grocery','Sheetal Dairy Farm','Sunrise Bread House','Masala Magic Snacks','Apollo Health Hub',
     'Dilli 6 Kirana Mart','Amul Preferred Outlet','Shree Ganesh Bakery','Bharat Dry Fruits','City Care Medicals',
     'Janta Super Market','Gokul Dairy & More','Om Namkeen Bhandar','Healthy Bites Pharmacy','Lal Sahab Provisions',
     'Rajdhani Ration Shop','Saras Dairy Point','Punjabi Sweets & Bakery','Tasty Treats Corner','Jan Aushadhi Kendra',
     'Metro Grocery Hub','Mother Dairy Booth','Daily Bread Bakery','Chatpata Snacks World','Sanjivani Medical Hall',
     'Mehta Brothers Store','Nandini Dairy Parlour','Golden Crust Bakehouse','Crunch Factory','Wellness Pharmacy',
     'Hari Om Provisions','Santosh Dairy Corner','Raj Bakery & Sweets','Spicy Street Snacks','Life Care Medicals',
     'Gupta Grocery World','Mahananda Dairy Depot','Shivam Bakers','Namkeen Palace','Cure Well Pharmacy',
     'Neighbourhood Mart','Amrit Dairy Farm','Crown Bakery Shop','Munchy Hub Snacks','Sai Medical Store',
   ];
   
   // ============================================================
   // GENERATE SHOP DATA
   // ============================================================
   
   const shops = SHOP_NAMES.map((name, i) => {
     const cat = CATEGORIES[i % CATEGORIES.length];
     const catEmoji = ['🥦','🥛','🥐','🍟','💊'][['grocery','dairy','bakery','snacks','pharma'].indexOf(cat)];
     const templates = PRODUCT_TEMPLATES[cat];
     const products = templates.map((p, j) => ({ ...p, id: `p_${i}_${j}` }));
   
     return {
       id: `shop_${i}`,
       name,
       owner: OWNER_NAMES[i],
       rating: (3 + Math.random() * 2).toFixed(1),
       emoji: catEmoji || SHOP_EMOJIS[i % SHOP_EMOJIS.length],
       category: cat,
       products,
     };
   });
   
   // ============================================================
   // STATE
   // ============================================================
   
   let cart = JSON.parse(localStorage.getItem('dk_cart') || '[]');
   let currentUser = JSON.parse(localStorage.getItem('dk_user') || 'null');
   let currentPage = 'homePage';
   let selectedPayment = 'cod';
   let filteredShops = [...shops];
   
   // ============================================================
   // INIT
   // ============================================================
   
   document.addEventListener('DOMContentLoaded', () => {
     renderShops(shops);
     renderCart();
     updateCartBadge();
     updateUserUI();
   });
   
   // ============================================================
   // PAGE NAVIGATION
   // ============================================================
   
   function showPage(page) {
     const pages = {
       home: 'homePage',
       login: 'loginPage',
       signup: 'signupPage',
       profile: 'profilePage',
       shop: 'shopPage',
       payment: 'paymentPage',
       confirm: 'confirmPage',
     };
     const pageId = pages[page] || page;
   
     document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
     const target = document.getElementById(pageId);
     if (target) {
       target.classList.add('active');
       currentPage = pageId;
       window.scrollTo({ top: 0, behavior: 'smooth' });
     }
   
     // Clear errors
     ['loginError','signupError'].forEach(id => {
       const el = document.getElementById(id);
       if (el) el.textContent = '';
     });
   
     if (page === 'profile') loadProfile();
   }
   
   function goHome() {
     closeCart();
     showPage('home');
     filteredShops = [...shops];
     renderShops(shops);
     document.getElementById('searchInput').value = '';
   }
   
   // ============================================================
   // RENDER SHOPS
   // ============================================================
   
   function renderShops(list) {
     const grid = document.getElementById('shopsGrid');
     const countEl = document.getElementById('shopCount');
     countEl.textContent = `${list.length} shops`;
   
     if (!list.length) {
       grid.innerHTML = `<div class="no-results"><div>🔍</div><p>No shops found. Try a different search.</p></div>`;
       return;
     }
   
     grid.innerHTML = list.map((shop, i) => `
       <div class="shop-card" onclick="openShop('${shop.id}')" style="animation-delay:${i * 0.04}s">
         <span class="shop-emoji">${shop.emoji}</span>
         <div class="shop-name">${shop.name}</div>
         <div class="shop-owner">👤 ${shop.owner}</div>
         <div class="shop-meta">
           <span class="shop-rating">⭐ ${shop.rating}</span>
           <span class="shop-category">${capitalize(shop.category)}</span>
         </div>
       </div>
     `).join('');
   }
   
   // ============================================================
   // OPEN SHOP / RENDER PRODUCTS
   // ============================================================
   
   function openShop(shopId) {
     const shop = shops.find(s => s.id === shopId);
     if (!shop) return;
   
     document.getElementById('shopHeader').innerHTML = `
       <div class="shop-hero">
         <div style="font-size:40px">${shop.emoji}</div>
         <div class="shop-hero-name">${shop.name}</div>
         <div class="shop-hero-meta">
           <span>👤 ${shop.owner}</span>
           <span class="shop-hero-rating">⭐ ${shop.rating}</span>
           <span>📦 ${shop.products.length} products</span>
           <span>🕐 10–20 min</span>
         </div>
       </div>
     `;
   
     document.getElementById('productsGrid').innerHTML = shop.products.map((p, i) => `
       <div class="product-card" style="animation-delay:${i * 0.05}s">
         <div class="product-img">${p.emoji}</div>
         <div class="product-body">
           <div class="product-name">${p.name}</div>
           <div class="product-desc">${p.desc}</div>
           <div class="product-footer">
             <div>
               <div class="product-price">₹${p.price}</div>
               <div class="product-unit">${p.unit}</div>
             </div>
             <button class="btn-add" onclick="addToCart('${shopId}','${p.id}')">+ Add</button>
           </div>
         </div>
       </div>
     `).join('');
   
     showPage('shop');
   }
   
   // ============================================================
   // CART LOGIC
   // ============================================================
   
   function addToCart(shopId, productId) {
     const shop = shops.find(s => s.id === shopId);
     if (!shop) return;
     const product = shop.products.find(p => p.id === productId);
     if (!product) return;
   
     const existing = cart.find(item => item.productId === productId);
     if (existing) {
       existing.qty++;
     } else {
       cart.push({ shopId, shopName: shop.name, productId, name: product.name, emoji: product.emoji, price: product.price, qty: 1 });
     }
   
     saveCart();
     renderCart();
     updateCartBadge();
     bounceCartBtn();
     showToast(`${product.name} added to cart ✅`);
   }
   
   function changeQty(productId, delta) {
     const item = cart.find(i => i.productId === productId);
     if (!item) return;
     item.qty += delta;
     if (item.qty <= 0) removeFromCart(productId, true);
     else {
       saveCart();
       renderCart();
       updateCartBadge();
     }
   }
   
   function removeFromCart(productId, fromQty = false) {
     if (!fromQty) {
       const el = document.querySelector(`[data-pid="${productId}"]`);
       if (el) {
         el.classList.add('removing');
         setTimeout(() => {
           cart = cart.filter(i => i.productId !== productId);
           saveCart(); renderCart(); updateCartBadge();
         }, 300);
         return;
       }
     }
     cart = cart.filter(i => i.productId !== productId);
     saveCart(); renderCart(); updateCartBadge();
   }
   
   function renderCart() {
     const container = document.getElementById('cartItems');
     const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
     document.getElementById('cartTotal').textContent = `₹${total}`;
   
     if (!cart.length) {
       container.innerHTML = `<div class="cart-empty"><div>🛒</div><p>Your cart is empty</p></div>`;
       return;
     }
   
     container.innerHTML = cart.map(item => `
       <div class="cart-item" data-pid="${item.productId}">
         <span class="ci-emoji">${item.emoji}</span>
         <div class="ci-info">
           <div class="ci-name">${item.name}</div>
           <div class="ci-shop">${item.shopName}</div>
           <div class="ci-price">₹${item.price * item.qty}</div>
           <div class="ci-controls">
             <button class="ci-btn" onclick="changeQty('${item.productId}',-1)">−</button>
             <span class="ci-qty">${item.qty}</span>
             <button class="ci-btn" onclick="changeQty('${item.productId}',1)">+</button>
           </div>
         </div>
         <button class="ci-remove" onclick="removeFromCart('${item.productId}')">✕</button>
       </div>
     `).join('');
   }
   
   function updateCartBadge() {
     const total = cart.reduce((s, i) => s + i.qty, 0);
     const badge = document.getElementById('cartBadge');
     badge.textContent = total;
     badge.style.transform = total > 0 ? 'scale(1)' : 'scale(0)';
   }
   
   function saveCart() {
     localStorage.setItem('dk_cart', JSON.stringify(cart));
   }
   
   function clearCart() {
     cart = [];
     saveCart();
     renderCart();
     updateCartBadge();
   }
   
   // ============================================================
   // CART SIDEBAR TOGGLE
   // ============================================================
   
   function toggleCart() {
     const sidebar = document.getElementById('cartSidebar');
     const overlay = document.getElementById('overlay');
     sidebar.classList.toggle('open');
     overlay.classList.toggle('visible');
   }
   
   function closeCart() {
     document.getElementById('cartSidebar').classList.remove('open');
     document.getElementById('overlay').classList.remove('visible');
   }
   
   function goCheckout() {
     if (!cart.length) { showToast('Add items to cart first!'); return; }
     if (!currentUser) {
       closeCart();
       showToast('Please login to checkout');
       setTimeout(() => showPage('login'), 300);
       return;
     }
     closeCart();
     loadPaymentPage();
     showPage('payment');
   }
   
   // ============================================================
   // PAYMENT PAGE
   // ============================================================
   
   function loadPaymentPage() {
     const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
     const miniEl = document.getElementById('orderSummaryMini');
     miniEl.innerHTML = `
       <h4>🧾 Order Summary</h4>
       ${cart.map(i => `
         <div class="summary-row">
           <span>${i.emoji} ${i.name} × ${i.qty}</span>
           <span>₹${i.price * i.qty}</span>
         </div>
       `).join('')}
       <hr style="margin:10px 0; border-color:#ffd4a3">
       <div class="summary-row">
         <span><strong>Total</strong></span>
         <span class="summary-total">₹${total}</span>
       </div>
     `;
     selectedPayment = 'cod';
     selectPayment('cod');
   }
   
   function selectPayment(method) {
     selectedPayment = method;
     document.querySelectorAll('.pm-option').forEach(el => el.classList.remove('selected'));
     const radios = document.querySelectorAll('.pm-option input[type=radio]');
     radios.forEach(r => { if (r.value === method) { r.checked = true; r.closest('.pm-option').classList.add('selected'); } });
   
     const fields = document.getElementById('paymentFields');
     if (method === 'card') {
       fields.innerHTML = `
         <div class="form-group"><label>Card Number</label><input type="text" placeholder="1234 5678 9012 3456" maxlength="19" oninput="formatCard(this)"></div>
         <div class="form-group"><label>Name on Card</label><input type="text" placeholder="RAHUL SHARMA"></div>
         <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
           <div class="form-group"><label>Expiry</label><input type="text" placeholder="MM/YY" maxlength="5"></div>
           <div class="form-group"><label>CVV</label><input type="password" placeholder="•••" maxlength="3"></div>
         </div>
       `;
     } else if (method === 'upi') {
       fields.innerHTML = `
         <div class="form-group"><label>UPI ID</label><input type="text" placeholder="yourname@upi"></div>
       `;
     } else {
       fields.innerHTML = `
         <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:14px;font-size:13px;color:#166534;">
           💵 Pay ₹${cart.reduce((s,i)=>s+i.price*i.qty,0)} when your order arrives at your door.
         </div>
       `;
     }
   }
   
   function formatCard(input) {
     let v = input.value.replace(/\D/g,'').substring(0,16);
     input.value = v.replace(/(.{4})/g,'$1 ').trim();
   }
   
   function placeOrder() {
     const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
     const orderData = {
       id: 'DK' + Date.now(),
       items: [...cart],
       total,
       payment: selectedPayment,
       date: new Date().toLocaleString(),
     };
   
     localStorage.setItem('dk_last_order', JSON.stringify(orderData));
   
     // Update order count
     const orders = parseInt(localStorage.getItem('dk_order_count') || '0') + 1;
     localStorage.setItem('dk_order_count', orders);
   
     // Show confirm page
     loadConfirmPage(orderData);
     clearCart();
     showPage('confirm');
   }
   
   function loadConfirmPage(order) {
     document.getElementById('confirmDetails').innerHTML = `
       <div class="confirm-row"><span>🆔 Order ID</span><span>${order.id}</span></div>
       <div class="confirm-row"><span>📅 Date</span><span>${order.date}</span></div>
       <div class="confirm-row"><span>💳 Payment</span><span>${capitalize(order.payment)}</span></div>
       <hr style="margin:10px 0;border-color:#bbf7d0">
       ${order.items.map(i => `
         <div class="confirm-row">
           <span>${i.emoji} ${i.name} × ${i.qty}</span>
           <span>₹${i.price * i.qty}</span>
         </div>
       `).join('')}
       <hr style="margin:10px 0;border-color:#bbf7d0">
       <div class="confirm-row confirm-total">
         <span>Total Paid</span>
         <span>₹${order.total}</span>
       </div>
     `;
   }
   
   // ============================================================
   // AUTH
   // ============================================================
   
   function signup() {
     const name = document.getElementById('signupName').value.trim();
     const email = document.getElementById('signupEmail').value.trim();
     const password = document.getElementById('signupPassword').value;
     const errEl = document.getElementById('signupError');
   
     if (!name || !email || !password) { errEl.textContent = '⚠️ All fields are required.'; return; }
     if (!email.includes('@')) { errEl.textContent = '⚠️ Enter a valid email.'; return; }
     if (password.length < 6) { errEl.textContent = '⚠️ Password must be at least 6 characters.'; return; }
   
     const users = JSON.parse(localStorage.getItem('dk_users') || '[]');
     if (users.find(u => u.email === email)) { errEl.textContent = '⚠️ Email already registered.'; return; }
   
     const user = { name, email, password };
     users.push(user);
     localStorage.setItem('dk_users', JSON.stringify(users));
   
     currentUser = { name, email };
     localStorage.setItem('dk_user', JSON.stringify(currentUser));
     updateUserUI();
     showToast(`Welcome, ${name}! 🎉`);
     goHome();
   }
   
   function login() {
     const email = document.getElementById('loginEmail').value.trim();
     const password = document.getElementById('loginPassword').value;
     const errEl = document.getElementById('loginError');
   
     if (!email || !password) { errEl.textContent = '⚠️ Enter email and password.'; return; }
   
     const users = JSON.parse(localStorage.getItem('dk_users') || '[]');
     const user = users.find(u => u.email === email && u.password === password);
   
     if (!user) { errEl.textContent = '⚠️ Invalid credentials.'; return; }
   
     currentUser = { name: user.name, email: user.email };
     localStorage.setItem('dk_user', JSON.stringify(currentUser));
     updateUserUI();
     showToast(`Welcome back, ${user.name}! 👋`);
     goHome();
   }
   
   function logout() {
     currentUser = null;
     localStorage.removeItem('dk_user');
     updateUserUI();
     showToast('Logged out successfully');
     goHome();
   }
   
   function updateUserUI() {
     const area = document.getElementById('userArea');
     if (currentUser) {
       const initials = currentUser.name.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase();
       area.innerHTML = `<div class="user-greeting" onclick="showPage('profile')">👤 ${currentUser.name.split(' ')[0]}</div>`;
     } else {
       area.innerHTML = `
         <button class="btn-login" onclick="showPage('login')">Login</button>
         <button class="btn-signup" onclick="showPage('signup')">Sign Up</button>
       `;
     }
   }
   
   function loadProfile() {
     if (!currentUser) { goHome(); return; }
     const initials = currentUser.name.split(' ').map(n=>n[0]).join('').substring(0,2).toUpperCase();
     document.getElementById('profileAvatar').textContent = initials;
     document.getElementById('profileName').textContent = currentUser.name;
     document.getElementById('profileEmail').textContent = currentUser.email;
     document.getElementById('profileOrders').textContent = localStorage.getItem('dk_order_count') || '0';
   
     const lastOrder = JSON.parse(localStorage.getItem('dk_last_order') || 'null');
     const lastEl = document.getElementById('lastOrderSummary');
     if (lastOrder) {
       lastEl.innerHTML = `
         <strong>🧾 Last Order</strong><br>
         ID: ${lastOrder.id}<br>
         Total: ₹${lastOrder.total}<br>
         Date: ${lastOrder.date}
       `;
     } else {
       lastEl.innerHTML = '';
     }
   }
   
   // ============================================================
   // SEARCH
   // ============================================================
   
   function filterShops() {
     const q = document.getElementById('searchInput').value.toLowerCase().trim();
     if (currentPage !== 'homePage') { showPage('home'); }
     filteredShops = q ? shops.filter(s =>
       s.name.toLowerCase().includes(q) ||
       s.category.toLowerCase().includes(q) ||
       s.owner.toLowerCase().includes(q)
     ) : [...shops];
     renderShops(filteredShops);
   }
   
   function filterCategory(cat) {
     if (cat === 'all') { filteredShops = [...shops]; }
     else { filteredShops = shops.filter(s => s.category === cat); }
     renderShops(filteredShops);
     document.getElementById('searchInput').value = '';
   }
   
   // ============================================================
   // UI HELPERS
   // ============================================================
   
   function showToast(msg) {
     const toast = document.getElementById('toast');
     toast.textContent = msg;
     toast.classList.add('show');
     clearTimeout(toast._timer);
     toast._timer = setTimeout(() => toast.classList.remove('show'), 2200);
   }
   
   function bounceCartBtn() {
     const btn = document.querySelector('.cart-btn');
     btn.classList.remove('bounce');
     void btn.offsetWidth; // reflow
     btn.classList.add('bounce');
   }
   
   function capitalize(s) {
     return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
   }