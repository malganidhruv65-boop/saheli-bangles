/**
 * CHECKOUT.JS - Checkout Page Logic
 */

let orderData = {
    deliveryAddress: {},
    paymentMethod: 'Cash on Delivery'
};

// Continue to payment
function continueToPayment() {
    const form = document.getElementById('addressForm');
    if (!form.checkValidity()) {
        showNotification('Please fill in all address fields', 'error');
        return;
    }

    // Collect address data
    orderData.deliveryAddress = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        street: document.getElementById('street').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        pincode: document.getElementById('pincode').value,
        phone: document.getElementById('phone').value
    };

    // Show payment section
    document.querySelector('.checkout-section').style.display = 'none';
    document.getElementById('paymentSection').style.display = 'block';

    // Update progress
    document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
    document.querySelectorAll('.step')[1].classList.add('active');
}

// Process order
async function processOrder() {
    const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;
    if (!paymentMethod) {
        showNotification('Please select a payment method', 'error');
        return;
    }

    try {
        showLoader();

        // Get cart data for the order
        const cart = await getCart();

        const order = {
            deliveryAddress: orderData.deliveryAddress,
            paymentMethod,
            customerNotes: ''
        };

        const result = await createOrder(order);
        hideLoader();

        showNotification('Order placed successfully!', 'success');

        // Show confirmation
        setTimeout(() => {
            window.location.href = `orders.html?orderId=${result.order._id}`;
        }, 1500);
    } catch (error) {
        hideLoader();
        showNotification(error.message || 'Error placing order', 'error');
    }
}

// Load checkout data on page load
document.addEventListener('DOMContentLoaded', async () => {
    if (!isLoggedIn()) {
        showNotification('Please login to checkout', 'error');
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
    }

    try {
        // Load user profile for auto-fill
        const profile = await getProfile();
        if (profile.user) {
            document.getElementById('firstName').value = profile.user.firstName || '';
            document.getElementById('lastName').value = profile.user.lastName || '';
            document.getElementById('phone').value = profile.user.phone || '';
        }

        // Load cart summary
        const cart = await getCart();
        loadOrderSummary(cart.cart);
    } catch (error) {
        console.error('Error loading checkout:', error);
    }
});

// Load order summary
function loadOrderSummary(cart) {
    if (!cart || cart.items.length === 0) return;

    const itemsHtml = cart.items.map(item => `
        <div style="display: flex; justify-content: space-between; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
            <span>${item.product?.name} x${item.quantity}</span>
            <span>₹${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    document.getElementById('orderItems').innerHTML = itemsHtml;

    // Update summary
    const subtotal = cart.summary?.subtotal || 0;
    const tax = cart.summary?.tax || 0;
    const total = cart.summary?.total || 0;

    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('tax').textContent = tax.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
}
