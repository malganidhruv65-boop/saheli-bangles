/**
 * PRODUCTS.JS - Products Listing Page
 */

let currentPage = 1;
let currentFilters = {};

// Load products based on filters
async function loadProducts(page = 1) {
    try {
        showLoader();
        currentPage = page;

        const params = {
            page,
            ...currentFilters
        };

        const result = await getProducts(params);
        hideLoader();

        // Display products
        const grid = document.getElementById('productsGrid');
        if (result.products && result.products.length > 0) {
            grid.innerHTML = result.products.map(product => createProductCard(product)).join('');
        } else {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No products found</p>';
        }

        // Update product count
        document.getElementById('productCount').textContent = 
            `Showing ${result.count} of ${result.total} products`;

        // Display pagination
        displayPagination(result.pages, page);

        // Attach event listeners
        attachProductListeners();
    } catch (error) {
        hideLoader();
        console.error('Error loading products:', error);
        showNotification('Error loading products', 'error');
    }
}

// Display pagination
function displayPagination(pages, currentPage) {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;

    let html = '';

    // Previous button
    if (currentPage > 1) {
        html += `<a href="#" onclick="loadProducts(${currentPage - 1})">← Previous</a>`;
    }

    // Page buttons
    for (let i = Math.max(1, currentPage - 2); i <= Math.min(pages, currentPage + 2); i++) {
        if (i === currentPage) {
            html += `<button class="active">${i}</button>`;
        } else {
            html += `<a href="#" onclick="loadProducts(${i})">${i}</a>`;
        }
    }

    // Next button
    if (currentPage < pages) {
        html += `<a href="#" onclick="loadProducts(${currentPage + 1})">Next →</a>`;
    }

    pagination.innerHTML = html;
}

// Setup filters
async function setupFilters() {
    try {
        // Load categories
        const categories = await getCategories();
        const categoryFilter = document.getElementById('categoryFilter');

        if (categories.categories) {
            categoryFilter.innerHTML = categories.categories.map(cat => `
                <label>
                    <input type="checkbox" value="${cat.name}" onchange="applyFilters()">
                    ${cat.name} (${cat.count})
                </label>
            `).join('');
        }

        // Price range
        const priceRange = await getPriceRange();
        const slider = document.getElementById('priceRange');
        if (slider && priceRange.priceRange) {
            slider.max = priceRange.priceRange.max;
            document.getElementById('priceValue').textContent = priceRange.priceRange.max;
        }
    } catch (error) {
        console.error('Error setting up filters:', error);
    }
}

// Apply filters
function applyFilters() {
    currentFilters = {};
    currentPage = 1;

    // Get selected category
    const categoryCheckboxes = document.querySelectorAll('[id="categoryFilter"] input:checked');
    if (categoryCheckboxes.length > 0) {
        currentFilters.category = categoryCheckboxes[0].value;
    }

    // Get price range
    const priceRange = document.getElementById('priceRange');
    if (priceRange) {
        currentFilters.priceMax = priceRange.value;
    }

    // Get selected occasions
    const occasionCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"]:checked');
    if (occasionCheckboxes.length > 0) {
        currentFilters.occasion = occasionCheckboxes[0].value;
    }

    // Get sort
    const sortBy = document.getElementById('sortBy');
    if (sortBy && sortBy.value) {
        currentFilters.sort = sortBy.value;
    }

    loadProducts(1);
}

// Attach event listeners to dynamic elements
function attachProductListeners() {
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = e.currentTarget.closest('.product-card').dataset.productId;
            if (productId) toggleWishlist(productId);
        });
    });
}

// Handle price range change
function setupPriceRangeListener() {
    const priceRange = document.getElementById('priceRange');
    if (priceRange) {
        priceRange.addEventListener('change', () => {
            document.getElementById('priceValue').textContent = priceRange.value;
            applyFilters();
        });
    }
}

// Handle sort change
function setupSortListener() {
    const sortBy = document.getElementById('sortBy');
    if (sortBy) {
        sortBy.addEventListener('change', applyFilters);
    }
}

// Check URL parameters for initial filters
function checkURLParams() {
    const params = new URLSearchParams(window.location.search);

    if (params.has('category')) {
        currentFilters.category = params.get('category');
        // Check the corresponding checkbox
        const checkbox = document.querySelector(`input[value="${params.get('category')}"]`);
        if (checkbox) checkbox.checked = true;
    }

    if (params.has('search')) {
        currentFilters.search = params.get('search');
        document.getElementById('searchInput').value = params.get('search');
    }

    loadProducts(1);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    setupFilters();
    setupPriceRangeListener();
    setupSortListener();
    checkURLParams();
});
