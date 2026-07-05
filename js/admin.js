// js/admin.js

// Executed when admin.html loads via body onload="initAdmin()"
function initAdmin() {
    console.log("Admin Panel Initialized.");
    renderOrders();
}

// Executed when clicking "Send menu to users" button
function saveMenu() {
    const day = document.getElementById('day').value;
    
    // Structure the menu object matching Option 1 and Option 2 inputs
    const menuData = getMenu(); // Get existing menu state
    
    menuData[day] = {
        option1: {
            breakfast: document.getElementById('o1b').value || "",
            lunch: document.getElementById('o1l').value || "",
            supper: document.getElementById('o1s').value || ""
        },
        option2: {
            breakfast: document.getElementById('o2b').value || "",
            lunch: document.getElementById('o2l').value || "",
            supper: document.getElementById('o2s').value || ""
        }
    };

    // Save using the global storage function
    saveMenuData(menuData);
    alert(`Menu for ${day} sent successfully!`);
}

// Fetches orders from storage.js and builds the HTML layout dynamically
function renderOrders() {
    const ordersContainer = document.getElementById('orders');
    if (!ordersContainer) return;

    const orders = getOrders(); // Calls the global function from storage.js
    
    if (orders.length === 0) {
        ordersContainer.innerHTML = "<p>No orders placed yet.</p>";
        return;
    }

    let html = '<table style="width:100%; border-collapse: collapse; margin-top: 10px;">';
    html += '<tr style="background-color: #f2f2f2;"><th style="padding:8px; border:1px solid #ddd;">User</th><th style="padding:8px; border:1px solid #ddd;">Day</th><th style="padding:8px; border:1px solid #ddd;">Choice</th></tr>';

    orders.forEach(order => {
        html += `<tr>
            <td style="padding:8px; border:1px solid #ddd;">${order.user}</td>
            <td style="padding:8px; border:1px solid #ddd;">${order.day}</td>
            <td style="padding:8px; border:1px solid #ddd;">Option ${order.option}</td>
        </tr>`;
    });

    html += '</table>';
    ordersContainer.innerHTML = html;
}

// Executed when clicking "← Back to Login"
function goBack() {
    window.location.href = 'index.html';
}