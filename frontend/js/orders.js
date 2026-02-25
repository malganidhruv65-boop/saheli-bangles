/**
 * ORDERS.JS - Orders Page
 */

let allOrders = [];
let filteredStatus = 'all';

// Load orders
async function loadOrders() {
    try {
        if (!isLoggedIn()) {
            showNotification('Please login toview orders', 'error');
            setTimeout(() => window.location.href = 'login.html', 1500);
            return;
        }

        showLoader();
        const result = await getOrders();
        hideLoader();

        allOrders = result.orders || [];
        displayOrders(allOrders);
    } catch (error) {
        hideLoader();
        console.error('Error loading orders:', error);
        showNotification('Error loading orders', 'error');
    }
}

// Display orders
function displayOrders(orders) {
    const container = document.getElementById('ordersList');

    if (!orders || orders.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <i class="fas fa-box" style="font-size: 48px; color: #ccc; margin-bottom: 20px;"></i>
                <p style="font-size: 18px; color: #999;">No orders found</p>
                <a href="products.html" class="btn btn-primary" style="margin-top: 20px;">Start Shopping</a>
            </div>
        `;
        return;
    }

    container.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <div class="order-number">Order #${order.orderNumber}</div>
                    <div style="font-size: 12px; color: #999;">
                        ${new Date(order.createdAt).toLocaleDateString('en-IN')}
                    </div>
                </div>
                <span class="order-status status-${order.status}">${statusLabel(order.status)}</span>
            </div>
            <div style="margin-top: 15px;">
                <div style="display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 10px;">
                    <span>${order.items?.length || 0} item(s)</span>
                    <span style="font-weight: 600;">₹${order.pricing?.total?.toFixed(2) || 0}</span>
                </div>
                <button class="btn btn-secondary" style="padding: 8px 15px; font-size: 12px;" 
                        onclick="showOrderDetails('${order._id}')">
                    View Details
                </button>
            </div>
        </div>
    `).join('');
}

// Status label
function statusLabel(status) {
    const labels = {
        'pending': 'Pending',
        'confirmed': 'Confirmed',
        'processing': 'Processing',
        'shipped': 'Shipped',
        'out_for_delivery': 'Out for Delivery',
        'delivered': 'Delivered',
        'cancelled': 'Cancelled',
        'returned': 'Returned'
    };
    return labels[status] || status;
}

// Filter orders
function filterOrders(status) {
    filteredStatus = status;

    // Update button styles
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter and display
    if (status === 'all') {
        displayOrders(allOrders);
    } else {
        const filtered = allOrders.filter(order => order.status === status);
        displayOrders(filtered);
    }
}

// Show order details
async function showOrderDetails(orderId) {
    try {
        const result = await getOrder(orderId);
        const order = result.order;

        const detailsHtml = `
            <div style="margin-bottom: 20px;">
                <h3>Order #${order.orderNumber}</h3>
                <p>Status: <strong>${statusLabel(order.status)}</strong></p>
                <p>Date: ${new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
            </div>

            <h4>Items</h4>
            <div style="margin-bottom: 20px;">
                ${order.items.map(item => `
                    <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee;">
                        <span>${item.productName} x${item.quantity}</span>
                        <span>₹${item.totalPrice?.toFixed(2) || 0}</span>
                    </div>
                `).join('')}
            </div>

            <h4>Delivery Address</h4>
            <p>
                ${order.deliveryAddress?.street}<br>
                ${order.deliveryAddress?.city}, ${order.deliveryAddress?.state} ${order.deliveryAddress?.pincode}
            </p>

            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <span>Subtotal:</span>
                    <span>₹${order.pricing?.subtotal?.toFixed(2) || 0}</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <span>Tax:</span>
                    <span>₹${order.pricing?.tax?.toFixed(2) || 0}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-weight: 600; font-size: 16px;">
                    <span>Total:</span>
                    <span>₹${order.pricing?.total?.toFixed(2) || 0}</span>
                </div>
            </div>
        `;

        document.getElementById('orderDetails').innerHTML = detailsHtml;
        document.getElementById('orderModal').classList.add('active');
    } catch (error) {
        showNotification('Error loading order details', 'error');
    }
}

// Close modal
function closeOrderModal() {
    document.getElementById('orderModal').classList.remove('active');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadOrders();
});
