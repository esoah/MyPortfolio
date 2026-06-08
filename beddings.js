let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Added to cart");
}

function updateCartCount() {
  let count = document.getElementById("cart-count");
  if (count) count.innerText = cart.length;
}

function displayCart() {
  let cartItems = document.getElementById("cart-items");
  let total = 0;
  if (cartItems) {
    cartItems.innerHTML = "";
    cart.forEach((item) => {
      total += item.price;
      cartItems.innerHTML += `<p>${item.name} - ₦${item.price}</p>`;
    });
    document.getElementById("cart-total").innerText = "Total: ₦" + total;
  }
}

function placeOrder(e) {
  e.preventDefault();
  alert("Order placed successfully!");
  localStorage.removeItem("cart");
  window.location.href = "index.html";
}

updateCartCount();
displayCart();

function sendMessage(e) {
  e.preventDefault();
  alert("Message sent! We will contact you soon.");
}
