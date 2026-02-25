# Saheli Bangles - Quick Start Guide

Get started with Saheli Bangles ecommerce platform in just 5 minutes!

## Prerequisites

Before you begin, ensure you have:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (Local or Cloud) - [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **npm** (comes with Node.js)
- A text editor (VS Code, Sublime Text, etc.)

## ⚡ Quick Setup (5 Minutes)

### Step 1: Download the Project
```bash
# Extract the project folder
cd saheli-bangles
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3: Configure Environment
```bash
# Create .env file from template
cp .env.example .env

# Edit .env file with your settings
# Minimum required:
# - PORT=5000
# - MONGODB_URI=mongodb://localhost:27017/saheli-bangles
# - JWT_SECRET=your-secret-key
```

### Step 4: Start Backend Server
```bash
npm start
# You should see: "Server running on port 5000"
```

### Step 5: Open Frontend
```bash
# In a new terminal, navigate to frontend
cd ../frontend

# Open index.html in your browser
# Option 1: Double-click index.html
# Option 2: Use VS Code Live Server extension
# Option 3: Open http://localhost:8000 if using Python server
```

**That's it! Your ecommerce site is now running locally.**

---

## 🔑 Test Accounts

### Customer Account
- **Email**: test@example.com
- **Password**: password123

### Admin Account
- **Email**: admin@example.com
- **Password**: admin123

---

## 📱 Key URLs

| Page | URL |
|------|-----|
| Homepage | `index.html` |
| Products | `products.html` |
| Shopping Cart | `cart.html` |
| Checkout | `checkout.html` |
| Login | `login.html` |
| Register | `register.html` |
| User Profile | `profile.html` |
| Orders | `orders.html` |
| Wishlist | `wishlist.html` |
| Product Detail | `product-detail.html?id=PRODUCT_ID` |
| About | `about.html` |
| Contact | `contact.html` |

---

## 🗂️ Project Structure

```
saheli-bangles/
├── backend/                    # Node.js + Express backend
│   ├── models/                # MongoDB schemas
│   ├── controllers/           # Business logic
│   ├── routes/                # API endpoints
│   ├── middleware/            # Custom middleware
│   ├── scripts/
│   │   └── seedData.js       # Sample data
│   ├── server.js             # Main server file
│   └── package.json
│
├── frontend/                   # HTML5 + CSS3 + JavaScript
│   ├── index.html
│   ├── products.html
│   ├── cart.html
│   ├── checkout.html
│   ├── login.html
│   ├── register.html
│   ├── profile.html
│   ├── orders.html
│   ├── wishlist.html
│   ├── about.html
│   ├── contact.html
│   ├── product-detail.html
│   ├── css/
│   │   ├── style.css         # Main styling
│   │   └── responsive.css    # Mobile responsive
│   └── js/
│       ├── api.js            # API communication
│       ├── app.js            # Homepage logic
│       ├── products.js       # Products page
│       ├── cart.js           # Cart logic
│       ├── checkout.js       # Checkout flow
│       ├── auth.js           # Authentication
│       ├── profile.js        # User profile
│       ├── orders.js         # Order history
│       └── wishlist.js       # Wishlist
│
├── README.md                   # Installation guide
├── API_DOCS.md                # API documentation
└── DEPLOYMENT.md              # Deployment guide
```

---

## 🔧 Troubleshooting

### Problem: MongoDB Connection Error
**Error**: `MongoNetworkError: connect ECONNREFUSED`

**Solution**:
1. Make sure MongoDB is running:
   ```bash
   # Windows: Start MongoDB service
   # Mac: brew services start mongodb-community
   # Linux: sudo systemctl start mongodb
   ```
2. Or update `MONGODB_URI` in `.env` to use MongoDB Atlas (cloud)

### Problem: Port 5000 Already in Use
**Error**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Kill process on port 5000
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Or change port in .env
PORT=5001
```

### Problem: Module Not Found
**Error**: `Cannot find module 'express'`

**Solution**:
```bash
# Reinstall dependencies
cd backend
rm -rf node_modules
npm install
```

### Problem: CORS Error in Browser
**Error**: `Access to XMLHttpRequest from origin blocked by CORS policy`

**Solution**:
1. Ensure backend is running
2. Check `CLIENT_URL` in `.env` matches frontend URL
3. Update API URL in `frontend/js/api.js`:
   ```javascript
   const API_URL = 'http://localhost:5000/api';
   ```

### Problem: Pages Not Loading
**Error**: Blank page or "Cannot GET"

**Solution**:
1. Ensure you're opening HTML files from a local server, not directly
2. Use VS Code Live Server extension:
   - Install "Live Server" extension
   - Right-click on `index.html` → "Open with Live Server"

---

## 📝 Next Steps

### 1. Add Sample Products
```bash
cd backend
node scripts/seedData.js
```

### 2. Explore the Frontend
- Browse products
- Create an account
- Add items to cart
- Complete a test checkout

### 3. Test Admin Panel
- Login with admin credentials
- View dashboard analytics
- Manage products and orders

### 4. Customize for Your Business
- Update product images
- Change business details in footer
- Modify colors in CSS
- Update contact information

### 5. Deploy to Production
- See `DEPLOYMENT.md` for detailed instructions
- Deploy backend to Render
- Deploy frontend to Vercel
- Setup MongoDB Atlas for database

---

## 🎨 Customization Guide

### Change Brand Colors
Edit `frontend/css/style.css`:
```css
:root {
    --primary-color: #d946a6;    /* Pink - change this */
    --accent-color: #ffd700;     /* Gold - change this */
    --light-color: #fff8dc;      /* Cream - change this */
}
```

### Change Business Name
1. Find and replace `Saheli Bangles` with your business name
2. Files: `.html` files, `backend/server.js`, `README.md`

### Change Logo
Replace `<i class="fas fa-gem"></i>` in navbar with your logo:
```html
<img src="path/to/logo.png" alt="Logo" style="height: 40px;">
```

### Add Your Contact Info
Update in `frontend/contact.html`:
- Phone number
- Email addresses
- Physical address
- Social media links

---

## API Quick Reference

### Get All Products
```bash
curl http://localhost:5000/api/products
```

### Get Product By ID
```bash
curl http://localhost:5000/api/products/{productId}
```

### Search Products
```bash
curl "http://localhost:5000/api/products/search?query=bangles"
```

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe", 
    "email": "john@example.com",
    "phone": "9876543210",
    "password": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

---

## 📚 Documentation

- **[README.md](./README.md)** - Project overview and features
- **[API_DOCS.md](./API_DOCS.md)** - Complete API reference
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deployment steps

---

## 🚀 Performance Tips

1. **Use MongoDB Indexes** - Already configured in models
2. **Enable Caching** - Response headers set to cache static assets
3. **Optimize Images** - Compress product images before uploading
4. **Minify CSS/JS** - Done in production environment
5. **Use CDN** - Set up Cloudflare for static assets

---

## 🔒 Security Checklist

- [ ] Change JWT_SECRET in `.env` to a strong value
- [ ] Set NODE_ENV=production before deploying
- [ ] Enable HTTPS in production
- [ ] Whitelist MongoDB IP addresses
- [ ] Setup CORS properly for your domain
- [ ] Update admin credentials
- [ ] Enable email verification
- [ ] Setup rate limiting

---

## 💡 Features to Explore

1. **Product Filtering** - Filter by category, price, occasion
2. **Search** - Full-text search with scoring
3. **Cart Management** - Add, update, remove items, apply coupons
4. **Reviews & Ratings** - Verified purchase reviews with ratings
5. **Wishlist** - Save favorite products
6. **Order Tracking** - View order status and history
7. **Payment Methods** - Multiple payment gateway support
8. **Admin Panel** - Dashboard with analytics and management

---

## 📞 Need Help?

- Check `API_DOCS.md` for API endpoints
- Review error messages in browser console
- Check backend logs in terminal
- See `DEPLOYMENT.md` for deployment issues
- Email: support@sahelibangles.com

---

## 🎉 Congratulations!

You're now running Saheli Bangles ecommerce platform locally! 

**Next**: Deploy to production following [DEPLOYMENT.md](./DEPLOYMENT.md)

**Happy Building! 🚀**

---

**Version**: 1.0
**Last Updated**: January 2024
