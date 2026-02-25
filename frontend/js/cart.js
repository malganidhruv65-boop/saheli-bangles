/**
 * CART.JS - Shopping Cart Page
 */

// Load cart
async function loadCart() {
    try {
        if (!isLoggedIn()) {
            showNotification('Please login to view cart', 'error');
            setTimeout(() => window.location.href = 'login.html', 1500);
            return;
        }

        const result = await getCart();
        displayCart(result.cart);
    } catch (error) {
        console.error('Error loading cart:', error);
        showNotification('Error loading cart', 'error');
    }
}

// Display cart
function displayCart(cart) {
    const container = document.getElementById('cartItemsContainer');

    if (!cart || cart.items.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <i class="fas fa-shopping-cart" style="font-size: 48px; color: #ccc; margin-bottom: 20px;"></i>
                <p style="font-size: 18px; color: #999;">Your cart is empty</p>
                <a href="products.html" class="btn btn-primary" style="margin-top: 20px;">Go Shopping</a>
            </div>
        `;
        document.getElementById('subtotal').textContent = '0';
        document.getElementById('tax').textContent = '0';
        document.getElementById('total').textContent = '0';
        return;
    }

    container.innerHTML = cart.items.map(item => `
        <div class="cart-item" data-item-id="${item._id}">
            <img src="${item.product?.images?.[0]?.url || 'https://via.placeholder.com/100x100?text=Product'}" 
                 alt="${item.product?.name}"
                 class="cart-item-image"
                 onerror="this.src='https://via.placeholder.com/100x100?text=Product'">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.product?.name}</div>
                <div class="cart-item-meta">
                    ${item.color ? `Color: ${item.color} | ` : ''}
                    ${item.size ? `Size: ${item.size}` : ''}
                </div>
                <div class="cart-item-price">₹${item.price}</div>
            </div>
            <div class="quantity-control">
                <button onclick="updateQuantity('${item._id}', ${item.quantity - 1})">−</button>
                <input type="number" value="${item.quantity}" min="1" disabled style="width: 40px; text-align: center; border: none; background: white;">
                <button onclick="updateQuantity('${item._id}', ${item.quantity + 1})">+</button>
            </div>
            <div style="text-align: right;">
                <div style="font-weight: 600;">₹${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-btn" onclick="removeItem('${item._id}')">Remove</button>
            </div>
        </div>
    `).join('');

    // Update summary
    updateCartSummary(cart);
}

// Update cart summary
function updateCartSummary(cart) {
    const subtotal = cart.summary?.subtotal || 0;
    const tax = cart.summary?.tax || 0;
    const discount = cart.summary?.discount || 0;
    const total = cart.summary?.total || 0;

    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('tax').textContent = tax.toFixed(2);
    document.getElementById('discount').textContent = discount.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
}

// Update quantity
async function updateQuantity(itemId, quantity) {
    if (quantity < 1) return;

    try {
        showLoader();
        const result = await updateCart(itemId, quantity);
        hideLoader();
        displayCart(result.cart);
        updateCartBadge();
    } catch (error) {
        hideLoader();
        showNotification('Error updating quantity', 'error');
    }
}

// Remove item
async function removeItem(itemId) {
    if (!confirm('Remove item from cart?')) return;

    try {
        showLoader();
        const result = await removeFromCart(itemId);
        hideLoader();
        displayCart(result.cart);
        updateCartBadge();
        showNotification('Item removed from cart', 'success');
    } catch (error) {
        hideLoader();
        showNotification('Error removing item', 'error');
    }
}

// Apply coupon
async function applyCoupon() {
    const code = document.getElementById('couponCode').value;
    if (!code) {
        showNotification('Please enter a coupon code', 'error');
        return;
    }

    try {
        const result = await applyCoupon(code);
        loadCart();
        showNotification(result.message, 'success');
    } catch (error) {
        showNotification('Invalid coupon code', 'error');
    }
}

// Proceed to checkout
function proceedToCheckout() {
    if (!isLoggedIn()) {
        showNotification('Please login to checkout', 'error');
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
    }

    const cart = document.getElementById('cartItemsContainer').innerHTML;
    if (cart.includes('empty')) {
        showNotification('Your cart is empty', 'error');
        return;
    }

    window.location.href = 'checkout.html';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
});
