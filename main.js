// لیستا مۆبایلان (تو دێ شێی ب کەیفا خۆ زێدە بکەی)
const phones = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        brand: "Apple",
        specs: "256GB • پاتری 98% • بێ کێشە",
        price: 1050,
        status: "کارئینای",
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "iPhone 16 Pro",
        brand: "Apple",
        specs: "128GB • نوی د کارتۆنێ دا",
        price: 1120,
        status: "نوی",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Samsung S24 Ultra",
        brand: "Samsung",
        specs: "512GB • رەنگێ تیتانیۆم",
        price: 980,
        status: "نوی",
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Xiaomi 14 Ultra",
        brand: "Xiaomi",
        specs: "512GB • کامیرە لایکا",
        price: 850,
        status: "نوی",
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80"
    }
];

let cart = [];

const phoneGrid = document.getElementById("phone-grid");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

// نیشاندانا مۆبایلان ل سەر شاشێ
function displayPhones(brand = "all") {
    phoneGrid.innerHTML = "";
    const filtered = brand === "all" ? phones : phones.filter(p => p.brand === brand);

    filtered.forEach(phone => {
        const card = document.createElement("div");
        card.className = "phone-card";
        card.innerHTML = `
            <img src="${phone.image}" alt="${phone.name}" class="phone-img">
            <div class="phone-info">
                <span class="phone-badge">${phone.status}</span>
                <h4>${phone.name}</h4>
                <p class="phone-specs">${phone.specs}</p>
                <div class="phone-footer">
                    <span class="price">$${phone.price}</span>
                    <button class="add-btn" onclick="addToCart(${phone.id})">زێدەکرن +</button>
                </div>
            </div>
        `;
        phoneGrid.appendChild(card);
    });
}

// زێدەکرن بۆ ناڤ سەبەتێ
function addToCart(id) {
    const phone = phones.find(p => p.id === id);
    if (phone) {
        cart.push(phone);
        updateCartUI();
    }
}

// ژێبرن ژ سەبەتێ
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// نویکرنا دیمەنێ سەبەتێ
function updateCartUI() {
    cartCount.textContent = cart.length;
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="color:#a0a0ab; text-align:center;">سەبەتە یا ڤاڵایە</p>`;
        cartTotal.textContent = "$0";
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <div>
                <strong>${item.name}</strong><br>
                <span style="color:#d4af37;">$${item.price}</span>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${index})">ژێبرن</button>
        `;
        cartItemsContainer.appendChild(div);
    });

    cartTotal.textContent = `$${total}`;
}

// کارێ فلتەران
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".filter-btn.active").classList.remove("active");
        btn.classList.add("active");
        displayPhones(btn.dataset.brand);
    });
});

// ڤەکرن و گرتنا سەبەتێ
cartBtn.addEventListener("click", () => cartModal.classList.remove("hidden"));
closeCart.addEventListener("click", () => cartModal.classList.add("hidden"));

// تمامکرنا داخوازیێ
checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("تکایە ل پێشیێ مۆبایلەکێ بکە د ناڤ سەبەتێ دا!");
        return;
    }
    alert("داخوازیا تە ب سەرکەفتیانە هاتە تۆمارکرن! سوپاس بۆ کڕینا تە.");
    cart = [];
    updateCartUI();
    cartModal.classList.add("hidden");
});

// دەستپێکرن
displayPhones();
updateCartUI();
