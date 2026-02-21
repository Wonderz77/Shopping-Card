// Shopping Cart Application
// Selecting all total element
const totalElement = document.getElementById("total");

// Initialize total price
let total = 0;

// Get all product cards (inner card-body with unit-price)
const productCards = document.querySelectorAll(".card-body .card-body");

// Loop through each product
productCards.forEach((product, index) => {
  let quantity = 0;
  const price = parseInt(product.querySelector(".unit-price").textContent);
  const quantitySpan = product.querySelector(".quantity");

  // Get buttons for this product
  const plusBtn = product.querySelector(".fa-plus-circle");
  const minusBtn = product.querySelector(".fa-minus-circle");
  const deleteBtn = product.querySelector(".fa-trash-alt");
  const heartBtn = product.querySelector(".fa-heart");

  // Increase quantity
  if (plusBtn) {
    plusBtn.addEventListener("click", () => {
      quantity++;
      quantitySpan.textContent = quantity;
      total += price;
      updateTotal();
    });
  }

  // Decrease quantity
  if (minusBtn) {
    minusBtn.addEventListener("click", () => {
      if (quantity > 0) {
        quantity--;
        quantitySpan.textContent = quantity;
        total -= price;
        updateTotal();
      }
    });
  }

  // Delete product
  if (deleteBtn) {
    deleteBtn.addEventListener("click", () => {
      total -= price * quantity;
      product.parentElement.remove();
      updateTotal();
    });
  }

  // Toggle favorite
  if (heartBtn) {
    heartBtn.addEventListener("click", () => {
      heartBtn.style.color = heartBtn.style.color === "red" ? "black" : "red";
    });
  }
});

// Update total price display
function updateTotal() {
  totalElement.textContent = total + " $";
}
