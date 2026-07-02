let currentCategoryIdx = null;
let categories = [];

document.addEventListener("DOMContentLoaded", function () {
    const categoryTitle = document.getElementById('category-title');
    const productList = document.getElementById('productList');




    fetch('/home/getCategories')
        .then(res => res.json())
        .then(data => {
            categories = data;
            const sidebar = document.querySelector('.sidebar');
            sidebar.innerHTML = categories.map((cat, idx) =>
                `<div class="category" data-index="${idx}">${cat.name}</div>`
            ).join('');

            const categoryElements = document.querySelectorAll('.sidebar .category');
            categoryElements.forEach(function (el, idx) {
                el.addEventListener('click', function () {
                    categoryElements.forEach(e => e.classList.remove('active'));
                    el.classList.add('active');
                    currentCategoryIdx = idx;
                    categoryTitle.textContent = categories[idx].name;
                    renderProducts(idx);
                });
            });


            if (categoryElements.length > 0) {
                categoryElements[0].click();
            }
        });

    updateCartBadge();
});

document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
        updateCartBadge();
        if (currentCategoryIdx !== null) {
            renderProducts(currentCategoryIdx);
        }
    }
});

function renderProducts(categoryIdx) {
    const productList = document.getElementById('productList');
    fetch('/cart/getAll')
        .then(res => res.json())
        .then(cartItems => {
            const cartMap = {};
            cartItems.forEach(item => { cartMap[item.id] = item.quantity; });

            fetch(`/home/getProducts/${categoryIdx}`)
                .then(res => res.json())
                .then(products => {
                    let html = '';
                    products.forEach(function (product, productIdx) {
                        const prodId = product.id; // KORISTI PRAVI ID!
                        const qty = cartMap[prodId] || 0;
                        html += `
                        <div class="product" data-product-id="${prodId}">
                            <div class="product-image-wrapper" style="position:relative;">
                                <img src="${product.image}" alt="${product.name}" class="product-img">
                                ${qty > 0 ? `<span class="product-badge">${qty}</span>` : ''}
                                <button class="add-to-cart-btn" style="display:none;">
                                    <img src="/public/images/shopping-cart-371980_640.png" alt="Add to cart" class="cart-icon">
                                </button>
                            </div>
                            <div class="product-name">${product.name}</div>
                        </div>
                        `;
                    });
                    productList.innerHTML = html;


                    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
                    let lastShownBtn = null;

                    document.querySelectorAll('.product').forEach(function (productDiv) {
                        const imgWrapper = productDiv.querySelector('.product-image-wrapper');
                        const btn = productDiv.querySelector('.add-to-cart-btn');
                        const prodId = productDiv.getAttribute('data-product-id');

                        if (isTouchDevice) {
                            imgWrapper.addEventListener('click', function (e) {
                                document.querySelectorAll('.product').forEach(p => p.classList.remove('selected'));
                                productDiv.classList.add('selected');

                                if (btn.style.display === 'block') return;
                                if (lastShownBtn && lastShownBtn !== btn) {
                                    lastShownBtn.style.display = 'none';
                                }
                                btn.style.display = 'block';
                                lastShownBtn = btn;

                                e.stopPropagation();
                            });

                            document.body.addEventListener('click', function hideCartBtn(e) {
                                if (lastShownBtn && !e.target.closest('.product')) {
                                    lastShownBtn.style.display = 'none';
                                    lastShownBtn = null;
                                    document.querySelectorAll('.product').forEach(p => p.classList.remove('selected'));
                                }
                            }, { once: true });
                        } else {
                            imgWrapper.addEventListener('mouseenter', () => btn.style.display = 'block');
                            imgWrapper.addEventListener('mouseleave', () => btn.style.display = 'none');
                        }

                        btn.addEventListener('click', function (e) {
                            e.stopPropagation();
                            addToCart(prodId); // KORISTI PRAVI ID!
                            if (isTouchDevice) {
                                btn.style.display = 'none';
                                lastShownBtn = null;
                            }
                        });
                    });
                });
        });
}

function addToCart(productId) {
    fetch(`/cart/add/${productId}`, { method: 'POST' })
        .then(res => res.json())
        .then(() => {
            updateCartBadge();

            if (currentCategoryIdx !== null) {
                renderProducts(currentCategoryIdx);
            }
        });
}


function updateCartBadge() {
    const badge = document.getElementById('cart-count-badge');
    if (!badge) return;
    fetch('/cart/getAll')
        .then(res => res.json())
        .then(cartItems => {
            let total = 0;
            cartItems.forEach(item => total += item.quantity);
            if (total > 0) {
                badge.style.display = 'inline';
                badge.textContent = total;
            } else {
                badge.style.display = 'none';
            }
        });
}
