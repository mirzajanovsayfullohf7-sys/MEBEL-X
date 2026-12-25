const productsData = [
    { id: 1, name: "Burchakli shinam divan", category: "divan", price: 50000, oldPrice: 90000, rating: 4.8, reviews: 124, image: "./img/Без названия.jpg", badge: "-20%" },
    { id: 2, name: "Ikki kishilik shohona karavot", category: "karavot", price: 40000, rating: 4.9, reviews: 78, image: "./img/Диван-Алигатор.png", badge: "Yangi" },
    { id: 3, name: "Oshxona stoli (Yog'ochli)", category: "stol", price: 30000, oldPrice: 80000, rating: 4.7, reviews: 45, image: "./img/Диван-Канышай-4.jpg", badge: "-15%" },
    { id: 4, name: "Keng sig'imli Shkaf", category: "shkaf", price: 70000, rating: 4.6, reviews: 92, image: "./img/Диван-угловой-Фаиза-3.jpg", badge: "Yangi" },
    { id: 5, name: "Yumshoq Loft Kreslo", category: "kreslo", price: 20000, oldPrice: 50000, rating: 4.9, reviews: 34, image: "./img/Диван-угловой-Эдгар-2.jpg" },
    { id: 6, name: "Zamonaviy TV stend", category: "tv", price: 40000, rating: 4.5, reviews: 19, image: "./img/images (15).jpg" },
    { id: 7, name: "Ergonomik Ofis stuli", category: "ofis", price: 50000, oldPrice: 59000, rating: 4.7, reviews: 88, image: "./img/images (16).jpg", badge: "Ommabop" },
    { id: 8, name: "Premium Klass Divan", category: "divan", price: 45000, rating: 5.0, reviews: 61, image: "./img/images (17).jpg", badge: "Yangi" },
    { id: 9, name: "Klassik ovqatlanish stoli", category: "stol", price: 45000, oldPrice: 50000, rating: 4.4, reviews: 29, image: "./img/images (18).jpg" },
    { id: 10, name: "Minimalist Kitob javoni", category: "shkaf", price: 50000, rating: 4.6, reviews: 41, image: "./img/images (19).jpg" },
    { id: 11, name: "Bar stuli (Baland)", category: "stul", price: 45000, oldPrice: 50000, rating: 4.3, reviews: 14, image: "./img/images (20).jpg", badge: "-18%" },
    { id: 12, name: "Skandinavcha bir kishilik karavot", category: "karavot", price: 34000, rating: 4.7, reviews: 53, image: "./img/images (21).jpg" },
    
];

let cart = [];
let favorites = [];
let currentCategory = "all";
let favoritesOnly = false;

const divanIds = [1, 8, 15];

const money = number =>
    Number(number).toLocaleString("ru-RU") + " so'm";

const productsGrid = document.getElementById("products-grid");
const cartModal = document.getElementById("cart-modal");
const checkoutModal = document.getElementById("checkout-modal");
const cartCounter = document.getElementById("cart-counter");
const cartItemsList = document.getElementById("cart-items-list");
const cartTotalPrice = document.getElementById("cart-total-price");
const sofaSummary = document.getElementById("sofa-summary");
const checkoutTotalPrice = document.getElementById("checkout-total-price");

const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const firstname = document.getElementById("firstname").value.trim();
        const lastname = document.getElementById("lastname").value.trim();
        const email = document.getElementById("email").value.trim();

        if (!firstname || !lastname || !email) {
            alert("Barcha maydonlarni to'ldiring!");
            return;
        }

        const authScreen = document.getElementById("auth-screen");
        const mainStore = document.getElementById("main-store");

        authScreen.classList.add("auth-fadeout");

        setTimeout(() => {
            authScreen.style.display = "none";
            mainStore.classList.remove("store-hidden");
            mainStore.classList.add("store-visible");

            renderProducts();
            updateCartUI();

            alert(`Xush kelibsiz, ${firstname} ${lastname}!`);
        }, 400);
    });
}

function socialMessage(name) {
    alert(name + " orqali kirish uchun maxsus avtorizatsiya tizimi ulanishi kerak.");
}

function renderProducts() {
    if (!productsGrid) return;

    const searchInput = document.getElementById("search-input");
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const filteredProducts = productsData.filter(product => {
        const categoryMatch =
            currentCategory === "all" ||
            product.category === currentCategory;

        const searchMatch = product.name.toLowerCase().includes(query);
        const favoriteMatch = !favoritesOnly || favorites.includes(product.id);

        return categoryMatch && searchMatch && favoriteMatch;
    });

    productsGrid.innerHTML = "";

    const noProducts = document.getElementById("no-products");

    if (noProducts) {
        noProducts.hidden = filteredProducts.length !== 0;
    }

    filteredProducts.forEach(product => {
        const isFavorite = favorites.includes(product.id);
        const card = document.createElement("div");

        card.className = "product-card";

        if (product.id === 1) {
            card.id = "aksiya";
        }

        card.innerHTML = `
            ${
                product.badge
                ? `<div class="product-badge ${product.badge === "Yangi" ? "new" : ""}">${product.badge}</div>`
                : ""
            }

            <button class="fav-btn ${isFavorite ? "active" : ""}"
                    onclick="toggleFav(${product.id})"
                    aria-label="Sevimlilarga qo'shish">
                <i class="${isFavorite ? "fa-solid" : "fa-regular"} fa-heart"></i>
            </button>

            <div class="product-img-box">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy"
                     onerror="this.style.opacity='0.2'">
            </div>

            <div class="product-body">
                <h3 class="product-title">${product.name}</h3>

                <div class="product-rating">
                    <i class="fa-solid fa-star"></i>
                    ${product.rating}
                    <span>(${product.reviews} sharh)</span>
                </div>

                <div class="product-footer-price">
                    <div class="price-box">
                        ${
                            product.oldPrice
                            ? `<span class="old-price">${money(product.oldPrice)}</span>`
                            : ""
                        }
                        <span class="current-price">${money(product.price)}</span>
                    </div>

                    <button class="btn-add-cart"
                            onclick="addToCart(${product.id})"
                            aria-label="Savatchaga qo'shish">
                        <i class="fa-solid fa-basket-shopping"></i>
                    </button>
                </div>
            </div>
        `;

        productsGrid.appendChild(card);
    });

    const heading = document.getElementById("products-heading");

    if (heading) {
        if (favoritesOnly) {
            heading.textContent = "Sevimli mahsulotlar";
        } else if (currentCategory !== "all") {
            heading.textContent = "Tanlangan kategoriya";
        } else {
            heading.textContent = "Mashhur Mahsulotlar";
        }
    }
}

function filterCategory(categoryName) {
    currentCategory = categoryName;
    favoritesOnly = false;

    const searchInput = document.getElementById("search-input");

    if (searchInput) searchInput.value = "";

    renderProducts();

    document.getElementById("products")?.scrollIntoView({
        behavior: "smooth"
    });
}

function resetFilter() {
    currentCategory = "all";
    favoritesOnly = false;

    const searchInput = document.getElementById("search-input");

    if (searchInput) searchInput.value = "";

    renderProducts();
}

function searchProduct() {
    currentCategory = "all";
    favoritesOnly = false;

    renderProducts();

    document.getElementById("products")?.scrollIntoView({
        behavior: "smooth"
    });
}

const searchInputField = document.getElementById("search-input");

if (searchInputField) {
    searchInputField.addEventListener("input", function() {
        currentCategory = "all";
        favoritesOnly = false;
        renderProducts();
    });

    searchInputField.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            searchProduct();
        }
    });
}

function toggleFav(productId) {
    if (favorites.includes(productId)) {
        favorites = favorites.filter(id => id !== productId);
    } else {
        favorites.push(productId);
    }

    renderProducts();
}

function showFavorites() {
    favoritesOnly = true;
    currentCategory = "all";

    const searchInput = document.getElementById("search-input");

    if (searchInput) searchInput.value = "";

    renderProducts();

    document.getElementById("products")?.scrollIntoView({
        behavior: "smooth"
    });
}

function addToCart(productId) {
    const product = productsData.find(item => item.id === productId);

    if (!product) return;

    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    updateCartUI();

    if (cartCounter) {
        cartCounter.style.transform = "scale(1.3)";

        setTimeout(() => {
            cartCounter.style.transform = "scale(1)";
        }, 200);
    }
}

function changeQuantity(productId, amount) {
    const item = cart.find(product => product.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function calculateSofaSummary() {
    const divanlar = cart.filter(item => divanIds.includes(item.id));

    const divanSoni = divanlar.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const divanNarxi = divanlar.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return {
        count: divanSoni,
        total: divanNarxi
    };
}

function updateCartUI() {
    if (!cartItemsList) return;

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (cartCounter) cartCounter.textContent = totalQuantity;
    if (cartTotalPrice) cartTotalPrice.textContent = money(totalPrice);

    const sofa = calculateSofaSummary();

    if (sofaSummary) {
        sofaSummary.innerHTML = `
            <div class="sofa-summary">
                <h4>
                    <i class="fa-solid fa-couch"></i>
                    Divanlar hisoboti
                </h4>
                <p>Divanlar soni: <strong>${sofa.count} ta</strong></p>
                <p>Divanlar narxi: <strong>${money(sofa.total)}</strong></p>
            </div>
        `;
    }

    if (cart.length === 0) {
        cartItemsList.innerHTML = `
            <p class="empty-msg">Savatchangiz hozircha bo'sh.</p>
        `;
        return;
    }

    cartItemsList.innerHTML = "";

    cart.forEach(item => {
        const row = document.createElement("div");
        row.className = "cart-item";

        row.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${money(item.price)} × ${item.quantity}</p>
                <strong>${money(item.price * item.quantity)}</strong>
            </div>

            <div class="quantity-controls">
                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                <strong>${item.quantity}</strong>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                <button class="delete-btn"
                        onclick="removeFromCart(${item.id})"
                        aria-label="O'chirish">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        cartItemsList.appendChild(row);
    });
}

function toggleCart() {
    cartModal?.classList.toggle("active");
}

function openCheckout() {
    if (cart.length === 0) {
        alert("Avval savatchaga mahsulot qo'shing!");
        return;
    }

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (checkoutTotalPrice) {
        checkoutTotalPrice.textContent = money(totalPrice);
    }

    cartModal?.classList.remove("active");
    checkoutModal?.classList.add("active");
}

function closeCheckout() {
    checkoutModal?.classList.remove("active");
}

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (cart.length === 0) {
            alert("Savatchangiz bo'sh!");
            closeCheckout();
            return;
        }

        const customerName = document.getElementById("customer-name").value.trim();
        const customerPhone = document.getElementById("customer-phone").value.trim();
        const customerAddress = document.getElementById("customer-address").value.trim();

        if (!customerName || !customerPhone || !customerAddress) {
            alert("Barcha ma'lumotlarni to'ldiring!");
            return;
        }

        const totalPrice = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        const orderItems = cart.map(item =>
            `${item.name} — ${item.quantity} ta — ${money(item.price * item.quantity)}`
        ).join("\n");

        const orderNumber = "MB-" + Date.now().toString().slice(-8);

        const orderMessage = `
MEBELAR — YANGI BUYURTMA

Buyurtma raqami: ${orderNumber}
Mijoz: ${customerName}
Telefon: ${customerPhone}
Manzil: ${customerAddress}

MAHSULOTLAR:
${orderItems}

JAMI: ${money(totalPrice)}
        `;

        alert(
            "BUYURTMANGIZ QABUL QILINDI!\n\n" +
            "Buyurtma raqami: " + orderNumber +
            "\n\nJami: " + money(totalPrice) +
            "\n\nRahmat!"
        );

        console.log(orderMessage);

        cart = [];
        updateCartUI();
        checkoutForm.reset();
        closeCheckout();
    });
}

if (cartModal) {
    cartModal.addEventListener("click", function(event) {
        if (event.target === cartModal) {
            cartModal.classList.remove("active");
        }
    });
}

if (checkoutModal) {
    checkoutModal.addEventListener("click", function(event) {
        if (event.target === checkoutModal) {
            checkoutModal.classList.remove("active");
        }
    });
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        cartModal?.classList.remove("active");
        checkoutModal?.classList.remove("active");
    }
});

const burgerToggle = document.getElementById("burger-toggle");
const navLinks = document.getElementById("nav-links");

if (burgerToggle && navLinks) {
    burgerToggle.addEventListener("click", function() {
        const isOpen = navLinks.classList.toggle("mobile-active");

        burgerToggle.classList.toggle("active", isOpen);
        burgerToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function() {
            navLinks.classList.remove("mobile-active");
            burgerToggle.classList.remove("active");
            burgerToggle.setAttribute("aria-expanded", "false");
        });
    });
}

renderProducts();
updateCartUI();

console.log("MebelAR tizimi muvaffaqiyatli ishga tushdi!");

const revealElements = document.querySelectorAll(
    ".categories-section, .section-title, .category-card, .products-section, .about-section, .fixed-site-footer"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});