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