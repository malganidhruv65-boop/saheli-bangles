# Saheli Bangles - Deployment Guide

This guide covers deploying the Saheli Bangles ecommerce application to production on cloud platforms.

## Table of Contents
1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Deploy Backend to Render](#deploy-backend-to-render)
3. [Deploy Frontend to Vercel](#deploy-frontend-to-vercel)
4. [Setup MongoDB Atlas](#setup-mongodb-atlas)
5. [Configure Payment Gateway](#configure-payment-gateway)
6. [Setup HTTP/HTTPS](#setup-httpshttps)
7. [Monitoring & Logging](#monitoring--logging)
8. [Troubleshooting](#troubleshooting)

---

## Pre-Deployment Checklist

Before deploying, ensure:

- [ ] All code is committed to GitHub repository
- [ ] `.env` file is NOT committed (only `.env.example` is in repo)
- [ ] All dependencies are listed in `package.json`
- [ ] Backend tests pass locally
- [ ] Frontend loads without errors
- [ ] Database migrations are ready
- [ ] Payment gateway keys are obtained
- [ ] Domain name is registered (optional)
- [ ] SSL certificate is prepared

---

## Deploy Backend to Render

### Step 1: Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with Google or GitHub
3. Create an account

### Step 2: Connect GitHub Repository

```bash
# Create GitHub repository
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/saheli-bangles.git
git push -u origin main
```

### Step 3: Deploy on Render

1. **Create New Service**
   - Click "New +" → "Web Service"
   - Select "GitHub"
   - Search and connect `saheli-bangles` repository
   - Authorize Render

2. **Configure Service**
   
   | Setting | Value |
   |---------|-------|
   | Name | `saheli-bangles-backend` |
   | Environment | `Node` |
   | Build Command | `npm install` |
   | Start Command | `npm start` or `node backend/server.js` |
   | Root Directory | `backend/` |

3. **Add Environment Variables**
   
   Click "Environment" and add:

   ```
   PORT=10000
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster.mongodb.net/saheli-bangles?retryWrites=true&w=majority
   JWT_SECRET=generate-a-strong-secret-key-here
   CLIENT_URL=https://your-frontend-domain.vercel.app
   RAZORPAY_KEY_ID=your_razorpay_key
   RAZORPAY_KEY_SECRET=your_razorpay_secret
   STRIPE_SECRET_KEY=your_stripe_secret_key
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-specific-password
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (3-5 minutes)
   - You'll get a URL like: `https://saheli-bangles-backend.onrender.com`

### Step 4: Test Backend
```bash
# Test API endpoint
curl https://saheli-bangles-backend.onrender.com/api/products
```

---

## Deploy Frontend to Vercel

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Prepare Frontend

1. Update API URL in `frontend/js/api.js`:

```javascript
// Change this:
const API_URL = 'http://localhost:5000/api';

// To this:
const API_URL = 'https://saheli-bangles-backend.onrender.com/api';
```

2. Create `frontend/vercel.json`:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Step 3: Deploy via Vercel

```bash
cd frontend
vercel

# Follow prompts:
# - Link to existing project? → No (create new)
# - What's your project's name? → saheli-bangles
# - In which directory is your code? → ./
# - Want to override the settings? → No
```

### Step 4: Configure Production Settings

1. After first deploy, go to Vercel dashboard
2. Project → Settings → Environment Variables
3. Add:

```
REACT_APP_API_URL=https://saheli-bangles-backend.onrender.com/api
```

4. Redeploy:

```bash
vercel --prod
```

**Frontend URL**: `https://saheli-bangles.vercel.app`

---

## Setup MongoDB Atlas

### Step 1: Create MongoDB Atlas Account

1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create account
3. Verify email

### Step 2: Create Cluster

1. Click "Build a Database"
2. Choose "M0 Free" tier
3. Select Cloud Provider: `AWS`
4. Select Region: `ap-south-1` (Mumbai, India)
5. Click "Create Cluster"

### Step 3: Configure Database Access

1. Go to "Database Access"
2. Click "Add New Database User"
3. Username: `saheli_admin`
4. Password: Generate secure password (save it!)
5. Built-in Role: `Atlas Admin`
6. Click "Add User"

### Step 4: Configure Network Access

1. Go to "Network Access"
2. Click "Add IP Address"
3. Add: `0.0.0.0/0` (allow all - for development)
4. Or add specific IP addresses for production
5. Click "Confirm"

### Step 5: Get Connection String

1. Click "Connect" on cluster
2. Select "Drivers"
3. Node.js version: 4.1+
4. Copy connection string:

```
mongodb+srv://saheli_admin:PASSWORD@cluster.mongodb.net/saheli-bangles?retryWrites=true&w=majority
```

5. Replace `PASSWORD` with actual password
6. Add to Render environment variables

### Step 6: Seed Database

```bash
# Connect to backend and run seed script
cd backend
node scripts/seedData.js
```

---

## Configure Payment Gateway

### Razorpay Integration (Recommended for India)

#### Step 1: Create Razorpay Account

1. Go to [razorpay.com](https://razorpay.com)
2. Generate account (for merchants in India)
3. Verify email and phone
4. Complete KYC verification

#### Step 2: Get API Keys

1. Dashboard → Settings → API Keys
2. Copy:
   - Key ID (for checkout)
   - Key Secret (for verification)

#### Step 3: Add to Environment Variables

```
RAZORPAY_KEY_ID=rzp_test_XXXXXXXXXX
RAZORPAY_KEY_SECRET=XXXXXXXXXX
```

#### Step 4: Integrate in Frontend

1. Edit `frontend/checkout.html`
2. Add Razorpay script:

```html
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
```

3. Create order on backend, get order ID
4. Initialize Razorpay checkout with order ID
5. After payment, verify signature on backend

### Stripe Integration (International)

1. Create account at [stripe.com](https://stripe.com)
2. Get API keys (Test & Live)
3. Add to environment variables
4. Integrate in frontend checkout flow

---

## Setup HTTP/HTTPS

### Render (Automatic)

Render automatically provides HTTPS on `*.onrender.com` domain.

### Custom Domain

1. **In Render Dashboard**
   - Project → Settings → Custom Domains
   - Add your domain: `api.sahelibangles.com`
   - Update DNS records as instructed

2. **In Vercel Dashboard**
   - Settings → Domains
   - Add your domain: `www.sahelibangles.com`
   - Update DNS records

3. **Update CORS**
   
   In backend `.env`:
   ```
   CLIENT_URL=https://www.sahelibangles.com
   ```

---

## Monitoring & Logging

### Render Logs

```bash
# View logs in dashboard
1. Go to Render project
2. Click "Logs" tab
3. View real-time logs
```

### Error Tracking (Sentry - Optional)

```bash
# Install Sentry
npm install @sentry/node @sentry/tracing

# Add to server.js
const Sentry = require("@sentry/node");
Sentry.init({ dsn: "YOUR_SENTRY_DSN" });
```

### Database Monitoring

- Log in to MongoDB Atlas
- Dashboard shows:
  - Connections count
  - Read/Write operations
  - Storage usage
  - Backup status

---

## Production Checklist

- [ ] Backend is running on Render
- [ ] Frontend is running on Vercel
- [ ] MongoDB Atlas has production data
- [ ] CORS is properly configured
- [ ] Payment gateway is tested
- [ ] Environment variables are secure
- [ ] SSL/HTTPS is enabled
- [ ] Monitoring is setup
- [ ] Backups are scheduled
- [ ] Error logs are being tracked

---

## Troubleshooting

### Backend Service Crashes

1. Check logs in Render dashboard
2. Common issues:
   - MongoDB connection failed → Check MONGODB_URI
   - Port already in use → Change PORT in .env
   - Missing environment variables → Add to dashboard

### Frontend Not Loading

1. Check Vercel deployment logs
2. Clear browser cache (Ctrl+Shift+Delete)
3. Verify API_URL in `frontend/js/api.js`

### CORS Errors

**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solution**:
```javascript
// In backend server.js
const cors = require('cors');
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));
```

### Payment Gateway Not Working

1. Check API keys in `.env`
2. Verify IP is whitelisted
3. Test in sandbox mode first
4. Check webhook configuration

### Database Connection Timeout

1. Check MongoDB Atlas IP whitelist
2. Verify MONGODB_URI string
3. Ensure user has proper permissions
4. Test connection with MongoDB Compass

```bash
# Test with MongoDB Compass
# Paste connection string from Atlas
# Should connect successfully
```

---

## Performance Optimization (Optional)

### Enable Caching

```javascript
// In backend routes
router.get('/products', (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600');
  // ... rest of handler
});
```

### Database Indexing

MongoDB indexes should already be created in models. Check status:

```bash
# Connect to MongoDB and run:
db.products.getIndexes()
db.users.getIndexes()
```

### CDN for Static Assets

1. Use Vercel built-in CDN for frontend
2. Images automatically cached and optimized
3. No additional setup needed

---

## Backup Strategy

### Automatic Backups (MongoDB Atlas)

1. Atlas → Backup → Backup Settings
2. Enable continuous backup
3. Retention: 35 days (free tier)

### Manual Backup

```bash
# Export data
mongodump --uri="mongodb+srv://user:password@cluster.mongodb.net/saheli-bangles"

# Import data
mongorestore --uri="mongodb+srv://user:password@cluster.mongodb.net/saheli-bangles" ./dump
```

---

## Support & Maintenance

For issues:
1. Check Render/Vercel documentation
2. Review error logs
3. Test in development first
4. Contact support if needed

---

**Deployment Completed! 🎉**

Your Saheli Bangles ecommerce application is now live on the internet!

- **Backend API**: `https://saheli-bangles-backend.onrender.com`
- **Frontend Store**: `https://saheli-bangles.vercel.app`
- **Database**: MongoDB Atlas (ap-south-1)
