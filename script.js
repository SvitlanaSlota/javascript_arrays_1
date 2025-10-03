// Global shopping list variable
let shoppingList = [
    {
        name: "Milk",
        quantity: 2,
        isPurchased: false,
        price: 35.50,
        sum: 71.00
    },
    {
        name: "Bread",
        quantity: 1,
        isPurchased: false,
        price: 25.00,
        sum: 25.00
    },
    {
        name: "Eggs",
        quantity: 10,
        isPurchased: true,
        price: 4.50,
        sum: 45.00
    }
];

// Helper to set output messages
function setOutputMessage(message, isError = false) {
    const output = document.getElementById('message-output');
    output.innerText = message;
    output.style.color = isError ? 'red' : 'green';
    console.log(message);
}

// =======================================================
// 1. Display and Sort List Function
// =======================================================

/**
 * Sorts the list (non-purchased first) and renders it to the HTML.
 */
function displayShoppingList() {
    const listContainer = document.getElementById('shopping-list-output');
    if (!listContainer) return;

    // Sort: non-purchased (false) < purchased (true)
    const sortedList = [...shoppingList].sort((a, b) => a.isPurchased - b.isPurchased);

    let html = '';
    let totalCost = 0;

    sortedList.forEach(item => {
        const statusText = item.isPurchased ? 'Purchased ✅' : 'Not Purchased ❌';
        const className = item.isPurchased ? 'purchased' : 'not-purchased';
        totalCost += item.sum;

        html += `
            <div class="product-item ${className}">
                <div class="product-details">
                    <span class="product-name">${item.name}</span>
                    <p>${item.quantity} pcs. x ${item.price.toFixed(2)} UAH</p>
                </div>
                <div class="status">
                    <div>${statusText}</div>
                    <strong>${item.sum.toFixed(2)} UAH</strong>
                </div>
            </div>
        `;
    });
    
    // Add Total Summary
    html += `<div class="product-item" style="font-size: 1.2em; border-top: 2px solid #333;">
                <strong>TOTAL:</strong>
                <strong>${totalCost.toFixed(2)} UAH</strong>
            </div>`;


    listContainer.innerHTML = html;
}

// =======================================================
// 2. Add/Update Product Function
// =======================================================

/**
 * Adds a new product or updates the quantity/sum of an existing one.
 */
function addOrUpdateProduct(name, quantity, price) {
    const normalizedName = name.trim();
    
    // Find the index of the existing product (case-insensitive)
    const existingIndex = shoppingList.findIndex(item => 
        item.name.toLowerCase() === normalizedName.toLowerCase()
    );

    if (existingIndex !== -1) {
        // Product exists: Increase quantity and update sum
        const existingItem = shoppingList[existingIndex];
        
        // Create a new updated item object (to avoid direct mutation if possible)
        const updatedItem = {
            ...existingItem,
            quantity: existingItem.quantity + quantity,
            // Price is taken from the existing item to maintain consistency, or use the new one if required.
            // Here we assume price remains the old one unless the logic is complex.
            // Using the current price for calculation:
            sum: (existingItem.quantity + quantity) * existingItem.price, 
        };

        // Create a new array with the updated item
        shoppingList = shoppingList.map((item, index) => 
            index === existingIndex ? updatedItem : item
        );
        
        setOutputMessage(`Updated "${existingItem.name}". New quantity: ${updatedItem.quantity}.`, false);
        
    } else {
        // Product is new: Add to the list
        const newItem = {
            name: normalizedName,
            quantity: quantity,
            isPurchased: false,
            price: price,
            sum: quantity * price
        };
        shoppingList = [...shoppingList, newItem];
        setOutputMessage(`Added new product: "${normalizedName}".`, false);
    }
    
    displayShoppingList();
}


// =======================================================
// 3. Remove Product Function (Creates a new array)
// =======================================================

/**
 * Removes a product by creating a new array without the specified item.
 */
function removeProduct(name) {
    const normalizedName = name.trim();
    const initialLength = shoppingList.length;

    // Create a new array, excluding the item that matches the name
    shoppingList = shoppingList.filter(item => 
        item.name.toLowerCase() !== normalizedName.toLowerCase()
    );

    if (shoppingList.length < initialLength) {
        setOutputMessage(`Successfully removed "${normalizedName}" from the list.`, false);
    } else {
        setOutputMessage(`Product "${normalizedName}" not found in the list.`, true);
    }

    displayShoppingList();
}


// =======================================================
// Event Handlers
// =======================================================

function handleAddUpdate() {
    const nameInput = document.getElementById('add-name-input');
    const quantityInput = document.getElementById('add-quantity-input');
    const priceInput = document.getElementById('add-price-input');
    
    const name = nameInput.value;
    const quantity = Number(quantityInput.value);
    const price = Number(priceInput.value);

    if (!name || quantity <= 0 || price <= 0 || isNaN(quantity) || isNaN(price)) {
        setOutputMessage("Error: Please enter a valid name, quantity (>0), and unit price (>0).", true);
        return;
    }
    
    addOrUpdateProduct(name, quantity, price);
    
    // Clear inputs (optional)
    nameInput.value = '';
    quantityInput.value = 1;
    priceInput.value = '';
}

function handleRemove() {
    const nameInput = document.getElementById('remove-name-input');
    const name = nameInput.value;
    
    if (!name) {
        setOutputMessage("Error: Please enter the name of the product to remove.", true);
        return;
    }

    removeProduct(name);
    nameInput.value = '';
}

// Initial load of the list
document.addEventListener('DOMContentLoaded', displayShoppingList);