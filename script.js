// BANCO DE DADOS DE PRODUTOS SIMULADO
const products = [
    { id: 1, name: "Processador Intel Core i7-13700K", price: 2499.90, oldPrice: 2999.90, img: "https://picsum.photos" },
    { id: 2, name: "Placa de Vídeo RTX 4070 Ti Super", price: 5499.00, oldPrice: 6200.00, img: "https://picsum.photos" },
    { id: 3, name: "Memória RAM DDR5 32GB (2x16GB) 6000MHz", price: 899.90, oldPrice: 1100.00, img: "https://picsum.photos" },
    { id: 4, name: "SSD M.2 NVMe 1TB Kingston Fury", price: 450.00, oldPrice: 580.00, img: "https://picsum.photos" },
    { id: 5, name: "Teclado Mecânico RGB Switch Blue", price: 299.90, oldPrice: 399.90, img: "https://picsum.photos" },
    { id: 6, name: "Mouse Gamer 16000 DPI Sem Fio", price: 349.90, oldPrice: 450.00, img: "https://picsum.photos" },
    { id: 7, name: "Monitor Gamer 27' Curvo 165Hz 1ms", price: 1299.00, oldPrice: 1699.00, img: "https://picsum.photos" },
    { id: 8, name: "Headset Gamer Som Surround 7.1", price: 199.90, oldPrice: 280.00, img: "https://picsum.photos" }
];

let cart = [];

// RENDERIZAR PRODUTOS NA TELA
function displayProducts(productsList) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    productsList.forEach(product => {
        grid.innerHTML += `
            <div class="product-card">
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <div class="old-price">R$ ${product.oldPrice.toFixed(2)}</div>
                <div class="price">R$ ${product.price.toFixed(2)}</div>
                <button class="buy-btn" onclick="addToCart(${product.id})">COMPRAR</button>
            </div>
        `;
    });
}

// BUSCA DE PRODUTOS
function searchProduct() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(term));
    displayProducts(filtered);
}

// SISTEMA DE CARRINHO
function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('open');
}

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById('cartCount').innerText = cart.length;

    const cartItemsContainer = document.getElementById('cartItems');
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Seu carrinho está vazio.</p>';
        document.getElementById('cartTotal').innerText = 'R$ 0,00';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${item.name.substring(0, 20)}...</h4>
                    <small>R$ ${item.price.toFixed(2)}</small>
                </div>
                <button onclick="removeFromCart(${index})" style="background:none; border:none; cursor:pointer;">🗑️</button>
            </div>
        `;
    });

    document.getElementById('cartTotal').innerText = `R$ ${total.toFixed(2)}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function checkout() {
    if (cart.length === 0) return alert('Seu carrinho está vazio!');
    alert('Compra simulada com sucesso! Obrigado por comprar na Só Eletrônicos.');
    cart = [];
    updateCartUI();
    toggleCart();
}

// BANNER ROTATIVO (SLIDESHOW)
let currentSlide = 0;
function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

// CRONÔMETRO DE OFERTAS
function startCountdown() {
    let time = 3600 * 4; // 4 horas de promoção simulada
    setInterval(() => {
        if (time <= 0) return;
        time--;
        let hours = Math.floor(time / 3600).toString().padStart(2, '0');
        let minutes = Math.floor((time % 3600) / 60).toString().padStart(2, '0');
        let seconds = (time % 60).toString().padStart(2, '0');
        document.getElementById('timer').innerText = `${hours}:${minutes}:${seconds}`;
    }, 1000);
}

// INICIALIZAÇÃO DO SITE
window.onload = () => {
    displayProducts(products);
    startCountdown();
    // Troca automática de banner a cada 5 segundos
    setInterval(() => changeSlide(1), 5000);
};
