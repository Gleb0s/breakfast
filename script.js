    const BOT_TOKEN = '7793540831:AAGNg4S6tTWh7TYSZWyePlO-6G2YQ2hiHFg';
    const CHAT_ID = '854025432';

    const menu = [
    {
        id: 1,
        name: 'Сырники из творога',
        type: 'food',
        desc: 'Нежные домашние сырники из фермерского творога. Золотистая корочка, мягкая середина. Подаются со сметаной и вареньем.',
        img: 'images/sirniki.jpeg',
    },
    {
        id: 2,
        name: 'Воздушный омлет',
        type: 'food',
        desc: 'Классический французский омлет — очень нежный. Яйца, сливочное масло, щепотка любви и тертый пармезан сверху.',
        img: 'images/omlet.jpeg',
    },
    {
        id: 3,
        name: 'Творожная запеканка',
        type: 'food',
        desc: 'Воздушная запеканка из мягкого творога. Чуть сладкая, ванильная, с нежной корочкой сверху.',
        img: 'images/zapekanka.jpeg',
    },
    {
        id: 4,
        name: 'Тост с гуакамоле',
        type: 'food',
        desc: 'Хрустящий тост с намазкой из спелого авокадо заправленного лимонным соком, украшенный томатами и луком для хруста. Завтрак как в ресторане.',
        img: 'images/tost.jpeg',
    },
    {
        id: 5,
        name: 'Овсянка с ягодами',
        type: 'food',
        desc: 'Медленно сваренная овсяная каша на молоке со свежими сезонными ягодами, мёдом и щепоткой корицы.',
        img: 'images/kasha.jpeg',
    },
    {
        id: 6,
        name: 'Кофе',
        type: 'drink',
        desc: 'Свежесваренный кофе. Скажи как любишь — эспрессо, капучино, американо с молоком или без.',
        img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=80'
    },
    {
        id: 7,
        name: 'Чай',
        type: 'drink',
        desc: 'Листовой чай — чёрный, зелёный или травяной. С мёдом, лимоном или просто так.',
        img: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80'
    },
    {
        id: 8,
        name: 'Апельсиновый сок',
        type: 'drink',
        desc: 'Свежевыжатый апельсиновый сок. Только апельсины, никакого пакета.',
        img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80'
    }
    ];

    // Корзина: { id, name, comment }
    let cart = [];
    // Какое блюдо сейчас открыто в попапе
    let currentDishId = null;

    /* ============================
    РЕНДЕР МЕНЮ
    ============================ */
    function renderMenu() {
    const foodGrid  = document.getElementById('food-grid');
    const drinkGrid = document.getElementById('drinks-grid');

    menu.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.id = `card-${item.id}`;
    card.onclick = () => openDishPopup(item.id);

    card.innerHTML = `
                    <div class="card-img-wrap">
                        <img src="${item.img}" class="card-img" alt="${item.name}" loading="lazy">
                        <div class="card-badge" id="badge-${item.id}">В заказе</div>
                    </div>
                    <div class="card-info">
                        <div class="card-title">${item.name}</div>
                        <div class="card-desc-preview">${item.desc}</div>
                        <div class="card-tap-hint">Нажми чтобы выбрать →</div>
                    </div>
                `;

    if (item.type === 'food') foodGrid.appendChild(card);
    else drinkGrid.appendChild(card);

    // Появление карточек по очереди
    setTimeout(() => {
    card.classList.add('visible');
}, 100 + index * 80);
});

    // Заголовки секций тоже появляются
    setTimeout(() => {
    document.getElementById('food-title').style.opacity = 1;
    document.getElementById('drinks-title').style.opacity = 1;
}, 200);
}

    /* ============================
    ПОПАП БЛЮДА
    ============================ */
    function openDishPopup(id) {
    const item = menu.find(i => i.id === id);
    currentDishId = id;

    document.getElementById('popup-img').src    = item.img;
    document.getElementById('popup-title').textContent = item.name;
    document.getElementById('popup-desc').textContent  = item.desc;
    document.getElementById('popup-comment').value = '';

    // Проверяем — уже в корзине?
    const inCart = cart.find(c => c.id === id);
    const btn = document.getElementById('popup-add-btn');
    if (inCart) {
    btn.textContent = '✓ Уже в заказе';
    btn.classList.add('in-cart');
    if (inCart.comment) {
    document.getElementById('popup-comment').value = inCart.comment;
}
} else {
    btn.textContent = 'Добавить в заказ';
    btn.classList.remove('in-cart');
}

    document.getElementById('dish-overlay').classList.add('active');
    document.getElementById('dish-popup').classList.add('active');
    document.body.style.overflow = 'hidden';
}

    function closeDishPopup() {
    document.getElementById('dish-overlay').classList.remove('active');
    document.getElementById('dish-popup').classList.remove('active');
    document.body.style.overflow = '';
    currentDishId = null;
}

    function addFromPopup() {
    if (!currentDishId) return;

    const item    = menu.find(i => i.id === currentDishId);
    const comment = document.getElementById('popup-comment').value.trim();
    const inCart  = cart.findIndex(c => c.id === currentDishId);

    if (inCart > -1) {
    // Обновляем комментарий если уже в корзине
    cart[inCart].comment = comment;
} else {
    cart.push({ id: item.id, name: item.name, comment });
}

    // Бейдж на карточке
    document.getElementById(`badge-${item.id}`).classList.add('visible');

    updateCartBtn();
    closeDishPopup();
}

    /* ============================
    КОРЗИНА
    ============================ */
    function updateCartBtn() {
    const btn   = document.getElementById('cart-float');
    const count = document.getElementById('cart-count');
    count.textContent = cart.length;

    if (cart.length > 0) btn.classList.add('visible');
    else btn.classList.remove('visible');
}

    function openCart() {
    renderCartItems();
    document.getElementById('overlay').classList.add('active');
    document.getElementById('modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

    function closeCart() {
    document.getElementById('overlay').classList.remove('active');
    document.getElementById('modal').classList.remove('active');
    document.body.style.overflow = '';

    setTimeout(() => {
    document.getElementById('cart-content').style.display = 'block';
    document.getElementById('success-content').style.display = 'none';
}, 450);
}

    function renderCartItems() {
    const list = document.getElementById('cart-items-list');
    list.innerHTML = '';

    if (cart.length === 0) {
    list.innerHTML = '<div class="empty-cart">Пока ничего не выбрано</div>';
    return;
}

    cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
                    <div class="cart-item-top">
                        <div class="cart-item-name">${item.name}</div>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">×</button>
                    </div>
                    ${item.comment ? `<div class="cart-item-comment">💬 ${item.comment}</div>` : ''}
                `;
    list.appendChild(div);
});

    const subtitle = document.getElementById('cart-subtitle');
    subtitle.textContent = cart.length === 1
    ? '1 позиция — Глеб уже ждёт'
    : `${cart.length} позиции — Глеб уже ждёт`;
}

    function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    document.getElementById(`badge-${id}`).classList.remove('visible');
    renderCartItems();
    updateCartBtn();
    if (cart.length === 0) closeCart();
}

    /* ============================
    ОТПРАВКА В TELEGRAM
    ============================ */
    function sendOrder() {
    if (cart.length === 0) return;

    const btn = document.querySelector('.submit-btn');
    btn.textContent = 'Отправляю...';
    btn.style.opacity = '0.7';

    const itemsText = cart.map(item => {
    let line = `— ${item.name}`;
    if (item.comment) line += `\n  💬 ${item.comment}`;
    return line;
}).join('\n');

    const now = new Date();
    const time = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

    const message = `
🌅 <b>Новый заказ на завтрак!</b>
🕐 <b>Время:</b> ${time}

<b>Состав заказа:</b>
${itemsText}
            `.trim();

    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
    chat_id: CHAT_ID,
    text: message,
    parse_mode: 'HTML'
})
})
    .then(res => {
    if (res.ok) {
    // Очистка
    cart.forEach(item => {
    document.getElementById(`badge-${item.id}`).classList.remove('visible');
});
    cart = [];
    updateCartBtn();

    document.getElementById('cart-content').style.display = 'none';
    document.getElementById('success-content').style.display = 'block';
} else {
    alert('Ошибка. Проверь токен и Chat ID!');
    btn.textContent = 'Отправить заказ 🤍';
    btn.style.opacity = '1';
}
})
    .catch(() => {
    alert('Ошибка сети');
    btn.textContent = 'Отправить заказ 🤍';
    btn.style.opacity = '1';
});
}

    // Запуск
    renderMenu();