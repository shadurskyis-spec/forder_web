// js/storage.js

// 1. Get the menu data from local storage
function getMenu() {
    const menu = localStorage.getItem('cafetirea_menu');
    return menu ? JSON.parse(menu) : {};
}

// 2. Save the menu data to local storage
function saveMenuData(menuData) {
    localStorage.setItem('cafetirea_menu', JSON.stringify(menuData));
}

// 3. Get all user orders from local storage
function getOrders() {
    const orders = localStorage.getItem('cafetirea_orders');
    return orders ? JSON.parse(orders) : [
        // Mock data so you can see it working immediately
        { id: 1, user: "User 1", day: "Monday", option: "1", timestamp: new Date().toLocaleTimeString() },
        { id: 2, user: "User 2", day: "Monday", option: "2", timestamp: new Date().toLocaleTimeString() }
    ];
}

// 4. Save orders data to local storage
function saveOrdersData(ordersData) {
    localStorage.setItem('cafetirea_orders', JSON.stringify(ordersData));
}