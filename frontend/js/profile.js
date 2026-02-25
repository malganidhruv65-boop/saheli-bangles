/**
 * PROFILE.JS - User Profile Page
 */

// Load user profile
async function loadProfile() {
    try {
        const result = await getProfile();
        loadProfileData(result.user);
    } catch (error) {
        console.error('Error loading profile:', error);
        showNotification('Error loading profile', 'error');
    }
}

// Load profile data into form
function loadProfileData(user) {
    if (!user) return;

    document.getElementById('firstName').value = user.firstName || '';
    document.getElementById('lastName').value = user.lastName || '';
    document.getElementById('email').value = user.email || '';
    document.getElementById('phone').value = user.phone || '';
    document.getElementById('gender').value = user.gender || 'female';
    if (user.dateOfBirth) {
        document.getElementById('dob').value = user.dateOfBirth.split('T')[0];
    }

    // Load addresses
    if (user.addresses && user.addresses.length > 0) {
        loadAddresses(user.addresses);
    }
}

// Load addresses
function loadAddresses(addresses) {
    const container = document.getElementById('addressesList');
    container.innerHTML = addresses.map(addr => `
        <div style="border: 1px solid #ddd; border-radius: 8px; padding: 15px; margin-bottom: 15px;">
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div>
                    <h4 style="text-transform: capitalize; margin-bottom: 8px;">${addr.addressType}</h4>
                    <p>${addr.street}, ${addr.city}, ${addr.state} ${addr.pincode}</p>
                </div>
                <button class="btn btn-secondary" style="padding: 8px 12px; font-size: 12px;">Edit</button>
            </div>
        </div>
    `).join('');
}

// Update profile
document.addEventListener('DOMContentLoaded', () => {
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const userData = {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                phone: document.getElementById('phone').value,
                gender: document.getElementById('gender').value,
                dateOfBirth: document.getElementById('dob').value
            };

            try {
                showLoader();
                await updateProfile(userData);
                hideLoader();
                showNotification('Profile updated successfully!', 'success');
            } catch (error) {
                hideLoader();
                showNotification('Error updating profile', 'error');
            }
        });
    }

    // Load profile
    if (!isLoggedIn()) {
        showNotification('Please login to view profile', 'error');
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
    }

    loadProfile();

    // Menu navigation
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const target = e.currentTarget.getAttribute('href');
            if (target === '#profile') {
                showSection('profileSection');
            } else if (target === '#addresses') {
                showSection('addressesSection');
            }
        });
    });
});

// Show section
function showSection(sectionId) {
    document.querySelectorAll('.profile-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');

    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[href="#${sectionId.replace('Section', '')}"]`)?.classList.add('active');
}

// Open add address form
function openAddAddressForm() {
    document.getElementById('addAddressForm').style.display = 'block';
}
