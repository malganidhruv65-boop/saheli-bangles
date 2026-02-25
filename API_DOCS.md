# Saheli Bangles - API Documentation

Complete API reference for Saheli Bangles ecommerce platform.

**Base URL**: `http://localhost:5000/api` (Development)
**Production URL**: `https://saheli-bangles-backend.onrender.com/api`

---

## Table of Contents
1. [Authentication Endpoints](#authentication-endpoints)
2. [Product Endpoints](#product-endpoints)
3. [Cart Endpoints](#cart-endpoints)
4. [Order Endpoints](#order-endpoints)
5. [Review Endpoints](#review-endpoints)
6. [User Endpoints](#user-endpoints)
7. [Admin Endpoints](#admin-endpoints)
8. [Error Handling](#error-handling)

---

## Authentication Endpoints

### Register User
Create a new customer account.

```http
POST /auth/register
Content-Type: application/json

{
  "firstName": "Priya",
  "lastName": "Sharma",
  "email": "priya@example.com",
  "phone": "9876543210",
  "password": "SecurePass123"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "firstName": "Priya",
    "lastName": "Sharma",
    "email": "priya@example.com",
    "phone": "9876543210"
  }
}
```

---

### Login User
Authenticate with email and password.

```http
POST /auth/login
Content-Type: application/json

{
  "email": "priya@example.com",
  "password": "SecurePass123"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "firstName": "Priya",
    "email": "priya@example.com"
  }
}
```

---

### Get Current User
Retrieve logged-in user information.

```http
GET /auth/me
Authorization: Bearer <token>
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "firstName": "Priya",
    "lastName": "Sharma",
    "email": "priya@example.com",
    "phone": "9876543210",
    "addresses": [],
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### Logout User
Clear authentication (client-side operation).

```http
POST /auth/logout
Authorization: Bearer <token>
```

---

### Forgot Password
Request password reset email.

```http
POST /auth/forgot-password
Content-Type: application/json

{
  "email": "priya@example.com"
}
```

---

### Reset Password
Reset password with token.

```http
POST /auth/reset-password
Content-Type: application/json

{
  "token": "reset_token_from_email",
  "newPassword": "NewSecurePass123"
}
```

---

### Change Password
Change password for authenticated user.

```http
POST /auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "OldPassword123",
  "newPassword": "NewSecurePass123"
}
```

---

## Product Endpoints

### Get All Products
Retrieve all products with filtering and pagination.

```http
GET /products?category=Bangles&page=1&limit=10&sort=price&minPrice=100&maxPrice=1000
```

**Query Parameters**:
- `category`: Filter by category
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `sort`: Sort by `price`, `rating`, `discount`, `newest`
- `minPrice`: Minimum price filter
- `maxPrice`: Maximum price filter
- `search`: Search query

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
      "name": "Golden Floral Bangles",
      "category": "Bangles",
      "price": 899,
      "originalPrice": 1299,
      "discount": 31,
      "thumbnail": "https://...",
      "rating": 4.5,
      "reviews_count": 24,
      "stock": 50
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
```

---

### Get Single Product
Get detailed information for one product.

```http
GET /products/:productId
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "name": "Golden Floral Bangles",
    "description": "Beautiful golden bangles with intricate designs...",
    "category": "Bangles",
    "price": 899,
    "originalPrice": 1299,
    "discount": 31,
    "materials": ["Brass", "Gold Plating"],
    "colors": ["Gold"],
    "sizes": ["2.2", "2.4", "2.6", "2.8"],
    "stock": 50,
    "images": ["https://...", "https://..."],
    "thumbnail": "https://...",
    "rating": 4.5,
    "reviews_count": 24,
    "sku": "SB-GFB-001",
    "isFeatured": true,
    "isNewArrival": true,
    "views": 125,
    "createdAt": "2024-01-10T10:30:00Z"
  }
}
```

---

### Get Featured Products
Get featured products for homepage.

```http
GET /products/featured
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": [...]
}
```

---

### Get New Arrivals
Get recently added products.

```http
GET /products/new-arrivals
```

---

### Get Bestsellers
Get top-selling products.

```http
GET /products/bestsellers
```

---

### Get Categories
Get all product categories with count.

```http
GET /products/categories
```

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "_id": "Bangles",
      "count": 45
    },
    {
      "_id": "Earrings",
      "count": 38
    }
  ]
}
```

---

### Get Price Range
Get minimum and maximum product prices.

```http
GET /products/price-range
```

**Response**:
```json
{
  "success": true,
  "data": {
    "min": 199,
    "max": 4999
  }
}
```

---

### Search Products
Full-text search for products.

```http
GET /products/search?query=bangles&page=1
```

**Parameters**:
- `query`: Search term (minimum 2 characters)
- `page`: Page number

---

## Cart Endpoints

### Get Cart
Retrieve user's shopping cart.

```http
GET /cart
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "userId": "60f7b3b3b3b3b3b3b3b3b3b3",
    "items": [
      {
        "product": "60f7b3b3b3b3b3b3b3b3b3b3",
        "quantity": 2,
        "size": "2.4",
        "color": "Gold",
        "price": 899
      }
    ],
    "summary": {
      "subtotal": 1798,
      "tax": 215.76,
      "discount": 0,
      "total": 2013.76
    }
  }
}
```

---

### Add to Cart
Add a product to cart.

```http
POST /cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "60f7b3b3b3b3b3b3b3b3b3b3",
  "quantity": 2,
  "size": "2.4",
  "color": "Gold"
}
```

---

### Update Cart Item
Update quantity of cart item.

```http
PUT /cart/update/:itemId
Authorization: Bearer <token>
Content-Type: application/json

{
  "quantity": 3
}
```

---

### Remove from Cart
Remove item from cart.

```http
DELETE /cart/remove/:itemId
Authorization: Bearer <token>
```

---

### Clear Cart
Remove all items from cart.

```http
DELETE /cart/clear
Authorization: Bearer <token>
```

---

### Apply Coupon
Apply discount coupon to cart.

```http
POST /cart/coupon
Authorization: Bearer <token>
Content-Type: application/json

{
  "couponCode": "WELCOME10"
}
```

**Available Test Coupons**:
- `WELCOME10` - 10% discount
- `SAHELI20` - 20% discount
- `FIRST15` - 15% discount

---

## Order Endpoints

### Create Order
Create a new order from cart.

```http
POST /orders/create
Authorization: Bearer <token>
Content-Type: application/json

{
  "deliveryAddress": {
    "firstName": "Priya",
    "lastName": "Sharma",
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "phone": "9876543210"
  },
  "paymentMethod": "upi",
  "paymentId": "UPI_TRANSACTION_ID"
}
```

**Payment Methods**: `upi`, `creditCard`, `debitCard`, `netBanking`, `cod`

**Response**:
```json
{
  "success": true,
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "orderNumber": "SB1234567890001",
    "userId": "60f7b3b3b3b3b3b3b3b3b3b3",
    "items": [...],
    "total": 2013.76,
    "status": "pending",
    "createdAt": "2024-01-20T10:30:00Z"
  }
}
```

---

### Get User Orders
Retrieve all orders for logged-in user.

```http
GET /orders?page=1&status=all
Authorization: Bearer <token>
```

**Query Parameters**:
- `page`: Page number
- `status`: Filter by status (`all`, `pending`, `confirmed`, `shipped`, `delivered`)

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
      "orderNumber": "SB1234567890001",
      "total": 2013.76,
      "status": "shipped",
      "deliveryDate": "2024-01-25",
      "items": [...]
    }
  ]
}
```

---

### Get Order Details
Get specific order information.

```http
GET /orders/:orderId
Authorization: Bearer <token>
```

---

### Cancel Order
Cancel a pending order.

```http
POST /orders/:orderId/cancel
Authorization: Bearer <token>
Content-Type: application/json

{
  "reason": "Changed my mind"
}
```

---

### Verify Payment
Verify payment for order.

```http
POST /orders/:orderId/verify-payment
Authorization: Bearer <token>
Content-Type: application/json

{
  "paymentId": "RAZORPAY_PAYMENT_ID",
  "signature": "RAZORPAY_SIGNATURE"
}
```

---

## Review Endpoints

### Add Review
Add rating and review for a product.

```http
POST /reviews
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "60f7b3b3b3b3b3b3b3b3b3b3",
  "orderId": "60f7b3b3b3b3b3b3b3b3b3b3",
  "rating": 5,
  "title": "Excellent quality!",
  "comment": "These bangles are absolutely beautiful..."
}
```

---

### Get Product Reviews
Get all reviews for a product.

```http
GET /reviews/:productId?page=1&sort=helpful
```

**Query Parameters**:
- `page`: Page number
- `sort`: Sort by `helpful`, `newest`, `rating`

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
      "product": "60f7b3b3b3b3b3b3b3b3b3b3",
      "user": {
        "firstName": "Priya",
        "lastName": "S."
      },
      "rating": 5,
      "title": "Excellent quality!",
      "comment": "These bangles are absolutely beautiful...",
      "helpful": 12,
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### Get Rating Summary
Get rating distribution for a product.

```http
GET /reviews/:productId/rating-summary
```

**Response**:
```json
{
  "success": true,
  "data": {
    "average": 4.5,
    "total": 25,
    "distribution": {
      "5": 15,
      "4": 6,
      "3": 3,
      "2": 1,
      "1": 0
    }
  }
}
```

---

### Mark Review Helpful
Mark a review as helpful.

```http
POST /reviews/:reviewId/helpful
Authorization: Bearer <token>
```

---

### Delete Review
Delete own review.

```http
DELETE /reviews/:reviewId
Authorization: Bearer <token>
```

---

## User Endpoints

### Get Profile
Get user profile information.

```http
GET /user/profile
Authorization: Bearer <token>
```

---

### Update Profile
Update user profile.

```http
PUT /user/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "Priya",
  "lastName": "Sharma",
  "phone": "9876543210",
  "gender": "Female",
  "dateOfBirth": "1995-05-15"
}
```

---

### Add Address
Add new delivery address.

```http
POST /user/address/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "type": "home",
  "firstName": "Priya",
  "lastName": "Sharma",
  "street": "123 Main St",
  "city": "Mumbai",
  "state": "Maharashtra",
  "pincode": "400001",
  "phone": "9876543210",
  "isDefault": true
}
```

---

### Update Address
Update existing address.

```http
PUT /user/address/:addressId
Authorization: Bearer <token>
Content-Type: application/json

{
  "street": "456 New St",
  "city": "Bangalore"
}
```

---

### Get Wishlist
Get user's wishlist.

```http
GET /user/wishlist
Authorization: Bearer <token>
```

---

### Add to Wishlist
Add product to wishlist.

```http
POST /user/wishlist/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "60f7b3b3b3b3b3b3b3b3b3b3"
}
```

---

### Remove from Wishlist
Remove product from wishlist.

```http
DELETE /user/wishlist/:productId
Authorization: Bearer <token>
```

---

## Admin Endpoints

All admin endpoints require `Authorization: Bearer <admin_token>`

### Admin Login
```http
POST /admin/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}
```

---

### Get Dashboard
Get sales analytics and statistics.

```http
GET /admin/dashboard
Authorization: Bearer <admin_token>
```

**Response**:
```json
{
  "success": true,
  "data": {
    "totalProducts": 150,
    "totalOrders": 250,
    "totalCustomers": 180,
    "totalRevenue": 500000,
    "recentOrders": [...],
    "topProducts": [...],
    "salesByCategory": [...],
    "orderStatusDistribution": {
      "pending": 5,
      "confirmed": 10,
      "shipped": 20,
      "delivered": 215
    }
  }
}
```

---

### Get All Products (Admin)
```http
GET /admin/products?page=1&category=Bangles
Authorization: Bearer <admin_token>
```

---

### Add Product
```http
POST /admin/products
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "New Product",
  "description": "Product description",
  "category": "Bangles",
  "price": 799,
  "originalPrice": 1199,
  "materials": ["Brass"],
  "colors": ["Gold"],
  "sizes": ["2.2", "2.4", "2.6"],
  "stock": 100,
  "images": ["https://..."],
  "occasion": ["Wedding"]
}
```

---

### Update Product
```http
PUT /admin/products/:productId
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "price": 899,
  "stock": 150
}
```

---

### Delete Product
```http
DELETE /admin/products/:productId
Authorization: Bearer <admin_token>
```

---

### Get All Orders (Admin)
```http
GET /admin/orders?status=pending&page=1
Authorization: Bearer <admin_token>
```

---

### Update Order Status
```http
PUT /admin/orders/:orderId/status
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "status": "shipped",
  "comment": "Order shipped today"
}
```

---

### Get Pending Reviews
```http
GET /admin/reviews/pending
Authorization: Bearer <admin_token>
```

---

### Approve Review
```http
POST /admin/reviews/:reviewId/approve
Authorization: Bearer <admin_token>
```

---

### Reject Review
```http
POST /admin/reviews/:reviewId/reject
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "reason": "Inappropriate content"
}
```

---

## Error Handling

### Error Response Format
```json
{
  "success": false,
  "message": "Error description",
  "error": "Error details"
}
```

### Common Status Codes
| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Invalid or missing token |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Duplicate entry |
| 500 | Server Error - Internal error |

### Common Error Messages
- `Invalid email or password` - Authentication failed
- `Product not found` - Product ID doesn't exist
- `Insufficient stock` - Product out of stock
- `Invalid coupon code` - Coupon not valid
- `Unauthorized access` - Token missing or invalid
- `Order already cancelled` - Cannot cancel order
- `User already registered` - Email already in use

---

## Example Usage

### Using cURL

**Register User:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Priya",
    "lastName": "Sharma",
    "email": "priya@example.com",
    "phone": "9876543210",
    "password": "SecurePass123"
  }'
```

**Get Products:**
```bash
curl http://localhost:5000/api/products?category=Bangles&page=1
```

**Add to Cart:**
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "productId": "60f7b3b3b3b3b3b3b3b3b3b3",
    "quantity": 2,
    "size": "2.4",
    "color": "Gold"
  }'
```

### Using JavaScript Fetch

```javascript
// Login
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: 'priya@example.com',
    password: 'SecurePass123'
  })
});

const data = await response.json();
localStorage.setItem('token', data.token);

// Get Cart with Auth
const cartResponse = await fetch('http://localhost:5000/api/cart', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
});
```

---

**API Documentation Version**: 1.0
**Last Updated**: January 2024
**Maintained By**: Saheli Bangles Development Team
