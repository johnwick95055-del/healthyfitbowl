 
const WHATSAPP_NUMBER = "9381818014";

const products = [
  {
    id: "protein-oats",
    name: "Protein Oats Bowl",
    price: 119,
    protein: "24g Protein",
    description: "Healthy oats with fresh fruits, seeds and crunchy toppings.",
    ingredients: ["Oats", "Chia seeds", "Banana", "Apple", "Mixed dry fruits", "Pomegranate", "Honey", "Dates", "Peanut butter"],
    image: "images/protein-oats.jpg"
  },
  {
    id: "oats-bowl",
    name: "Oats Bowl",
    price: 99,
    protein: "24g Protein",
    description: "A delicious everyday oats bowl with fresh fruit and toppings.",
    ingredients: ["Oats", "Chia seeds", "Banana", "Apple", "Mixed dry fruits", "Pomegranate", "Honey", "Dates", "Peanut butter"],
    image: "images/oats-bowl.jpg"
  },
  {
    id: "chocolate-oats",
    name: "Chocolate Oats Bowl",
    price: 129,
    protein: "28g Protein",
    description: "Chocolate oats with fruits, seeds and tasty toppings.",
    ingredients: ["Chocolate oats", "Chia seeds", "Banana", "Apple", "Mixed dry fruits", "Pomegranate", "Honey", "Dates", "Peanut butter"],
    image: "images/chocolate-oats.jpg"
  },
  {
    id: "peanut-butter-bread",
    name: "Peanut Butter Brown Bread",
    price: 79,
    protein: "Protein Rich",
    description: "Brown bread with peanut butter and fresh fruit toppings.",
    ingredients: ["Brown bread", "Banana", "Apple", "Mixed dry fruits", "Pomegranate", "Honey", "Dates", "Peanut butter"],
    image: "images/peanut-butter-bread.jpg"
  }
];

const locations = [
  "Safilguda",
  "Neredmet",
  "Moulali",
  "Anandbagh",
  "Malkajgiri"
];

const cart = {};

const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

function renderProducts() {
  productGrid.innerHTML = products.map(product => `
    <article class="product-card">
      <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="product-content">
        <h3>${product.name}</h3>
        <div class="price-line">
          <span class="price">₹${product.price}</span>
          <span class="protein">${product.protein}</span>
        </div>
        <p class="product-desc">${product.description}</p>
        <button class="ingredients-btn" data-ingredients="${product.id}">View Ingredients +</button>
        <button class="add-btn" data-add="${product.id}">Add to Cart</button>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const entries = Object.entries(cart).filter(([, quantity]) => quantity > 0);
  const totalQty = entries.reduce((sum, [, quantity]) => sum + quantity, 0);

  const total = entries.reduce((sum, [id, quantity]) => {
    const product = products.find(item => item.id === id);
    return sum + product.price * quantity;
  }, 0);

  cartCount.textContent = totalQty;
  cartTotal.textContent = `₹${total}`;

  if (entries.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. Add a healthy bowl!</p>';
    return;
  }

  cartItems.innerHTML = entries.map(([id, quantity]) => {
    const product = products.find(item => item.id === id);

    return `
      <div class="cart-row">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <div class="cart-item-title">${product.name}</div>
          <div class="cart-item-price">₹${product.price} × ${quantity} = ₹${product.price * quantity}</div>
          <div class="quantity">
            <button data-change="-1" data-id="${id}">−</button>
            <span>${quantity}</span>
            <button data-change="1" data-id="${id}">+</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const ingredientsButton = event.target.closest("[data-ingredients]");

  if (addButton) {
    const id = addButton.dataset.add;
    cart[id] = (cart[id] || 0) + 1;
    renderCart();

    addButton.textContent = "Added ✓";
    setTimeout(() => addButton.textContent = "Add to Cart", 900);
  }

  if (ingredientsButton) {
    const product = products.find(item => item.id === ingredientsButton.dataset.ingredients);
    alert(`${product.name}\n\nIngredients:\n${product.ingredients.join(", ")}`);
  }
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-change]");
  if (!button) return;

  const id = button.dataset.id;
  cart[id] = (cart[id] || 0) + Number(button.dataset.change);

  if (cart[id] <= 0) delete cart[id];

  renderCart();
});

// CUSTOMER DETAILS AND WHATSAPP ORDER

// CUSTOMER DETAILS AND WHATSAPP ORDER

document.getElementById("whatsappOrder").addEventListener("click", () => {

  const entries = Object.entries(cart).filter(([, quantity]) => quantity > 0);

  if (entries.length === 0) {
    alert("Please add a product to your cart first.");
    return;
  }

  const name = document.getElementById("orderName").value.trim();
  const phone = document.getElementById("orderMobile").value.trim();
  const address = document.getElementById("orderAddress").value.trim();
  const location = document.getElementById("orderLocation").value;

  if (!name || !phone || !address || !location) {
    alert("Please fill all customer details.");
    document.getElementById("customer-details").scrollIntoView({ behavior: "smooth" });
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Please enter a valid 10-digit mobile number.");
    return;
  }

  let total = 0;

  const lines = entries.map(([id, quantity]) => {
    const product = products.find(item => item.id === id);
    const subtotal = product.price * quantity;
    total += subtotal;
    return `• ${product.name} x ${quantity} = ₹${subtotal}`;
  });
  const message = `
HELLO HEALTHYFITBOWL!

Name: ${name}
Mobile: ${phone}
Address: ${address}
Location: ${location}

ORDER DETAILS
${lines.join("\n")}

TOTAL AMOUNT: ₹${total}

Please confirm my order.
  `.trim();

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");
});

 

// CUSTOMER FEEDBACK

const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {
  feedbackForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const rating = document.getElementById("customerRating").value;
    const message = document.getElementById("customerMessage").value.trim();

    const subject = encodeURIComponent("HealthyFitBowl Customer Feedback");
    const body = encodeURIComponent(
      `Name: ${name}\nRating: ${rating}\nFeedback: ${message}`
    );

    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  });
}

// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

renderProducts();
renderCart();