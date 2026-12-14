/* ==========================================
   1. VARIABLES AND PRODUCT DATA
========================================== */

// Store the grocery products and their prices.
const products = [
    { id: "bread", name: "Bread", price: 3.49 },
    { id: "eggs", name: "Eggs", price: 4.29 },
    { id: "yogurt", name: "Yogurt", price: 5.29 },
    { id: "pasta", name: "Pasta", price: 5.99 },
    { id: "potatos", name: "Potatos", price: 5.99 },
    { id: "butter", name: "Butter", price: 5.49 },
    { id: "bananas", name: "Bananas", price: 2.99 },
    { id: "milk", name: "Milk", price: 4.99 }
];

// Store the selected product, quantity, budget, and cart.
let selectedProduct = null;
let quantity = 1;
let budget = null;
let cart = [];


/* ==========================================
   2. DOM ELEMENT SELECTION
========================================== */

// Product and quantity elements.
const productButtons = document.querySelectorAll(".product-select");
const quantitySection = document.getElementById("quantity-section");
const selectedProductName = document.getElementById("selected-product-name");
const quantityInput = document.getElementById("product-quantity");
const decreaseButton = document.getElementById("decrease-quantity");
const increaseButton = document.getElementById("increase-quantity");

// Budget elements.
const budgetAmount = document.getElementById("budget-amount");
const budgetInput = document.getElementById("budget-input");
const saveBudgetButton = document.getElementById("save-budget");
const removeBudgetButton = document.getElementById("remove-budget");
const successBudgetMessage = document.getElementById("success-budget-message");
const errorBudgetMessage = document.getElementById("error-budget-message");

// Cart elements.
const addToCartButton = document.getElementById("add-to-cart");
const cartItems = document.getElementById("cart-items");
const cartMessage = document.getElementById("cart-message");
const emptyCart = document.getElementById("empty-cart");
const totalCost = document.getElementById("total-cost");

// Reset button.
const resetButton = document.getElementById("reset-data");


/* ==========================================
   3. LOCAL STORAGE AND STARTUP
========================================== */

// Load saved budget and cart information.
function loadSavedData() {

    try {
        const savedBudget = localStorage.getItem("groceryBudget");
        const savedCart = localStorage.getItem("groceryCart");

        // Restore a valid saved budget.
        if (savedBudget !== null) {
            const parsedBudget = Number(savedBudget);

            if (Number.isFinite(parsedBudget) && parsedBudget > 0) {
                budget = parsedBudget;
            }
        }

        // Restore valid saved cart items.
        if (savedCart !== null) {
            const parsedCart = JSON.parse(savedCart);

            if (Array.isArray(parsedCart)) {
                cart = parsedCart.filter(item =>
                    products.some(product => product.id === item.id) &&
                    Number.isInteger(item.quantity) &&
                    item.quantity > 0
                );
            }
        }

    } catch (error) {
        // Use the default empty values if saved data is invalid.
        budget = null;
        cart = [];
    }

    // Display the saved information.
    displayBudget();
    displayCart();
    calculateTotal();
}


/* ==========================================
   4. PRODUCT SELECTION AND QUANTITY
========================================== */

// Select a product and show its quantity controls.
productButtons.forEach(button => {

    button.addEventListener("click", function () {

        const productId = button.dataset.product;

        selectedProduct = products.find(product =>
            product.id === productId
        );

        if (selectedProduct) {
            quantity = 1;
            quantityInput.value = quantity;

            selectedProductName.textContent = selectedProduct.name;
            quantitySection.hidden = false;
        }

    });

});


// Increase the selected product quantity.
increaseButton.addEventListener("click", function () {

    quantity++;
    quantityInput.value = quantity;

});


// Decrease the selected product quantity.
decreaseButton.addEventListener("click", function () {

    if (quantity > 1) {
        quantity--;
        quantityInput.value = quantity;
    }

});


// Allow the user to enter a quantity manually.
quantityInput.addEventListener("change", function () {

    const enteredQuantity = Number(quantityInput.value);

    if (Number.isInteger(enteredQuantity) && enteredQuantity >= 1) {
        quantity = enteredQuantity;
    } else {
        quantity = 1;
    }

    quantityInput.value = quantity;

});


/* ==========================================
   5. BUDGET TRACKER
========================================== */

// Display the saved budget.
function displayBudget() {

    if (budget !== null) {
        budgetAmount.textContent = "Your budget: $" + budget.toFixed(2);
    } else {
        budgetAmount.textContent = "No budget set.";
    }

}


// Save and validate the budget.
saveBudgetButton.addEventListener("click", function () {

    const enteredBudget = Number(budgetInput.value);

    // Check that the budget is a valid positive whole number.
    if (
        budgetInput.value.trim() === "" ||
        !Number.isFinite(enteredBudget) ||
        enteredBudget <= 0 ||
        !Number.isInteger(enteredBudget)
    ) {
        successBudgetMessage.hidden = true;
        errorBudgetMessage.hidden = false;
        return;
    }

    // Save the valid budget.
    budget = enteredBudget;
    localStorage.setItem("groceryBudget", budget);

    displayBudget();

    // Show the success message and hide the error message.
    successBudgetMessage.hidden = false;
    errorBudgetMessage.hidden = true;

    budgetInput.value = "";

});


// Remove the saved budget.
removeBudgetButton.addEventListener("click", function () {

    budget = null;
    localStorage.removeItem("groceryBudget");

    budgetInput.value = "";
    displayBudget();

    successBudgetMessage.hidden = true;
    errorBudgetMessage.hidden = true;

});


/* ==========================================
   6. SHOPPING CART
========================================== */

// Add the selected product to the cart.
addToCartButton.addEventListener("click", function () {

    if (selectedProduct === null) {
        cartMessage.textContent = "Please select a product first.";
        return;
    }

    // Check whether the product is already in the cart.
    const existingItem = cart.find(item =>
        item.id === selectedProduct.id
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: selectedProduct.id,
            quantity: quantity
        });
    }

    // Save the updated cart.
    localStorage.setItem("groceryCart", JSON.stringify(cart));

    displayCart();
    calculateTotal();

    cartMessage.textContent = selectedProduct.name + " was added to your cart!";

});


// Display the cart items.
function displayCart() {

    cartItems.innerHTML = "";

    // Show or hide the empty cart message.
    emptyCart.hidden = cart.length > 0;

    // Create a cart entry for each product.
    cart.forEach(item => {

        const product = products.find(product =>
            product.id === item.id
        );

        if (product) {

            const subtotal = product.price * item.quantity;

            cartItems.innerHTML += `
                <div class="cart-item">
                    <p>
                        ${product.name} - 
                        Quantity: ${item.quantity} -
                        $${subtotal.toFixed(2)}
                    </p>

                    <button type="button" class="remove-item" data-product="${product.id}">
                        Remove
                    </button>
                </div>
            `;

        }

    });

}


// Remove an individual product from the cart.
cartItems.addEventListener("click", function (event) {

    if (event.target.classList.contains("remove-item")) {

        const productId = event.target.dataset.product;

        cart = cart.filter(item =>
            item.id !== productId
        );

        localStorage.setItem("groceryCart", JSON.stringify(cart));

        displayCart();
        calculateTotal();

        cartMessage.textContent = "Item removed from your cart.";

    }

});


/* ==========================================
   7. CART TOTAL
========================================== */

// Calculate the total cost of all cart items.
function calculateTotal() {

    let total = 0;

    cart.forEach(item => {

        const product = products.find(product =>
            product.id === item.id
        );

        if (product) {
            total += product.price * item.quantity;
        }

    });

    totalCost.textContent = "$" + total.toFixed(2);

}


/* ==========================================
   8. RESET DATA
========================================== */

// Clear saved information and restore the original interface.
resetButton.addEventListener("click", function () {

    localStorage.removeItem("groceryBudget");
    localStorage.removeItem("groceryCart");

    // Reset application variables.
    budget = null;
    cart = [];
    selectedProduct = null;
    quantity = 1;

    // Reset the interface.
    budgetInput.value = "";
    quantityInput.value = 1;

    quantitySection.hidden = true;

    successBudgetMessage.hidden = true;
    errorBudgetMessage.hidden = true;

    cartMessage.textContent = "";

    displayBudget();
    displayCart();
    calculateTotal();

});


/* ==========================================
   9. START THE APPLICATION
========================================== */

// Restore saved information when the page loads.
loadSavedData();