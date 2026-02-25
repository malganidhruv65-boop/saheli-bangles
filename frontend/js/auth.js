/**
 * AUTH.JS - Authentication (Login & Register)
 */

// Handle login
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
});

// Login handler
async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    try {
        showLoader();
        const result = await login(email, password);
        hideLoader();

        // Save token
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));

        showNotification('Login successful!', 'success');
        setTimeout(() => {
            window.location.href = document.referrer || 'index.html';
        }, 1500);
    } catch (error) {
        hideLoader();
        showNotification(error.message || 'Login failed', 'error');
    }
}

// Register handler
async function handleRegister(e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Validation
    if (!firstName || !lastName || !email || !phone || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }

    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }

    try {
        showLoader();
        const result = await register({
            firstName,
            lastName,
            email,
            phone,
            password,
            confirmPassword
        });
        hideLoader();

        // Save token
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));

        showNotification('Registration successful!', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } catch (error) {
        hideLoader();
        showNotification(error.message || 'Registration failed', 'error');
    }
}

// Logout
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    showNotification('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}
