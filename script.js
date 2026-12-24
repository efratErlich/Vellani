let cart = [];

function toggleCart() {
    document.getElementById('cart-drawer').classList.toggle('open');
    document.getElementById('cart-overlay').classList.toggle('open');
}

function addToCart(title, price) {
    const existingItem = cart.find(item => item.title === title);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ title, price, quantity: 1 });
    }
    updateCartUI();
    toggleCart(); // פתיחת הסל כדי להציג את הפריט שהתווסף
}

function removeFromCart(title) {
    cart = cart.filter(item => item.title !== title);
    updateCartUI();
}

function updateCartUI() {
    const itemsContainer = document.getElementById('cart-items-container');
    const cartCountEl = document.getElementById('cart-count');
    const totalPriceEl = document.getElementById('cart-total-price');

    let totalCount = 0;
    let totalPrice = 0;

    itemsContainer.innerHTML = '';

    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p class="empty-cart-msg">הסל שלך ריק כרגע.</p>';
    } else {
        cart.forEach(item => {
            totalCount += item.quantity;
            totalPrice += item.price * item.quantity;

            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <div>
                    <strong>${item.title}</strong><br>
                    <small>₪${item.price} x ${item.quantity}</small>
                </div>
                <button onclick="removeFromCart('${item.title}')" style="background:none; border:none; color:red; cursor:pointer;">הסר</button>
            `;
            itemsContainer.appendChild(itemEl);
        });
    }

    cartCountEl.textContent = totalCount;
    totalPriceEl.textContent = `₪${totalPrice}`;
}

function openCheckoutModal() {
    if (cart.length === 0) {
        alert('הסל שלך ריק! יש להוסיף מוצרים לפני מעבר לתשלום.');
        return;
    }
    
    let totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('modal-total-price').textContent = `₪${totalPrice}`;
    
    toggleCart(); // סגירת הסל הצף
    document.getElementById('checkout-modal').classList.add('open');
}

function closeCheckoutModal() {
    document.getElementById('checkout-modal').classList.remove('open');
}

function handleCheckout(event) {
    event.preventDefault();
    alert('תודה על הזמנתך! קיבלנו את פרטי ההזמנה וניצור עמך קשר בהקדם.');
    cart = [];
    updateCartUI();
    closeCheckoutModal();
}

function sortProducts() {
    const container = document.getElementById('products-container');
    if (!container) return;
    
    const products = Array.from(container.getElementsByClassName('product-card'));
    const sortValue = document.getElementById('sort-select').value;

    products.sort((a, b) => {
        const priceA = parseFloat(a.getAttribute('data-price'));
        const priceB = parseFloat(b.getAttribute('data-price'));
        const nameA = a.getAttribute('data-name');
        const nameB = b.getAttribute('data-name');
        const popA = parseInt(a.getAttribute('data-popularity'));
        const popB = parseInt(b.getAttribute('data-popularity'));

        if (sortValue === 'price-low') return priceA - priceB;
        if (sortValue === 'price-high') return priceB - priceA;
        if (sortValue === 'alphabet') return nameA.localeCompare(nameB, 'he');
        if (sortValue === 'popular') return popB - popA;
    });

    container.innerHTML = '';
    products.forEach(product => container.appendChild(product));
}

function filterByCategory(category) {
    const products = document.querySelectorAll('#products-container .product-card');
    const buttons = document.querySelectorAll('.category-filters .filter-btn');

    // עדכון כפתור פעיל
    buttons.forEach(btn => {
        if (btn.getAttribute('data-filter') === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // הצגה/הסתרה של מוצרים לפי התגית data-category
    products.forEach(product => {
        const productCategories = (product.getAttribute('data-category') || '').split(' ');
        if (category === 'all' || productCategories.includes(category)) {
            product.style.display = 'flex';
        } else {
            product.style.display = 'none';
        }
    });
}

// קריאת הקטגוריה מה-URL בטעינת עמוד הקטלוג
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('products-container')) {
        const params = new URLSearchParams(window.location.search);
        const cat = params.get('cat') || 'all';
        filterByCategory(cat);
    }
});