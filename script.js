/*
1. variables and product data

- Create an array of eight grocery products containing
- their IDs, names, and prices.

- Create variables for the selected product, quantity,
- user's budget, shopping cart, and cart total.

- Use Local Storage to save the budget and cart items.


2. dom element selection

Select the product buttons, quantity controls,
- budget input and buttons, cart container, cart message,
- total cost display, and Reset Data button.


3. startup and local storage

- When the page loads, check Local Storage for saved
- budget and cart information.

- Restore and display saved information when available.
- Otherwise, display the default budget and empty cart states.

- Calculate and display the cart total.


4. product selection and quantity

- Allow users to select a grocery product and display
- its name and quantity controls.

- Allow users to increase, decrease, or manually enter
- a quantity, ensuring the quantity is a valid number
- of at least 1.


5. budget tracker

- Read and validate the amount entered by the user.

- Save valid budgets to the application and Local Storage,
- display the budget amount, and show a success message.

- Display an error message for invalid amounts.

- Allow users to remove their saved budget and update
- the interface and Local Storage.


6. your cart

- Add the selected product and quantity to the cart.

- Update the quantity if the product already exists
- in the cart.

- Display cart items with their names, quantities,
- prices, subtotals, and individual Remove buttons.

- Allow users to remove items and update the cart.

- Display an empty cart message when no items remain.

- Save cart changes to Local Storage and display
- a confirmation message when an item is added.


7. Total

- Calculate the total by adding the subtotals of all
- products in the cart.

- Update the displayed total whenever items are
- added to or removed from the cart.


8. reset data

- Clear the saved budget and cart from Local Storage.

- Reset application variables, selected product,
- quantity, budget display, cart, and total.

- Hide the quantity controls and restore the
- original empty cart interface.


9. event listeners and errors

- Add event listeners to all product buttons,
- quantity controls, budget buttons, Add to Cart button,
- cart Remove buttons, and Reset Data button.

- Run the startup function when the page loads.

- Validate budget amounts, quantities, and product
- selection. Handle missing or invalid saved data.
*/