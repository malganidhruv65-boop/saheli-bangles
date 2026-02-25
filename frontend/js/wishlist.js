/**
 * WISHLIST.JS - Wishlist Page
 */

// Load wishlist
async function loadWishlist() {
    try {
        if (!isLoggedIn()) {
            showNotification('Please login to view wishlist', 'error');
            setTimeout(() => window.location.href = 'login.html', 1500);
            return;
        }

        const result = await getWishlist();
        displayWishlist(result.wishlist);
    } catch (error) {
        console.error('Error loading wishlist:', error);
        showNotification('Error loading wishlist', 'error');
    }
}

// Display wishlist
function displayWishlist(wishlist) {
    const container = document.getElementById('wishlistItems');

    if (!wishlist || wishlist.items.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px; grid-column: 1/-1;">
                <i class="fas fa-heart" style="font-size: 48px; color: #ccc; margin-bottom: 20px;"></i>
                <p style="font-size: 18px; color: #999;">Your wishlist is empty</p>
                <a href="products.html" class="btn btn-primary" style="margin-top: 20px;">Continue Shopping</a>
            </div>
        `;
        return;
    }

    container.innerHTML = wishlist.items.map(item => {
        const product = item.product;
        if (!product) return '';

        return `
            <div class="product-card" data-product-id="${product._id}">
                <div class="product-image">
                    <img src="${product.images?.[0]?.url || 'https://via.placeholder.com/250x250?text=Product'}" 
                         alt="${product.name}"
                         onerror="this.src='https://via.placeholder.com/250x250?text=Product'">
                    <button class="wishlist-btn" style="opacity: 1;" onclick="removeWishlistItem('${item._id}')" title="Remove">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
                <div class="product-body">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        <span class="stars">${getStars(product.ratings?.average || 0)}</span>
                        <span>${(product.ratings?.average || 0).toFixed(1)} (${product.ratings?.count || 0})</span>
                    </div>
                    <div class="product-price">
                        <span class="price">₹${product.price}</span>
                        ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                    </div>
                    <div class="product-actions">
                        <button class="btn add-to-cart" onclick="addProductToCart('${product._id}')">
                            <i class="fas fa-shopping-cart"></i> Add
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Remove from wishlist
async function removeWishlistItem(itemId) {
    try {
        await removeFromWishlist(itemId);
        showNotification('Removed from wishlist', 'success');
        loadWishlist();
        updateWishlistBadge();
    } catch (error) {
        showNotification('Error removing from wishlist', 'error');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadWishlist();
});
