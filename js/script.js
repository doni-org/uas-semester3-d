// Initialize AOS Animation
AOS.init({
  duration: 1000,
  once: true,
  offset: 100,
});

// Loading Screen
window.addEventListener("load", () => {
  const loading = document.getElementById("loading");
  loading.style.opacity = "0";
  setTimeout(() => {
    loading.style.display = "none";
  }, 500);
});

// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", (e) => {
  e.preventDefault();
  document.body.classList.toggle("dark-theme");

  if (document.body.classList.contains("dark-theme")) {
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
    localStorage.setItem("theme", "dark");
    showNotification("Mode gelap diaktifkan");
  } else {
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
    localStorage.setItem("theme", "light");
    showNotification("Mode terang diaktifkan");
  }
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-theme");
  themeIcon.classList.remove("fa-moon");
  themeIcon.classList.add("fa-sun");
}

// Notification System
function showNotification(message, type = "success") {
  const notification = document.getElementById("notification");
  const notificationText = document.getElementById("notification-text");

  notificationText.textContent = message;
  notification.classList.remove("hide");

  setTimeout(() => {
    notification.classList.add("hide");
  }, 3000);
}

// Hero Slider
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.querySelector(".slider-prev");
const nextBtn = document.querySelector(".slider-next");
let currentSlide = 0;
let slideInterval;

function showSlide(n) {
  slides.forEach((slide) => slide.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  currentSlide = (n + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function startSlider() {
  slideInterval = setInterval(nextSlide, 5000);
}

function stopSlider() {
  clearInterval(slideInterval);
}

prevBtn.addEventListener("click", () => {
  prevSlide();
  stopSlider();
  startSlider();
});

nextBtn.addEventListener("click", () => {
  nextSlide();
  stopSlider();
  startSlider();
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
    stopSlider();
    startSlider();
  });
});

// Initialize slider
startSlider();

// Navbar Active Link
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

function setActiveLink() {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").substring(1) === current) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveLink);

// Shopping Cart System
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalPrice = document.getElementById("cart-total-price");
const clearCartBtn = document.querySelector(".clear-cart");
const checkoutBtn = document.querySelector(".checkout-btn");

// Sample products data
const products = [
  {
    id: 1,
    name: "Manggis",
    price: 45000,
    image: "img/menu/1.jpg",
    category: "tropical",
    rating: 4.5,
    description: "Manggis segar langsung dari kebun",
  },
  {
    id: 2,
    name: "Jeruk",
    price: 15000,
    image: "img/menu/2.jpg",
    category: "tropical",
    rating: 4.0,
    description: "Jeruk manis tanpa biji",
  },
  {
    id: 3,
    name: "Buah Naga",
    price: 25000,
    image: "img/menu/3.jpg",
    category: "tropical",
    rating: 4.2,
    description: "Buah naga merah organik",
  },
  {
    id: 4,
    name: "Durian",
    price: 150000,
    image: "img/menu/4.jpg",
    category: "seasonal",
    rating: 4.8,
    description: "Durian montong kualitas premium",
  },
  {
    id: 5,
    name: "Delima",
    price: 30000,
    image: "img/menu/5.jpg",
    category: "import",
    rating: 4.3,
    description: "Delima merah kaya antioksidan",
  },
  {
    id: 6,
    name: "Pepaya",
    price: 20000,
    image: "img/menu/6.jpg",
    category: "tropical",
    rating: 4.0,
    description: "Pepaya california manis",
  },
  {
    id: 7,
    name: "Buah Mangga",
    price: 50000,
    image: "img/products/1.jpg",
    category: "tropical",
    rating: 4.7,
    description: "Mangga harum manis grade A",
  },
  {
    id: 8,
    name: "Buah Stroberi",
    price: 60000,
    image: "img/products/2.jpg",
    category: "import",
    rating: 4.4,
    description: "Stroberi import dari Jepang",
  },
  {
    id: 9,
    name: "Buah Cherry",
    price: 30000,
    image: "img/products/3.jpg",
    category: "import",
    rating: 4.6,
    description: "Cherry merah segar",
  },
];

// Load menu items
function loadMenuItems() {
  const menuContainer = document.getElementById("menu-container");
  const filterBtns = document.querySelectorAll(".filter-btn");

  function displayMenuItems(filter = "all") {
    menuContainer.innerHTML = "";

    const filteredProducts =
      filter === "all"
        ? products
        : products.filter((product) => product.category === filter);

    filteredProducts.forEach((product) => {
      const menuCard = document.createElement("div");
      menuCard.className = "menu-card";
      menuCard.setAttribute("data-category", product.category);
      menuCard.innerHTML = `
        <div class="badge">${product.category.toUpperCase()}</div>
        <img src="${product.image}" alt="${product.name}" class="menu-card-img">
        <div class="menu-card-content">
          <h3 class="menu-card-title">${product.name}</h3>
          <div class="menu-card-price">
            IDR ${product.price.toLocaleString()}
            <span>IDR ${(product.price * 1.2).toLocaleString()}</span>
          </div>
          <div class="product-stars">
            ${getStarRating(product.rating)}
          </div>
          <p class="menu-card-description">${product.description}</p>
          <div class="menu-card-footer">
            <button class="btn add-to-cart-btn" data-id="${product.id}">
              <i class="fas fa-cart-plus"></i> Tambah
            </button>
            <button class="btn btn-outline item-detail-button" data-id="${
              product.id
            }">
              <i class="fas fa-eye"></i> Detail
            </button>
          </div>
        </div>
      `;
      menuContainer.appendChild(menuCard);
    });

    // Add event listeners to new buttons
    addCartEventListeners();
    addDetailEventListeners();
  }

  // Filter functionality
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      displayMenuItems(btn.dataset.filter);
    });
  });

  // Initial display
  displayMenuItems();
}

// Load products
function loadProducts() {
  const productsContainer = document.getElementById("products-container");

  products.slice(0, 6).forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";
    productCard.innerHTML = `
      <div class="product-badge">-30%</div>
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-overlay">
          <button class="icon-btn quick-view" data-id="${product.id}">
            <i class="fas fa-eye"></i>
          </button>
          <button class="icon-btn add-to-cart-quick" data-id="${product.id}">
            <i class="fas fa-cart-plus"></i>
          </button>
          <button class="icon-btn">
            <i class="fas fa-heart"></i>
          </button>
        </div>
      </div>
      <div class="product-content">
        <h3>${product.name}</h3>
        <div class="product-stars">
          ${getStarRating(product.rating)}
        </div>
        <div class="product-price">
          <span class="current-price">IDR ${(
            product.price * 0.7
          ).toLocaleString()}</span>
          <span class="original-price">IDR ${product.price.toLocaleString()}</span>
        </div>
        <button class="btn add-to-cart-btn" data-id="${product.id}">
          <i class="fas fa-shopping-cart"></i> Tambah ke Keranjang
        </button>
      </div>
    `;
    productsContainer.appendChild(productCard);
  });

  addCartEventListeners();
}

// Get star rating HTML
function getStarRating(rating) {
  let stars = "";
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      stars += '<i class="fas fa-star"></i>';
    } else if (i === fullStars + 1 && hasHalfStar) {
      stars += '<i class="fas fa-star-half-alt"></i>';
    } else {
      stars += '<i class="far fa-star"></i>';
    }
  }

  return stars;
}

// Cart Functions
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  updateCart();
  showNotification(`${product.name} berhasil ditambahkan ke keranjang!`);
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCart();
  showNotification("Produk dihapus dari keranjang", "warning");
}

function updateCart() {
  // Update cart count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  // Update cart display
  updateCartDisplay();

  // Update total price
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  cartTotalPrice.textContent = `IDR ${totalPrice.toLocaleString()}`;

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartDisplay() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-shopping-cart"></i>
        <p>Keranjang belanja kosong</p>
        <a href="#menu" class="btn" style="margin-top: 2rem;">Mulai Belanja</a>
      </div>
    `;
    return;
  }

  cart.forEach((item) => {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="item-details">
        <h4>${item.name}</h4>
        <p>IDR ${item.price.toLocaleString()}</p>
        <div class="item-controls">
          <button class="quantity-btn decrease" data-id="${item.id}">-</button>
          <span class="quantity">${item.quantity}</span>
          <button class="quantity-btn increase" data-id="${item.id}">+</button>
        </div>
      </div>
      <button class="remove-item" data-id="${item.id}">
        <i class="fas fa-trash"></i>
      </button>
    `;
    cartItemsContainer.appendChild(cartItem);
  });

  // Add event listeners to cart controls
  document.querySelectorAll(".quantity-btn.decrease").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const item = cart.find((item) => item.id === id);
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        removeFromCart(id);
      }
      updateCart();
    });
  });

  document.querySelectorAll(".quantity-btn.increase").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const item = cart.find((item) => item.id === id);
      item.quantity++;
      updateCart();
    });
  });

  document.querySelectorAll(".remove-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      removeFromCart(id);
    });
  });
}

function addCartEventListeners() {
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const productId = parseInt(btn.dataset.id);
      addToCart(productId);
    });
  });
}

function addDetailEventListeners() {
  document.querySelectorAll(".item-detail-button").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const productId = parseInt(btn.dataset.id);
      showProductDetail(productId);
    });
  });
}

function showProductDetail(productId) {
  const product = products.find((p) => p.id === productId);
  const modal = document.getElementById("item-detail-modal");

  // Update modal content
  modal.querySelector("img").src = product.image;
  modal.querySelector("h3").textContent = product.name;
  modal.querySelector("p").textContent = product.description;
  modal.querySelector(".product-stars").innerHTML = getStarRating(
    product.rating
  );
  modal.querySelector(".product-price").innerHTML = `
    IDR ${product.price.toLocaleString()} 
    <span>IDR ${(product.price * 1.2).toLocaleString()}</span>
  `;

  // Show modal
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

// Clear cart
clearCartBtn.addEventListener("click", () => {
  if (cart.length > 0) {
    if (confirm("Apakah Anda yakin ingin mengosongkan keranjang?")) {
      cart = [];
      updateCart();
      showNotification("Keranjang berhasil dikosongkan", "warning");
    }
  }
});

// Checkout
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showNotification("Keranjang belanja kosong", "error");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  alert(
    `Checkout berhasil!\n\nTotal: IDR ${total.toLocaleString()}\n\nTerima kasih telah berbelanja!`
  );

  cart = [];
  updateCart();
  showNotification("Pembelian berhasil! Terima kasih.", "success");
});

// Search Functionality
const searchBox = document.getElementById("search-box");
const searchSuggestions = document.querySelector(".search-suggestions");

searchBox.addEventListener("input", () => {
  const query = searchBox.value.toLowerCase();

  if (query.length < 2) {
    searchSuggestions.innerHTML = "";
    return;
  }

  const filtered = products.filter(
    (product) =>
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
  );

  searchSuggestions.innerHTML = "";

  filtered.forEach((product) => {
    const suggestion = document.createElement("div");
    suggestion.className = "suggestion-item";
    suggestion.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div>
        <h4>${product.name}</h4>
        <p>IDR ${product.price.toLocaleString()}</p>
      </div>
    `;
    suggestion.addEventListener("click", () => {
      searchBox.value = product.name;
      searchSuggestions.innerHTML = "";
      showProductDetail(product.id);
    });
    searchSuggestions.appendChild(suggestion);
  });
});

// Countdown Timer
function updateCountdown() {
  const now = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  const diff = tomorrow - now;

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("hours").textContent = hours
    .toString()
    .padStart(2, "0");
  document.getElementById("minutes").textContent = minutes
    .toString()
    .padStart(2, "0");
  document.getElementById("seconds").textContent = seconds
    .toString()
    .padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Contact Form
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Show loading state
  const submitBtn = contactForm.querySelector(".submit-btn");
  const originalText = submitBtn.querySelector(".btn-text").textContent;
  submitBtn.querySelector(".btn-text").textContent = "Mengirim...";
  submitBtn.disabled = true;

  // Simulate API call
  setTimeout(() => {
    showNotification(
      "Pesan berhasil dikirim! Kami akan menghubungi Anda segera."
    );
    contactForm.reset();
    submitBtn.querySelector(".btn-text").textContent = originalText;
    submitBtn.disabled = false;
  }, 2000);
});

// Scroll to Top
const scrollToTopBtn = document.getElementById("scrollToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollToTopBtn.classList.add("visible");
  } else {
    scrollToTopBtn.classList.remove("visible");
  }
});

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  loadMenuItems();
  loadProducts();
  updateCart();
  setActiveLink();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });
});

// Existing functionality
const navbarNav = document.querySelector(".navbar-nav");
const searchForm = document.querySelector(".search-form");
const shoppingCart = document.querySelector(".shopping-cart");
const searchButton = document.getElementById("search-button");
const shoppingCartButton = document.getElementById("shopping-cart-button");
const hamburgerMenu = document.getElementById("hamburger-menu");

// Toggle class active untuk hamburger menu
hamburgerMenu.addEventListener("click", (e) => {
  navbarNav.classList.toggle("active");
  e.preventDefault();
});

// Toggle class active untuk search form
searchButton.addEventListener("click", (e) => {
  searchForm.classList.toggle("active");
  if (searchForm.classList.contains("active")) {
    searchBox.focus();
  }
  e.preventDefault();
});

// Toggle class active untuk shopping cart
shoppingCartButton.addEventListener("click", (e) => {
  shoppingCart.classList.toggle("active");
  e.preventDefault();
});

// Close modals when clicking outside
document.addEventListener("click", function (e) {
  if (!hamburgerMenu.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }

  if (!searchButton.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove("active");
  }

  if (
    !shoppingCartButton.contains(e.target) &&
    !shoppingCart.contains(e.target)
  ) {
    shoppingCart.classList.remove("active");
  }
});

// Modal Box
const itemDetailModal = document.getElementById("item-detail-modal");
const closeModalBtn = document.querySelector(".modal .close-icon");

closeModalBtn.addEventListener("click", (e) => {
  itemDetailModal.style.display = "none";
  document.body.style.overflow = "auto";
  e.preventDefault();
});

window.addEventListener("click", (e) => {
  if (e.target === itemDetailModal) {
    itemDetailModal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});
