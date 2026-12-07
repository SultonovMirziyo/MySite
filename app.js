const products = [
  {
    id: 1,
    name: "iPhone 17 Pro Max",
    category: "iphone",
    price: 18500000,
    image: "📱",
    desc: "256GB • Titanium"
  },
  {
    id: 2,
    name: "iPhone 17 Pro",
    category: "iphone",
    price: 16500000,
    image: "📱",
    desc: "256GB • Pro Camera"
  },
  {
    id: 3,
    name: "iPhone 16 Pro Max",
    category: "iphone",
    price: 15000000,
    image: "📱",
    desc: "256GB • Pro Max"
  },
  {
    id: 4,
    name: "iPhone 16",
    category: "iphone",
    price: 11000000,
    image: "📱",
    desc: "128GB • OLED"
  },
  {
    id: 5,
    name: "iPhone 15",
    category: "iphone",
    price: 8500000,
    image: "📱",
    desc: "128GB • Dynamic Island"
  },
  {
    id: 6,
    name: "Samsung Galaxy S25 Ultra",
    category: "android",
    price: 16000000,
    image: "📱",
    desc: "256GB • Galaxy AI"
  },
  {
    id: 7,
    name: "Samsung Galaxy S25",
    category: "android",
    price: 10500000,
    image: "📱",
    desc: "256GB • AMOLED"
  },
  {
    id: 8,
    name: "Samsung Galaxy A56",
    category: "android",
    price: 5500000,
    image: "📱",
    desc: "256GB • 5G"
  },
  {
    id: 9,
    name: "Xiaomi 15 Ultra",
    category: "android",
    price: 14000000,
    image: "📱",
    desc: "512GB • Leica Camera"
  },
  {
    id: 10,
    name: "Redmi Note 14 Pro",
    category: "android",
    price: 4200000,
    image: "📱",
    desc: "256GB • AMOLED"
  },
  {
    id: 11,
    name: "HP Victus 15",
    category: "laptop",
    price: 11500000,
    image: "💻",
    desc: "Gaming • Core i5"
  },
  {
    id: 12,
    name: "MacBook Air M4",
    category: "laptop",
    price: 14500000,
    image: "💻",
    desc: "Apple M4 • 13 inch"
  }
];

function getCart() {
  return JSON.parse(localStorage.getItem("dostlikCart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("dostlikCart", JSON.stringify(cart));
  updateCartCount();
}

function formatPrice(price) {
  return price.toLocaleString("uz-UZ") + " so'm";
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartCount = document.getElementById("cartCount");

  if (cartCount) {
    cartCount.textContent = count;
  }
}

function renderProducts(list = products) {
  const grid = document.getElementById("productGrid");

  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = "<p>Mahsulot topilmadi.</p>";
    return;
  }

  grid.innerHTML = list.map(product => `
    <div class="product-card">
      <div class="product-image">${product.image}</div>

      <h3>${product.name}</h3>

      <p class="product-desc">${product.desc}</p>

      <div class="product-price">
        ${formatPrice(product.price)}
      </div>

      <button class="add-btn" onclick="addToCart(${product.id})">
        🛒 Savatga qo'shish
      </button>
    </div>
  `).join("");
}

function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart(cart);
  alert(product.name + " savatga qo'shildi!");
}

function searchProducts() {
  const input = document.getElementById("searchInput");

  if (!input) return;

  const value = input.value.toLowerCase().trim();

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(value)
  );

  renderProducts(filtered);
}

function filterProducts() {
  const category = document.getElementById("category").value;

  if (category === "all") {
    renderProducts(products);
  } else {
    renderProducts(
      products.filter(product => product.category === category)
    );
  }
}

/* SAVAT SAHIFASI */

function renderCart() {
  const cartItems = document.getElementById("cartItems");

  if (!cartItems) return;

  const cart = getCart();

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p>Savatingiz hozircha bo'sh.</p>
      <a href="index1.html" class="hero-btn">
        Mahsulot tanlash
      </a>
    `;

    document.getElementById("cartTotal").textContent = "0 so'm";
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-row">
      <div>
        <h3>${item.image} ${item.name}</h3>
        <p>${formatPrice(item.price)}</p>
      </div>

      <div class="quantity-controls">
        <button onclick="changeQuantity(${item.id}, -1)">−</button>
        <strong>${item.quantity}</strong>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
      </div>

      <button class="remove-btn"
        onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join("");

  document.getElementById("cartTotal").textContent =
    formatPrice(getCartTotal());
}

function getCartTotal() {
  return getCart().reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
}

function changeQuantity(id, amount) {
  const cart = getCart();
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    const updated = cart.filter(product => product.id !== id);
    saveCart(updated);
  } else {
    saveCart(cart);
  }

  renderCart();
  updatePayment();
}

function removeFromCart(id) {
  const cart = getCart().filter(item => item.id !== id);

  saveCart(cart);
  renderCart();
  updatePayment();
}

/* TO'LOV HISOBLASH */

function updatePayment() {
  const paymentType = document.getElementById("paymentType");
  const paymentInfo = document.getElementById("paymentInfo");

  if (!paymentType || !paymentInfo) return;

  const total = getCartTotal();
  const months = paymentType.value;

  if (months === "cash") {
    paymentInfo.textContent =
      "Naqd pul orqali to'lov: " + formatPrice(total);
    return;
  }

  const monthCount = Number(months);

  // Namuna: muddatli to'lov uchun 12% qo'shimcha
  const fullPrice = Math.round(total * 1.12);
  const monthly = Math.ceil(fullPrice / monthCount);

  paymentInfo.textContent =
    monthCount + " oy: har oy taxminan " +
    formatPrice(monthly) +
    ". Umumiy: " + formatPrice(fullPrice);
}

/* BUYURTMA YUBORISH */

const orderForm = document.getElementById("orderForm");

if (orderForm) {
  orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const cart = getCart();

    if (cart.length === 0) {
      alert("Savat bo'sh! Avval mahsulot tanlang.");
      return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const paymentType = document.getElementById("paymentType").value;

    if (!name || !phone || !address) {
      alert("Iltimos, barcha ma'lumotlarni kiriting.");
      return;
    }

    const total = getCartTotal();

    let paymentName = "Naqd pul";
    let finalTotal = total;

    if (paymentType !== "cash") {
      const months = Number(paymentType);
      finalTotal = Math.round(total * 1.12);
      paymentName = months + " oy muddatli to'lov";
    }

    const order = {
      orderNumber: "DST-" + Date.now().toString().slice(-6),
      name: name,
      phone: phone,
      address: address,
      items: cart,
      total: finalTotal,
      payment: paymentName,
      date: new Date().toLocaleString()
    };

    localStorage.setItem("dostlikOrder", JSON.stringify(order));
    localStorage.removeItem("dostlikCart");

    window.location.href = "index3.html";
  });
}

/* BUYURTMA TASDIQLASH SAHIFASI */

function renderSuccess() {
  const order = JSON.parse(localStorage.getItem("dostlikOrder"));

  if (!order) return;

  const name = document.getElementById("successName");
  const number = document.getElementById("orderNumber");
  const total = document.getElementById("successTotal");
  const payment = document.getElementById("successPayment");

  if (name) name.textContent = order.name;
  if (number) number.textContent = order.orderNumber;
  if (total) total.textContent = formatPrice(order.total);
  if (payment) payment.textContent = order.payment;
}

/* SAHIFA OCHILGANDA */

document.addEventListener("DOMContentLoaded", function() {
  renderProducts();
  updateCartCount();
  renderCart();
  updatePayment();
  renderSuccess();
});
    
