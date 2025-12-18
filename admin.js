// Показать вкладку
function showTab(tabName) {
    // Скрыть все вкладки
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Убрать активность у всех кнопок
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Показать нужную вкладку
    document.getElementById(tabName + '-tab').classList.add('active');
    event.target.classList.add('active');
    
    // Обновить данные
    if (tabName === 'orders') {
        loadOrders();
    } else if (tabName === 'bookings') {
        loadBookings();
    } else if (tabName === 'menu') {
        loadProductsAdmin();
    }
}

// Загрузить заказы
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const tbody = document.getElementById('orders-body');
    
    tbody.innerHTML = '';
    
    // Сортируем по дате (новые сверху)
    orders.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Показываем только последние 20 заказов
    const recentOrders = orders.slice(0, 20);
    
    recentOrders.forEach((order, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${order.date}</td>
            <td>${order.name}</td>
            <td>${order.phone}</td>
            <td>${order.total} ₽</td>
            <td>
                <span class="status status-${order.status}">
                    ${order.status}
                </span>
            </td>
            <td>
                <select onchange="updateOrderStatus(${index}, this.value)">
                    <option value="новый" ${order.status === 'новый' ? 'selected' : ''}>Новый</option>
                    <option value="готовится" ${order.status === 'готовится' ? 'selected' : ''}>Готовится</option>
                    <option value="готов" ${order.status === 'готов' ? 'selected' : ''}>Готов</option>
                    <option value="выдан" ${order.status === 'выдан' ? 'selected' : ''}>Выдан</option>
                </select>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Обновить статус заказа
function updateOrderStatus(index, newStatus) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    if (orders[index]) {
        orders[index].status = newStatus;
        localStorage.setItem('orders', JSON.stringify(orders));
        alert(`Статус заказа изменен на "${newStatus}"`);
        loadOrders();
    }
}

// Загрузить бронирования
function loadBookings() {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const tbody = document.getElementById('bookings-body');
    
    tbody.innerHTML = '';
    
    // Сортируем по дате
    bookings.sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time));
    
    bookings.forEach((booking, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${booking.date}</td>
            <td>${booking.time}</td>
            <td>${booking.name}</td>
            <td>${booking.phone}</td>
            <td>${booking.guests}</td>
            <td>
                <span class="status status-${booking.status}">
                    ${booking.status}
                </span>
            </td>
            <td>
                <select onchange="updateBookingStatus(${index}, this.value)">
                    <option value="ожидание" ${booking.status === 'ожидание' ? 'selected' : ''}>Ожидание</option>
                    <option value="подтверждено" ${booking.status === 'подтверждено' ? 'selected' : ''}>Подтверждено</option>
                    <option value="отменено" ${booking.status === 'отменено' ? 'selected' : ''}>Отменено</option>
                </select>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Обновить статус брони
function updateBookingStatus(index, newStatus) {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    
    if (bookings[index]) {
        bookings[index].status = newStatus;
        localStorage.setItem('bookings', JSON.stringify(bookings));
        alert(`Статус бронирования изменен на "${newStatus}"`);
        loadBookings();
    }
}

// Загрузить товары для админки
function loadProductsAdmin() {
    const container = document.getElementById('products-list');
    container.innerHTML = '<p>Функция управления меню в разработке...</p>';
}

// Добавить товар
function addProduct() {
    const name = prompt('Название товара:');
    const price = prompt('Цена:');
    const category = prompt('Категория (classic/seasonal/desserts):');
    
    if (name && price && category) {
        alert(`Товар "${name}" добавлен!`);
        // Здесь можно добавить логику сохранения товара
    }
}

// Загрузить при запуске
window.onload = function() {
    loadOrders();
};