// js/order.js

// Executed when order.html loads via body onload="initOrder()"
function initOrder() {
    console.log("Order Page Initialized.");
    
    // 1. Populate the day dropdown dynamically
    const daySelect = document.getElementById('day');
    if (daySelect) {
        const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
        daySelect.innerHTML = days.map(day => `<option value="${day}">${day}</option>`).join('');
    }

    // 2. Render the menu for the initially selected day
    renderMenu();
}

// Executed whenever the day dropdown changes or when initialized
function renderMenu() {
    const menuContainer = document.getElementById('menu');
    const day = document.getElementById('day').value;
    
    if (!menuContainer) return;

    // Calls the global function from storage.js
    const menuData = getMenu(); 
    const dayMenu = menuData[day];

    if (!dayMenu) {
        menuContainer.innerHTML = `<p>No menu posted for ${day} yet.</p>`;
        return;
    }

    // Display what is available for Option 1 and Option 2
    menuContainer.innerHTML = `
        <h3>Today's Menu Options</h3>
        <div style="margin-bottom: 15px;">
            <strong>Option 1:</strong><br>
            • Breakfast: ${dayMenu.option1.breakfast || 'N/A'}<br>
            • Lunch: ${dayMenu.option1.lunch || 'N/A'}<br>
            • Supper: ${dayMenu.option1.supper || 'N/A'}
        </div>
        <div>
            <strong>Option 2:</strong><br>
            • Breakfast: ${dayMenu.option2.breakfast || 'N/A'}<br>
            • Lunch: ${dayMenu.option2.lunch || 'N/A'}<br>
            • Supper: ${dayMenu.option2.supper || 'N/A'}
        </div>
    `;
}

// Executed when clicking the "SAVE" order button
function saveOrder() {
    const day = document.getElementById('day').value;
    const option = document.getElementById('option').value;
    const statusText = document.getElementById('status');

    // Calls global function from storage.js to fetch current orders
    const currentOrders = getOrders();

    // Create a new order object
    const newOrder = {
        id: Date.now(),
        user: "Current User", // Replace with actual logged-in user logic if available
        day: day,
        option: option,
        timestamp: new Date().toLocaleTimeString()
    };

    currentOrders.push(newOrder);

    // Save back using your global storage function
    saveOrdersData(currentOrders);

    if (statusText) {
        statusText.style.color = "green";
        statusText.innerText = `Order saved successfully for ${day} (Option ${option})!`;
    }
}

// Executed when clicking "Logout"
function logout() {
    // Clear any auth data if necessary
    window.location.href = 'index.html';
}