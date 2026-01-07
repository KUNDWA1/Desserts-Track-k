// Select all "Add to Cart" buttons
var addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
// Select cart title
var cartTitle = document.querySelector(".cart-title");
// Cart counter
var cartCount = 0;
// Loop through each button
addToCartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        // Prevent adding same item twice
        if (button.classList.contains("added")) {
            return;
        }
        // Increase cart count
        cartCount++;
        // Update cart title text
        if (cartTitle) {
            cartTitle.textContent = "Your Cart (".concat(cartCount, ")");
        }
        // Change button UI
        button.textContent = "Added ✓";
        button.classList.add("added");
        button.style.backgroundColor = "#c73b0f";
        button.style.color = "white";
    });
});
// 2️⃣ Cart data
var cart = [];
var cartTitle = document.querySelector(".cart-title");
var cartSection = document.querySelector(".cart-section");
// 3️⃣ Add to cart buttons
document.querySelectorAll(".add-to-cart-btn").forEach(function (btn) {
    btn.onclick = function () {
        var card = btn.closest(".dessert-card");
        var name = card.querySelector(".name").textContent;
        var price = Number(card.querySelector(".price").textContent.replace("$", ""));
        var item = cart.find(function (i) { return i.name === name; });
        item ? item.quantity++ : cart.push({ name: name, price: price, quantity: 1 });
        renderCart();
    };
});
// 4️⃣ Render cart
function renderCart() {
    cartSection.innerHTML = "\n    <h3 class=\"cart-title\">Your Cart (".concat(cart.length, ")</h3>\n    ").concat(cart.map(function (i, index) { return "\n      <div>\n        ".concat(i.name, " x ").concat(i.quantity, " \u2014 $").concat((i.price * i.quantity).toFixed(2), "\n        <button onclick=\"changeQty(").concat(index, ",1)\">+</button>\n        <button onclick=\"changeQty(").concat(index, ",-1)\">-</button>\n      </div>\n    "); }).join(""), "\n    <hr>\n    <strong>Total: $").concat(totalPrice().toFixed(2), "</strong>\n    <br><br>\n    <button onclick=\"confirmOrder()\">Confirm Order</button>\n  ");
}
// 5️⃣ Quantity control
window.changeQty = function (i, n) {
    cart[i].quantity += n;
    if (cart[i].quantity <= 0)
        cart.splice(i, 1);
    renderCart();
};
// 6️⃣ Total price
function totalPrice() {
    return cart.reduce(function (sum, i) { return sum + i.price * i.quantity; }, 0);
}
// 7️⃣ Confirm order modal (simple)
window.confirmOrder = function () {
    alert("Order confirmed!\nTotal: $".concat(totalPrice().toFixed(2)));
};
