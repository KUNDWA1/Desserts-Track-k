// Select all "Add to Cart" buttons
const addToCartButtons = document.querySelectorAll<HTMLButtonElement>(
  ".add-to-cart-btn"
);

// Select cart title
const cartTitle = document.querySelector<HTMLHeadingElement>(".cart-title");

// Cart counter
let cartCount: number = 0;


addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Prevent adding same item twice
    if (button.classList.contains("added")) {
      return;
    }

    // Increase cart count
    cartCount++;

    // Update cart title text
    if (cartTitle) {
      cartTitle.textContent = `Your Cart (${cartCount})`;
    }

    // Change button UI
    button.textContent = "Added ✓";
    button.classList.add("added");
    button.style.backgroundColor = "#c73b0f";
    button.style.color = "white";
  });
});


// Interface
interface CartItem {
  name: string;
  price: number;
  quantity: number;
}

//  Cart data
const cart: CartItem[] = [];

const cartTitle = document.querySelector(".cart-title")!;
const cartSection = document.querySelector(".cart-section")!;

//  Add to cart buttons
document.querySelectorAll<HTMLButtonElement>(".add-to-cart-btn").forEach(btn => {
  btn.onclick = () => {
    const card = btn.closest(".dessert-card")!;
    const name = card.querySelector(".name")!.textContent!;
    const price = Number(card.querySelector(".price")!.textContent!.replace("$", ""));

    const item = cart.find(i => i.name === name);

    item ? item.quantity++ : cart.push({ name, price, quantity: 1 });

    renderCart();
  };
});

// Render cart
function renderCart() {
  cartSection.innerHTML = `
    <h3 class="cart-title">Your Cart (${cart.length})</h3>
    ${cart.map((i, index) => `
      <div>
        ${i.name} x ${i.quantity} — $${(i.price * i.quantity).toFixed(2)}
        <button onclick="changeQty(${index},1)">+</button>
        <button onclick="changeQty(${index},-1)">-</button>
      </div>
    `).join("")}
    <hr>
    <strong>Total: $${totalPrice().toFixed(2)}</strong>
    <br><br>
    <button onclick="confirmOrder()">Confirm Order</button>
  `;
}


(window as any).changeQty = (i: number, n: number) => {
  cart[i].quantity += n;
  if (cart[i].quantity <= 0) cart.splice(i, 1);
  renderCart();
};

// Total price
function totalPrice(): number {
  return cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

//  Confirm order modal (simple)
(window as any).confirmOrder = () => {
  alert(`Order confirmed!\nTotal: $${totalPrice().toFixed(2)}`);
};
