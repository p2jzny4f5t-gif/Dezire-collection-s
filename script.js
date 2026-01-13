let cart = [];

function addToCart(item) {
  cart.push(item);
  let list = document.getElementById("cartList");
  let li = document.createElement("li");
  li.innerText = item;
  list.appendChild(li);
}

function sendWhatsApp() {
  let msg = "Order from Dezire Collection's:%0A" + cart.join("%0A");
  window.open("https://wa.me/918790863364?text=" + msg, "_blank");
}