function renderCart() {
    fetch('/cart/getAll')
        .then(res => res.json())
        .then(cartItems => {
            const tbody = document.getElementById('cart-table-body');
            let html = '';
            if (cartItems.length === 0) {
                html = `<tr><td colspan="2" style="text-align:center;">Your cart is empty.</td></tr>`;
            } else {
                cartItems.forEach(item => {
                    html += `
                        <tr>
                            <td>
                                <img src="${item.image}" alt="${item.name}" style="width:40px; vertical-align:middle; margin-right:8px;">
                                ${item.name}
                            </td>
                            <td>
                                <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
                                <span class="cart-qty">${item.quantity}</span>
                                <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
                            </td>
                        </tr>
                    `;
                });
            }
            tbody.innerHTML = html;
            updateCartBadge();
        })
        .catch(err => {
            document.getElementById('cart-table-body').innerHTML = `<tr><td colspan="2">Error loading cart.</td></tr>`;
        });
}

function changeQty(id, delta) {
    const url = delta > 0 ? `/cart/add/${id}` : `/cart/remove/${id}`;
    fetch(url, { method: 'POST' })
        .then(res => res.json())
        .then(() => renderCart());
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

document.addEventListener('DOMContentLoaded', renderCart);
