// Mock Data
const menuData = [
    {
        id: 1,
        title: "Truffle Burrata",
        category: "starters",
        price: 18.50,
        img: "https://images.unsplash.com/photo-1600335895229-6e75511ee923?auto=format&fit=crop&q=80&w=600",
        desc: "Creamy burrata cheese, fresh truffle shavings, heirloom tomatoes, and aged balsamic glaze.",
        popular: true
    },
    {
        id: 2,
        title: "Wagyu Beef Tartare",
        category: "starters",
        price: 24.00,
        img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600",
        desc: "Hand-cut Wagyu, quail egg yolk, capers, and house-made sourdough crisps.",
        popular: false
    },
    {
        id: 3,
        title: "Wild Mushroom Risotto",
        category: "mains",
        price: 32.00,
        img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=600",
        desc: "Arborio rice, seasonal wild mushrooms, 24-month aged Parmesan, and truffle oil.",
        popular: true
    },
    {
        id: 4,
        title: "Pan-Seared Scallops",
        category: "starters",
        price: 21.00,
        img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=600",
        desc: "Hokkaido scallops, pea purée, crispy pancetta, and lemon butter sauce.",
        popular: false
    },
    {
        id: 5,
        title: "Herb-Crusted Lamb Rack",
        category: "mains",
        price: 45.00,
        img: "https://images.unsplash.com/photo-1602861214819-f542472714c6?auto=format&fit=crop&q=80&w=600",
        desc: "Grass-fed lamb, pistachio crust, mint jus, and roasted root vegetables.",
        popular: true
    },
    {
        id: 6,
        title: "Lobster Thermidor",
        category: "specials",
        price: 65.00,
        img: "https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&q=80&w=600",
        desc: "Whole Atlantic lobster, cognac cream sauce, Gruyère cheese, and herb salad.",
        popular: true
    },
    {
        id: 7,
        title: "Valrhona Chocolate Lava",
        category: "desserts",
        price: 15.00,
        img: "https://images.unsplash.com/photo-1624353365286-3f8d62ffff51?auto=format&fit=crop&q=80&w=600",
        desc: "Warm molten center cake, Madagascar vanilla bean gelato, and raspberry coulis.",
        popular: true
    },
    {
        id: 8,
        title: "Yuzu Cheesecake",
        category: "desserts",
        price: 13.00,
        img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600",
        desc: "Light Japanese-style cheesecake, yuzu curd, and toasted coconut.",
        popular: false
    },
    {
        id: 9,
        title: "Signature Smoked Old Fashioned",
        category: "drinks",
        price: 19.00,
        img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600",
        desc: "Small-batch bourbon, maple syrup, bitters, smoked with cherry wood.",
        popular: true
    },
    {
        id: 10,
        title: "Hibiscus Rose Fizz",
        category: "drinks",
        price: 14.00,
        img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=600",
        desc: "Hibiscus tea infusion, rose water, fresh lime, and sparkling soda.",
        popular: false
    }
];

// Selectors
const menuGrid = document.getElementById('menu-grid');
const categoryButtons = document.querySelectorAll('.cat-item');
const searchInput = document.getElementById('search-input');
const cartToggle = document.getElementById('cart-toggle');
const cartDrawer = document.getElementById('cart-drawer');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const totalPriceElement = document.getElementById('total-price');
const navbar = document.getElementById('navbar');

let cart = [];

// Functions
function init() {
    renderMenu(menuData);
    setupEventListeners();
}

function renderMenu(items) {
    menuGrid.innerHTML = items.map(item => `
        <article class="menu-item" data-id="${item.id}">
            <div class="item-img">
                <img src="${item.img}" alt="${item.title}">
                ${item.popular ? '<span class="item-badge">Chef\'s Special</span>' : ''}
            </div>
            <div class="item-info">
                <div class="item-header">
                    <h3>${item.title}</h3>
                    <span class="price">$${item.price.toFixed(2)}</span>
                </div>
                <p>${item.desc}</p>
                <div class="item-footer">
                    <button class="add-btn" onclick="addToCart(${item.id})">
                        <i class="fa-solid fa-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        </article>
    `).join('');
}

function setupEventListeners() {
    // Scroll effect for Navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Category Filtering
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.dataset.category;
            if (category === 'all') {
                renderMenu(menuData);
            } else {
                const filtered = menuData.filter(item => item.category === category);
                renderMenu(filtered);
            }
        });
    });

    // Search Functionality
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = menuData.filter(item => 
            item.title.toLowerCase().includes(query) || 
            item.desc.toLowerCase().includes(query)
        );
        renderMenu(filtered);
    });

    // Cart Drawer Toggle
    cartToggle.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', toggleCart);
    overlay.addEventListener('click', toggleCart);
}

function toggleCart() {
    cartDrawer.classList.toggle('open');
    overlay.classList.toggle('active');
}

window.addToCart = function(id) {
    const item = menuData.find(i => i.id === id);
    cart.push(item);
    updateCartUI();
    
    // Quick animation for cart button
    cartToggle.style.transform = 'scale(1.2)';
    setTimeout(() => cartToggle.style.transform = 'scale(1)', 200);
};

function updateCartUI() {
    cartCount.innerText = cart.length;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your bag is empty</div>';
        totalPriceElement.innerText = '$0.00';
        return;
    }

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-img">
                <img src="${item.img}" alt="${item.title}">
            </div>
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <span class="cart-item-price">$${item.price.toFixed(2)}</span>
            </div>
            <button class="remove-item" onclick="removeFromCart(${index})" style="background:none; border:none; color:#ff4d4d; cursor:pointer;">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalPriceElement.innerText = `$${total.toFixed(2)}`;
}

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCartUI();
};

// Initialize the app
init();
