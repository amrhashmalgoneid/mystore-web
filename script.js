const products = [
    { id: 1, name: "فلتر زيت أصلي", category: "engine", price: 3500, img: "https://via.placeholder.com/250x180/1a1a1a/d4af37?text=Oil+Filter" },
    { id: 2, name: "طقم فحمات أمامي", category: "brakes", price: 18000, img: "https://via.placeholder.com/250x180/1a1a1a/d4af37?text=Brake+Pads" },
    { id: 3, name: "بطارية سيارة 70 أمبير", category: "electric", price: 42000, img: "https://via.placeholder.com/250x180/1a1a1a/d4af37?text=Car+Battery" },
    { id: 4, name: "طقم بواجي (4 قطع)", category: "engine", price: 12000, img: "https://via.placeholder.com/250x180/1a1a1a/d4af37?text=Spark+Plugs" },
    { id: 5, name: "هوبات مكابح رياضية", category: "brakes", price: 35000, img: "https://via.placeholder.com/250x180/1a1a1a/d4af37?text=Brake+Discs" },
    { id: 6, name: "دينمو شحن أصلي", category: "electric", price: 65000, img: "https://via.placeholder.com/250x180/1a1a1a/d4af37?text=Alternator" }
];

const productsGrid = document.getElementById("products-grid");

function renderProducts(filter = "all") {
    productsGrid.innerHTML = "";
    const filtered = filter === "all" ? products : products.filter(p => p.category === filter);
    filtered.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">${product.price.toLocaleString()} ريال</p>
            <button class="btn add-to-cart" onclick="addToCart(${product.id})">أضف للسلة</button>
        `;
        productsGrid.appendChild(card);
    });
}

renderProducts();
let cart = [];

const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderProducts(btn.dataset.category);
    });
});

function addToCart(id) {
    cart.push(products.find(p => p.id === id));
    updateCartUI();
}

function updateCartUI() {
    document.getElementById("cart-count").textContent = cart.length;
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement("li");
        li.innerHTML = `${item.name} - ${item.price.toLocaleString()} ريال <button onclick="removeFromCart(${index})">حذف</button>`;
        cartItems.appendChild(li);
    });

    document.getElementById("cart-total").textContent = total.toLocaleString();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

const cartModal = document.getElementById("cart-modal");
document.getElementById("cart-btn").addEventListener("click", () => cartModal.classList.remove("hidden"));
document.getElementById("close-cart").addEventListener("click", () => cartModal.classList.add("hidden"));
document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) return alert("السلة فارغة!");
    alert("تم استلام طلبك بنجاح! شكراً لتسوقك من MyStore.");
    cart = [];
    updateCartUI();
    cartModal.classList.add("hidden");
});