/**
 * API Functions
 * Centralized API calls
 */

const API_URL = 'http://localhost:5000/api';
const token = localStorage.getItem('token');

/**
 * Fetch with token
 */
async function fetchAPI(endpoint, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, options);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'API Error');
        }

        return result;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

/**
 * AUTH ENDPOINTS
 */

// Register
async function register(userData) {
    return fetchAPI('/auth/register', 'POST', userData);
}

// Login
async function login(email, password) {
    return fetchAPI('/auth/login', 'POST', { email, password });
}

// Get current user
async function getMe() {
    return fetchAPI('/auth/me', 'GET');
}

// Logout
async function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

/**
 * PRODUCT ENDPOINTS
 */

// Get all products with filtering
async function getProducts(filters = {}) {
    const params = new URLSearchParams(filters).toString();
    return fetchAPI(`/products?${params}`, 'GET');
}

// Get single product
async function getProduct(id) {
    return fetchAPI(`/products/${id}`, 'GET');
}

// Get featured products
async function getFeaturedProducts() {
    return fetchAPI('/products/featured', 'GET');
}

// Get new arrivals
async function getNewArrivals() {
    return fetchAPI('/products/new-arrivals', 'GET');
}

// Get bestsellers
async function getBestsellers() {
    return fetchAPI('/products/bestsellers', 'GET');
}

// Get categories
async function getCategories() {
    return fetchAPI('/products/categories', 'GET');
}

// Get price range
async function getPriceRange() {
    return fetchAPI('/products/price-range', 'GET');
}

// Search products
async function searchProducts(query, page = 1) {
    return fetchAPI(`/products/search?q=${query}&page=${page}`, 'GET');
}

/**
 * CART ENDPOINTS
 */

// Get cart
async function getCart() {
    return fetchAPI('/cart', 'GET');
}

// Add to cart
async function addToCart(productId, quantity = 1, size = '', color = '') {
    return fetchAPI('/cart/add', 'POST', {
        productId,
        quantity,
        size,
        color
    });
}

// Update cart
async function updateCart(itemId, quantity) {
    return fetchAPI('/cart/update', 'PUT', {
        itemId,
        quantity
    });
}

// Remove from cart
async function removeFromCart(itemId) {
    return fetchAPI(`/cart/remove/${itemId}`, 'DELETE');
}

// Clear cart
async function clearCart() {
    return fetchAPI('/cart/clear', 'DELETE');
}

// Apply coupon
async function applyCoupon(code) {
    return fetchAPI('/cart/coupon', 'POST', { couponCode: code });
}

/**
 * ORDER ENDPOINTS
 */

// Create order
async function createOrder(orderData) {
    return fetchAPI('/orders/create', 'POST', orderData);
}

// Get orders
async function getOrders(filters = {}) {
    const params = new URLSearchParams(filters).toString();
    return fetchAPI(`/orders?${params}`, 'GET');
}

// Get order by ID
async function getOrder(orderId) {
    return fetchAPI(`/orders/${orderId}`, 'GET');
}

// Cancel order
async function cancelOrder(orderId, reason) {
    return fetchAPI(`/orders/${orderId}/cancel`, 'POST', { reason });
}

/**
 * REVIEW ENDPOINTS
 */

// Add review
async function addReview(reviewData) {
    return fetchAPI('/reviews/add', 'POST', reviewData);
}

// Get product reviews
async function getProductReviews(productId, page = 1) {
    return fetchAPI(`/reviews/product/${productId}?page=${page}`, 'GET');
}

// Get rating summary
async function getRatingSummary(productId) {
    return fetchAPI(`/reviews/rating-summary/${productId}`, 'GET');
}

/**
 * USER ENDPOINTS
 */

// Get profile
async function getProfile() {
    return fetchAPI('/user/profile', 'GET');
}

// Update profile
async function updateProfile(userData) {
    return fetchAPI('/user/profile', 'PUT', userData);
}

// Get wishlist
async function getWishlist() {
    return fetchAPI('/user/wishlist', 'GET');
}

// Add to wishlist
async function addToWishlist(productId, note = '') {
    return fetchAPI('/user/wishlist/add', 'POST', {
        productId,
        note
    });
}

// Remove from wishlist
async function removeFromWishlist(itemId) {
    return fetchAPI(`/user/wishlist/${itemId}`, 'DELETE');
}

// Add address
async function addAddress(addressData) {
    return fetchAPI('/user/address/add', 'POST', addressData);
}

// Update address
async function updateAddress(addressId, addressData) {
    return fetchAPI(`/user/address/${addressId}`, 'PUT', addressData);
}

/**
 * Utility Functions
 */

// Format price
function formatPrice(price) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(price);
}

// Get star rating HTML
function getStarRating(rating, count) {
    const stars = Math.floor(rating);
    const decimal = rating - stars;

    let starHTML = '';
    for (let i = 0; i < 5; i++) {
        if (i < stars) {
            starHTML += '<i class="fas fa-star"></i>';
        } else if (i === stars && decimal >= 0.5) {
            starHTML += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starHTML += '<i class="far fa-star"></i>';
        }
    }

    return `<div class="product-rating">
        <span class="stars">${starHTML}</span>
        <span>${rating.toFixed(1)} (${count})</span>
    </div>`;
}

// Update cart badge
async function updateCartBadge() {
    try {
        const cart = await getCart();
        const badge = document.getElementById('cartCount');
        if (badge) {
            badge.textContent = cart.cart?.items?.length || 0;
        }
    } catch (error) {
        console.error('Error updating cart badge:', error);
    }
}

// Update wishlist badge
async function updateWishlistBadge() {
    try {
        const wishlist = await getWishlist();
        const badge = document.getElementById('wishlistCount');
        if (badge) {
            badge.textContent = wishlist.wishlist?.items?.length || 0;
        }
    } catch (error) {
        console.error('Error updating wishlist badge:', error);
    }
}

// Check if user is logged in
function isLoggedIn() {
    return !!localStorage.getItem('token');
}

// Update user menu
function updateUserMenu() {
    const userStatus = document.getElementById('userStatus');
    const profileLink = document.getElementById('profileLink');
    const ordersLink = document.getElementById('ordersLink');
    const wishlistLink = document.getElementById('wishlistLink');
    const logoutBtn = document.getElementById('logoutBtn');

    if (isLoggedIn()) {
        userStatus.style.display = 'none';
        profileLink.style.display = 'flex';
        ordersLink.style.display = 'flex';
        wishlistLink.style.display = 'flex';
        logoutBtn.style.display = 'flex';
    } else {
        userStatus.style.display = 'block';
        profileLink.style.display = 'none';
        ordersLink.style.display = 'none';
        wishlistLink.style.display = 'none';
        logoutBtn.style.display = 'none';
    }
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        border-radius: 5px;
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Show loading spinner
function showLoader() {
    const loader = document.createElement('div');
    loader.id = 'loader';
    loader.className = 'loader';
    loader.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 1000;
    `;
    document.body.appendChild(loader);
}

// Hide loading spinner
function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) loader.remove();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateUserMenu();
    updateCartBadge();
    updateWishlistBadge();

    // Setup user menu toggle
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');
    const logoutBtn = document.getElementById('logoutBtn');

    if (userMenuBtn) {
        userMenuBtn.addEventListener('click', () => {
            userDropdown.classList.toggle('active');
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (userDropdown && !userDropdown.contains(e.target) && !userMenuBtn.contains(e.target)) {
            userDropdown.classList.remove('active');
        }
    });
});
