
const productsContainer = document.getElementById("products");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error");

const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

let products = [];
let cart = [];

function formatPrice(price) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(price);
}

// Retrieve products from Flask backend
async function loadProducts() {
    try {
        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("Could not retrieve products.");
        }

        products = await response.json();

        loading.textContent = "";

        displayProducts();

    } catch (error) {
        loading.textContent = "";
        errorMessage.textContent =
            "Unable to load products. Please try again later.";

        console.error(error);
    }
}

// Display products
function displayProducts() {
    productsContainer.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");

        card.className = "product-card";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = formatPrice(product.price);

        const button = document.createElement("button");
        button.textContent = "Add to Cart";

        button.addEventListener("click", () => {
            addToCart(product.id);
        });

        card.append(name, price, button);
        productsContainer.appendChild(card);
    });
}

// Add product to cart
function addToCart(productId) {
    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    updateCart();
}

// Update cart display
function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        const product = products.find(
            product => product.id === item.id
        );

        if (!product) return;

        total += product.price * item.quantity;
        count += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("span");
        details.textContent =
            `${product.name} × ${item.quantity} — ${formatPrice(product.price * item.quantity)}`;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", () => {
            removeFromCart(item.id);
        });

        row.append(details, removeButton);
        cartItems.appendChild(row);
    });

    cartCount.textContent = count;
    cartTotal.textContent = formatPrice(total);
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Scroll to cart
document.getElementById("cart-toggle")
    .addEventListener("click", () => {
        document.getElementById("cart-section")
            .scrollIntoView({ behavior: "smooth" });
    });

// Load products when page opens
loadProducts();
