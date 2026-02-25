/**
 * APP.JS - Homepage and Global Scripts
 */

// Load featured products
async function loadFeaturedProducts() {
    try {
        const result = await getFeaturedProducts();
        const container = document.getElementById('featuredProducts');
        
        if (result.products && result.products.length > 0) {
            container.innerHTML = result.products.map(product => createProductCard(product)).join('');
        } else {
            container.innerHTML = '<p>No featured products available</p>';
        }
    } catch (error) {
        console.error('Error loading featured products:', error);
        showNotification('Error loading featured products', 'error');
    }
}

// Load new arrivals
async function loadNewArrivals() {
    try {
        const result = await getNewArrivals();
        const container = document.getElementById('newArrivals');
        
        if (result.products && result.products.length > 0) {
            container.innerHTML = result.products.map(product => createProductCard(product)).join('');
        } else {
            container.innerHTML = '<p>No new arrivals</p>';
        }
    } catch (error) {
        console.error('Error loading new arrivals:', error);
        showNotification('Error loading new arrivals', 'error');
    }
}

// Load bestsellers
async function loadBestsellers() {
    try {
        const result = await getBestsellers();
        const container = document.getElementById('bestsellers');
        
        if (result.products && result.products.length > 0) {
            container.innerHTML = result.products.map(product => createProductCard(product)).join('');
        } else {
            container.innerHTML = '<p>No bestsellers</p>';
        }
    } catch (error) {
        console.error('Error loading bestsellers:', error);
        showNotification('Error loading bestsellers', 'error');
    }
}

// Create product card HTML
function createProductCard(product) {
    const discount = product.discount?.percentage || 0;
    const rating = product.ratings?.average || 0;
    const reviewCount = product.ratings?.count || 0;

    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.images?.[0]?.url || 'https://via.placeholder.com/250x250?text=Product'}" 
                     alt="${product.name}"
                     onerror="this.src='https://via.placeholder.com/250x250?text=Product'">
                ${discount > 0 ? `<span class="product-badge">-${discount}%</span>` : ''}
                <button class="wishlist-btn" onclick="toggleWishlist('${product._id}')" title="Add to wishlist">
                    <i class="far fa-heart"></i>
                </button>
            </div>
            <div class="product-body">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${getStars(rating)}</span>
                    <span>${rating.toFixed(1)} (${reviewCount})</span>
                </div>
                <div class="product-price">
                    <span class="price">₹${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                </div>
                <div class="product-actions">
                    <button class="btn add-to-cart" onclick="addProductToCart('${product._id}')">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                    <button class="btn" style="flex: none; padding: 10px 15px;" onclick="viewProduct('${product._id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Get star HTML
function getStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - rating < 1 && i > Math.floor(rating)) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Add product to cart
async function addProductToCart(productId) {
    if (!isLoggedIn()) {
        showNotification('Please login to add items to cart', 'error');
        window.location.href = 'login.html';
        return;
    }

    try {
        showLoader();
        await addToCart(productId, 1);
        hideLoader();
        showNotification('Product added to cart!', 'success');
        updateCartBadge();
    } catch (error) {
        hideLoader();
        showNotification('Error adding to cart', 'error');
    }
}

// Toggle wishlist
async function toggleWishlist(productId) {
    if (!isLoggedIn()) {
        showNotification('Please login to add items to wishlist', 'error');
        window.location.href = 'login.html';
        return;
    }

    try {
        await addToWishlist(productId);
        showNotification('Added to wishlist!', 'success');
        updateWishlistBadge();
    } catch (error) {
        showNotification('Error updating wishlist', 'error');
    }
}

// View product details
function viewProduct(productId) {
    // Create a temporary HTML page or modal to show product details
    // For now, redirect to a product detail page with ID as parameter
    window.location.href = `product-detail.html?id=${productId}`;
}

// Search functionality
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const cartBtn = document.getElementById('cartBtn');
    const wishlistBtn = document.getElementById('wishlistBtn');

    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            window.location.href = 'cart.html';
        });
    }

    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', () => {
            window.location.href = 'wishlist.html';
        });
    }

    // Load products if on homepage
    if (document.getElementById('featuredProducts')) {
        loadFeaturedProducts();
        loadNewArrivals();
        loadBestsellers();
    }
});

// Perform search
function performSearch() {
    const query = document.getElementById('searchInput')?.value;
    if (query && query.length > 0) {
        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    }
}

// Reset filters (called from products page)
function resetFilters() {
    window.location.href = 'products.html';
}
