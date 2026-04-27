// Product catalog with images
const products = [
  { name: "Fresh Onion - 1 KG", price: 1.50, img: "images/onions.png" },
  { name: "Cauliflower - 1 KG", price: 1.50, img: "images/cauliflower.png" },
  { name: "Ladies Finger - 1 KG", price: 1.50, img: "images/ladiesfinger.png" },
  { name: "Potato - 1 KG", price: 1.50, img: "images/potato.png" },
  { name: "Tomato - 1 KG", price: 1.50, img: "images/tomato.png" },
  { name: "Garlic - 1 KG", price: 1.50, img: "images/garlic.png" }
];

let cart = [];

// Render product cards
function renderProducts() {
  const list = document.getElementById("product-list");
  list.innerHTML = "";
  products.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Price: $${p.price.toFixed(2)}</p>
      <button onclick="addToCart(${i})">Add</button>
    `;
    list.appendChild(card);
  });
}

// Add product to cart
function addToCart(index) {
  const product = products[index];
  const existing = cart.find(item => item.name === product.name);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  renderCart();
}

// Render cart
function renderCart() {
  const body = document.getElementById("cart-body");
  body.innerHTML = "";
  let grandTotal = 0;

  cart.forEach((item, i) => {
    const total = item.price * item.quantity;
    grandTotal += total;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td><input type="number" min="1" value="${item.quantity}" onchange="updateQty(${i}, this.value)"></td>
      <td>$${total.toFixed(2)}</td>
      <td><button onclick="removeItem(${i})">Remove</button></td>
    `;
    body.appendChild(row);
  });

  document.getElementById("grand-total").textContent = grandTotal.toFixed(2);
}

// Update quantity
function updateQty(index, qty) {
  cart[index].quantity = parseInt(qty);
  renderCart();
}

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

// Checkout
document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }
  let receiptText = "=== RECEIPT ===\n";
  let grandTotal = 0;
  cart.forEach(item => {
    const total = item.price * item.quantity;
    grandTotal += total;
    receiptText += `${item.name} x${item.quantity} = $${total.toFixed(2)}\n`;
  });
  receiptText += `\nGrand Total: $${grandTotal.toFixed(2)}\nThank you for shopping!`;

  document.getElementById("receipt-content").textContent = receiptText;
  document.getElementById("receipt").classList.remove("hidden");
});

renderProducts();
renderCart();
