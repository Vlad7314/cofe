// Данные товаров
const products = {
    classic: [
        {id: 1, name: "ЭСПРЕССО", price: 150, desc: "Крепкий черный кофе"},
        {id: 2, name: "КАПУЧИНО", price: 180, desc: "Кофе с молочной пенкой"},
        {id: 3, name: "ЛАТТЕ", price: 200, desc: "Нежный кофе с молоком"}
    ],
    seasonal: [
        {id: 4, name: "МАНДАРИНОВЫЙ РАФ", price: 240, desc: "Сезонный цитрусовый напиток"},
        {id: 5, name: "ТЫКВЕННЫЙ ЛАТТЕ", price: 230, desc: "Осенний хит"}
    ],
    desserts: [
        {id: 6, name: "КРУАССАН", price: 120, desc: "Свежая выпечка"},
        {id: 7, name: "ЧИЗКЕЙК", price: 280, desc: "Нежный десерт"},
        {id: 8, name: "ТИРАМИСУ", price: 250, desc: "Итальянский десерт"}
    ]
};

// Корзина (в localStorage)
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Загрузка при запуске
window.onload = function() {
    loadProducts('classic');
    updateCart();
    setupTodayDate();
};

// Показать товары
function showCategory(category) {
    // Активная вкладка
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    loadProducts(category);
}

// Загрузить товары
function loadProducts(category) {
    const container = document.getElementById('products');
    container.innerHTML = '';
    
    products[category].forEach(product => {
        const div = document.createElement('div');
        div.className = 'product';
        div.innerHTML = `
            <div>
                <strong>${product.name}</strong> - ${product.price} ₽
                <p style="color:#666; font-size:14px;">${product.desc}</p>
            </div>
            <button onclick="addToCart(${product.id}, '${category}')">+</button>
        `;
        container.appendChild(div);
    });
}

// Добавить в корзину
function addToCart(productId, category) {
    const product = products[category].find(p => p.id === productId);
    
    // Проверяем, есть ли уже в корзине
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }
    
    updateCart();
    alert(`${product.name} добавлен в корзину!`);
}

// Обновить корзину
function updateCart() {
    // Сохраняем в localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Обновляем счетчик
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = totalItems;
    document.getElementById('cart-items').textContent = totalItems;
    
    // Обновляем сумму
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-total').textContent = totalPrice;
}

// Показать окно заказа
function showOrder() {
    if (cart.length === 0) {
        alert('Корзина пуста!');
        return;
    }
    
    const modal = document.getElementById('order-modal');
    const itemsContainer = document.getElementById('order-items');
    const totalElement = document.getElementById('order-total');
    
    // Очищаем контейнер
    itemsContainer.innerHTML = '';
    
    // Добавляем товары
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'product';
        div.innerHTML = `
            <div>
                ${item.name} × ${item.quantity}
            </div>
            <div>${item.price * item.quantity} ₽</div>
        `;
        itemsContainer.appendChild(div);
    });
    
    // Обновляем сумму
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalElement.textContent = total;
    
    // Показываем модальное окно
    modal.style.display = 'block';
}

// Закрыть окно
function closeModal() {
    document.getElementById('order-modal').style.display = 'none';
}

// Очистить корзину
function clearCart() {
    if (confirm('Очистить корзину?')) {
        cart = [];
        updateCart();
        closeModal();
    }
}

// Отправить заказ
document.getElementById('order-form').onsubmit = function(e) {
    e.preventDefault();
    
    const name = document.getElementById('order-name').value;
    const phone = document.getElementById('order-phone').value;
    
    if (!name || !phone) {
        alert('Заполните все поля!');
        return;
    }
    
    // Сохраняем заказ в localStorage
    const order = {
        date: new Date().toLocaleString(),
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        name: name,
        phone: phone,
        status: 'новый'
    };
    
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Очищаем корзину
    cart = [];
    updateCart();
    
    alert(`Заказ оформлен! Сумма: ${order.total} ₽\nОжидайте звонка для подтверждения.`);
    closeModal();
};

// Бронирование
document.getElementById('booking-form').onsubmit = function(e) {
    e.preventDefault();
    
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    
    // Сохраняем бронь
    const booking = {
        date: date,
        time: time,
        guests: guests,
        name: name,
        phone: phone,
        status: 'ожидание'
    };
    
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    alert(`Столик забронирован на ${date} в ${time} для ${guests} гостей!`);
    
    // Очищаем форму
    this.reset();
    setupTodayDate();
};

// Установить сегодняшнюю дату
function setupTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').min = today;
    document.getElementById('date').value = today;
}

// Случайный кофе
function randomCoffee() {
    const allProducts = [...products.classic, ...products.seasonal, ...products.desserts];
    const random = allProducts[Math.floor(Math.random() * allProducts.length)];
    alert(`Рекомендуем: ${random.name}\n${random.desc}\nЦена: ${random.price} ₽`);
}

// Перейти к меню
function goToMenu() {
    document.getElementById('menu').scrollIntoView({behavior: 'smooth'});
}