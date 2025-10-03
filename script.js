
let menu = document.querySelector('#menu-btn');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
  navbar.classList.toggle('active');
};
let cart = [];
let total = 0;

// Add item to cart
function addToCart(item, price) {
  cart.push({ item, price });
  total += price;
  displayCart();
}

// Display items in cart
function displayCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  cart.forEach((c, index) => {
    let li = document.createElement("li");
    li.textContent = `${c.item} - ₹${c.price}`;
    cartItems.appendChild(li);
  });

  document.getElementById("total").textContent = `Total: ₹${total}`;
}

// Apply 10% discount
function applyDiscount() {
  if (total > 0) {
    let discounted = total * 0.9;
    document.getElementById("total").textContent =
      `Total after discount: ₹${discounted.toFixed(2)}`;
  } else {
    alert("No items in cart!");
  }
}
