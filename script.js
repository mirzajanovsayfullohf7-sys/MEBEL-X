
"use strict";

// ========================================
// MEBELAR — MAHSULOTLAR KATALOGI
// ========================================

const productsData = [
  // 12 TA DIVAN
  {
    id: 1, name: "Royal Gold Divan", category: "divan",
    price: 45000, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700"
  },
  {
    id: 2, name: "Luxury Corner Divan", category: "divan",
    price: 58000, image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=700"
  },
  {
    id: 3, name: "Modern Comfort Divan", category: "divan",
    price: 42000, image: "https://images.unsplash.com/photo-1550254478-0bbedf1b1d3?w=700"
  },
  {
    id: 4, name: "Classic Brown Divan", category: "divan",
    price: 39000, image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=700"
  },
  {
    id: 5, name: "Premium Soft Divan", category: "divan",
    price: 51000, image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=700"
  },
  {
    id: 6, name: "Elegant White Divan", category: "divan",
    price: 47000, image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=700"
  },
  {
    id: 7, name: "Family Comfort Divan", category: "divan",
    price: 55000, image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=700"
  },
  {
    id: 8, name: "Minimalist Divan", category: "divan",
    price: 36000, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700"
  },
  {
    id: 9, name: "Diamond Luxury Divan", category: "divan",
    price: 62000, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700"
  },
  {
    id: 10, name: "Soft Velvet Divan", category: "divan",
    price: 49000, image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700"
  },
  {
    id: 11, name: "Modern L-Shape Divan", category: "divan",
    price: 65000, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700"
  },
  {
    id: 12, name: "Golden Home Divan", category: "divan",
    price: 53000, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700"
  },

  // 12 TA SHKAF
  {
    id: 13, name: "Royal Gold Shkaf", category: "shkaf",
    price: 48000, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=700"
  },
  {
    id: 14, name: "Modern White Shkaf", category: "shkaf",
    price: 42000, image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=700"
  },
  {
    id: 15, name: "Classic Wood Shkaf", category: "shkaf",
    price: 39000, image: "https://images.unsplash.com/photo-1591129841117-3adfd313e34f?w=700"
  },
  {
    id: 16, name: "Luxury Mirror Shkaf", category: "shkaf",
    price: 57000, image: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=700"
  },
  {
    id: 17, name: "Premium Bedroom Shkaf", category: "shkaf",
    price: 61000, image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=700"
  },
  {
    id: 18, name: "Minimal Shkaf", category: "shkaf",
    price: 35000, image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=700"
  },
  {
    id: 19, name: "Big Family Shkaf", category: "shkaf",
    price: 68000, image: "https://images.unsplash.com/photo-1615874694520-474822394e73?w=700"
  },
  {
    id: 20, name: "Elegant Black Shkaf", category: "shkaf",
    price: 52000, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700"
  },
  {
    id: 21, name: "Classic Luxury Shkaf", category: "shkaf",
    price: 59000, image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700"
  },
  {
    id: 22, name: "Sliding Door Shkaf", category: "shkaf",
    price: 63000, image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700"
  },
  {
    id: 23, name: "Golden Style Shkaf", category: "shkaf",
    price: 55000, image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=700"
  },
  {
    id: 24, name: "Premium Oak Shkaf", category: "shkaf",
    price: 46000, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700"
  }
];

// ========================================
// SAQLASH
// ========================================

function readStorage(key, fallback) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data ?? fallback;
  } catch {
    return fallback;
  }
}

let cart = readStorage("mebelCart", []);
let favorites = readStorage("mebelFavorites", []);
let currentCategory = "all";
let favoritesOnly = false;

const productsGrid = document.getElementById("products-grid");
const searchInput = document.getElementById("search-input");

function saveData() {
  localStorage.setItem("mebelCart", JSON.stringify(cart));
  localStorage.setItem("mebelFavorites", JSON.stringify(favorites));
}

function formatPrice(price) {
  return new Intl.NumberFormat("ru-RU").format(price);
}

// ========================================
// MAHSULOTLARNI CHIQARISH
// ========================================

function renderProducts() {
  if (!productsGrid) return;

  const searchText = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

  let filtered = productsData.filter(product => {
    const categoryMatch =
      currentCategory === "all" ||
      product.category === currentCategory;

    const searchMatch =
      product.name.toLowerCase().includes(searchText);

    const favoriteMatch =
      !favoritesOnly || favorites.includes(product.id);

    return categoryMatch && searchMatch && favoriteMatch;
  });

  productsGrid.innerHTML = "";

  filtered.forEach(product => {
    const isFavorite = favorites.includes(product.id);

    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.src='https://placehold.co/600x400/151515/d4af37?text=MebelAR'"
        >
        <button class="favorite-btn ${isFavorite ? "selected" : ""}"
                data-favorite="${product.id}"
                aria-label="Sevimlilarga qo‘shish">
          <i class="${isFavorite ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>
      </div>

      <div class="product-info">
        <p class="product-category">
          ${product.category === "divan" ? "DIVAN" : "SHKAF"}
        </p>
        <h3>${product.name}</h3>
        <p class="product-price">${formatPrice(product.price)} сом</p>
        <button class="add-cart-btn" data-add="${product.id}">
          <i class="fa-solid fa-cart-plus"></i>
          Savatchaga qo‘shish
        </button>
      </div>
    `;

    productsGrid.appendChild(card);
  });

  const noProducts = document.getElementById("no-products");
  if (noProducts) {
    noProducts.hidden = filtered.length !== 0;
  }
}

// ========================================
// KATEGORIYA FILTRI
// ========================================

document.querySelectorAll("[data-category]").forEach(button => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;
    favoritesOnly = false;

    document.querySelectorAll("[data-category]").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    renderProducts();
  });
});

// ========================================
// QIDIRUV
// ========================================

if (searchInput) {
  searchInput.addEventListener("input", renderProducts);
}

// ========================================
// SEVIMLILAR VA SAVATCHA
// ========================================

productsGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const favoriteButton = event.target.closest("[data-favorite]");

  if (addButton) {
    addToCart(Number(addButton.dataset.add));
  }

  if (favoriteButton) {
    toggleFavorite(Number(favoriteButton.dataset.favorite));
  }
});

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites.push(id);
  }

  saveData();
  renderProducts();
}

function showFavorites() {
  favoritesOnly = !favoritesOnly;
  currentCategory = "all";

  document.querySelectorAll("[data-category]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === "all" && !favoritesOnly
    );
  });

  renderProducts();
  document.getElementById("catalog").scrollIntoView({
    behavior: "smooth"
  });
}

// ========================================
// SAVATCHA
// ========================================

function addToCart(id) {
  const product = productsData.find(item => item.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  saveData();
  renderCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  saveData();
  renderCart();
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = productsData.find(p => p.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const list = document.getElementById("cart-items-list");
  const counter = document.getElementById("cart-counter");
  const total = document.getElementById("cart-total-price");
  const checkoutTotal = document.getElementById("checkout-total-price");

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (counter) counter.textContent = count;
  if (total) total.textContent = formatPrice(getCartTotal());
  if (checkoutTotal) {
    checkoutTotal.textContent = formatPrice(getCartTotal());
  }

  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = "<p class='empty-msg'>Savatcha hozircha bo‘sh.</p>";
    return;
  }

  list.innerHTML = cart.map(item => {
    const product = productsData.find(p => p.id === item.id);
    if (!product) return "";

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div class="cart-item-info">
          <h3>${product.name}</h3>
          <p>${formatPrice(product.price)} сом</p>
          <div class="quantity-controls">
            <button data-minus="${product.id}">−</button>
            <span>${item.quantity}</span>
            <button data-plus="${product.id}">+</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

document.getElementById("cart-items-list").addEventListener("click", event => {
  const minus = event.target.closest("[data-minus]");
  const plus = event.target.closest("[data-plus]");

  if (minus) changeQuantity(Number(minus.dataset.minus), -1);
  if (plus) changeQuantity(Number(plus.dataset.plus), 1);
});

function toggleCart() {
  const modal = document.getElementById("cart-modal");
  if (!modal) return;

  modal.style.display =
    modal.style.display === "flex" ? "none" : "flex";

  renderCart();
}

// ========================================
// BUYURTMA
// ========================================

function openCheckout() {
  if (cart.length === 0) {
    alert("Savatchangiz bo‘sh!");
    return;
  }

  document.getElementById("cart-modal").style.display = "none";
  document.getElementById("checkout-modal").style.display = "flex";
  renderCart();
}

function closeCheckout() {
  document.getElementById("checkout-modal").style.display = "none";
}

document.getElementById("checkout-form").addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) {
    alert("Savatchangiz bo‘sh!");
    return;
  }

  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const address = document.getElementById("customer-address").value.trim();

  if (!name || !phone || !address) {
    alert("Barcha maydonlarni to‘ldiring.");
    return;
  }

  const order = {
    id: Date.now(),
    customer: { name, phone, address },
    items: cart.map(item => {
      const product = productsData.find(p => p.id === item.id);
      return {
        name: product.name,
        price: product.price,
        quantity: item.quantity
      };
    }),
    total: getCartTotal(),
    date: new Date().toISOString()
  };

  const orders = readStorage("mebelOrders", []);
  orders.push(order);
  localStorage.setItem("mebelOrders", JSON.stringify(orders));

  cart = [];
  saveData();
  renderCart();

  document.getElementById("checkout-form").reset();
  document.getElementById("checkout-modal").style.display = "none";

  alert("Buyurtmangiz ushbu brauzerda saqlandi. Rahmat!");

});

// ========================================
// MOBIL MENYU
// ========================================

const burger = document.getElementById("burger-toggle");
const nav = document.getElementById("nav-links");

if (burger && nav) {
  burger.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
    });
  });
}

// ========================================
// BOSHLANG‘ICH ISHGA TUSHIRISH
// ========================================

renderProducts();
renderCart();
