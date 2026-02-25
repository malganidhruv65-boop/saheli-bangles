# Saheli Bangles - Ecommerce Platform

A modern, fully-responsive ecommerce website for artificial bangles and jewelry store, built with **Node.js + Express + MongoDB** for backend and **HTML5 + CSS3 + Vanilla JavaScript** for frontend.

## Features

### Customer Features
✅ User Registration & Login with JWT Authentication
✅ Product Browsing with Advanced Filtering
✅ Search Functionality
✅ Shopping Cart Management
✅ Wishlist Feature
✅ Checkout with Multiple Payment Methods
✅ Order History & Tracking
✅ Product Reviews & Ratings
✅ User Profile Management
✅ Address Management
✅ Mobile-Responsive Design

### Admin Features
✅ Admin Dashboard with Sales Analytics
✅ Product Management (Add, Edit, Delete)
✅ Order Management & Status Updates
✅ Customer Management
✅ Review Moderation
✅ Sales Reports

### Payment Methods
- UPI
- Credit Card
- Debit Card
- Net Banking
- Cash on Delivery

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling (Responsive Design)
- **JavaScript** - Interactivity
- **Font Awesome** - Icons

## Project Structure

```
saheli-bangles/
├── backend/
│   ├── config/          # Database config
│   ├── controllers/     # API controllers
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── server.js        # Entry point
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── index.html
    ├── products.html
    ├── cart.html
    ├── checkout.html
    ├── login.html
    ├── register.html
    ├── profile.html
    ├── orders.html
    ├── wishlist.html
    ├── css/
    │   ├── style.css
    │   └── responsive.css
    ├── js/
    │   ├── api.js
    │   ├── app.js
    │   ├── products.js
    │   ├── cart.js
    │   ├── cart.js
    │   ├── checkout.js
    │   ├── auth.js
    │   ├── profile.js
    │   ├── orders.js
    │   └── wishlist.js
    └── images/

```

## Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (Local or Cloud - MongoDB Atlas)
- npm or yarn

### Step 1: Clone the Repository
```bash
cd saheli-bangles
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3: Setup Environment Variables
```bash
# Copy .env.example to .env
cp .env.example .env

# Edit .env with your configuration
nano .env
```

**Environment Variables to Configure:**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/saheli-bangles
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

### Step 4: Setup MongoDB
**Option A: Local MongoDB**
```bash
# Install MongoDB Community Edition
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update MONGODB_URI in .env

### Step 5: Start Backend Server
```bash
cd backend
npm start
# or for development with auto-reload
npm run dev
```

Server will start on `http://localhost:5000`

### Step 6: Open Frontend
```bash
# Open in browser
# Navigate to frontend folder and open index.html
# Or use Live Server extension in VS Code
```

Open `http://localhost:3000` if using a local server, or directly open `index.html` in your browser.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `POST /api/auth/change-password` - Change password

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/featured` - Get featured products
- `GET /api/products/new-arrivals` - Get new arrivals
- `GET /api/products/bestsellers` - Get bestsellers
- `GET /api/products/categories` - Get categories
- `GET /api/products/search` - Search products

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart/add` - Add to cart
- `PUT /api/cart/update` - Update quantity
- `DELETE /api/cart/remove/:itemId` - Remove from cart
- `DELETE /api/cart/clear` - Clear cart
- `POST /api/cart/coupon` - Apply coupon

### Orders
- `POST /api/orders/create` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:orderId` - Get order details
- `POST /api/orders/:orderId/cancel` - Cancel order

### User
- `GET /api/user/profile` - Get profile
- `PUT /api/user/profile` - Update profile
- `GET /api/user/wishlist` - Get wishlist
- `POST /api/user/wishlist/add` - Add to wishlist
- `DELETE /api/user/wishlist/:itemId` - Remove from wishlist
- `POST /api/user/address/add` - Add address
- `PUT /api/user/address/:addressId` - Update address

## Test Credentials

### Test User Account
- **Email:** test@example.com
- **Password:** password123

### Test Admin Account
- **Email:** admin@example.com
- **Password:** admin123

## Features to Enable Real Payment
### For Razorpay Integration
1. Create account on [Razorpay](https://razorpay.com)
2. Get API keys from dashboard
3. Update in `.env` and payment implementation

### For Stripe Integration
1. Create account on [Stripe](https://stripe.com)
2. Get API key
3. Integrate with payment controller

## Database Schema

### User Model
- Personal information (name, email, phone) 
- Authentication (password)
- Addresses
- Account status

### Product Model
- Product details (name, description, price)
- Images
- Stock management
- Ratings & Reviews
- Categories

### Order Model
- Order items
- Pricing information
- Delivery address
- Payment details
- Order status & tracking

### Cart Model
- User shopping cart
- Cart items
- Summary calculations

### Review Model
- Product ratings
- Comments
- Verified purchase

## Deployment Guide

### Deploy Backend on Render

1. **Create Git Repository**
```bash
git init
git add .
git commit -m "Initial commit"
```

2. **Push to GitHub**
```bash
git remote add origin https://github.com/yourusername/saheli-bangles.git
git push -u origin main
```

3. **Deploy on Render**
   - Go to [render.com](https://render.com)
   - Click "New" → "Web Service"
   - Connect GitHub repo
   - Select Backend folder
   - Set environment variables
   - Deploy

4. **Update Frontend API URL**
```javascript
// In frontend/js/api.js
const API_URL = 'https://your-render-url.onrender.com/api';
```

### Deploy Frontend on Vercel

1. **Setup Vercel**
```bash
npm i -g vercel
vercel
```

2. **Deploy**
```bash
cd frontend
vercel
```

### Deploy Database (MongoDB Atlas)
- Create cluster on MongoDB Atlas
- Whitelist IP addresses
- Get connection string
- Update in backend .env

## Important Notes

- **Never commit `.env` file** with sensitive data
- Use `.env.example` as template
- Test payment gateway in sandbox mode first
- Enable HTTPS in production
- Setup email notifications for orders (Configure nodemailer)

## Troubleshooting

### Port Already in Use
```bash
# Find process on port
lsof -i :5000

# Kill process
kill -9 <PID>
```

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in .env
- Verify firewall settings

### CORS Error
- Check CLIENT_URL in backend .env
- Ensure frontend URL is whitelisted

## Future Enhancements

- [ ] Real payment gateway integration
- [ ] Email notifications
- [ ] SMS tracking updates
- [ ] Inventory management
- [ ] Multiple seller support
- [ ] Advanced analytics
- [ ] Mobile app (React Native)
- [ ] AI-based recommendations

## Contact & Support

**Saheli Bangles**
- Email: info@saheli-bangles.com
- Phone: +91-9876543210
- Website: www.saheli-bangles.com

## License

This project is proprietary and owned by Saheli Bangles.

---

**Built with ❤️ for beautiful women across India**
