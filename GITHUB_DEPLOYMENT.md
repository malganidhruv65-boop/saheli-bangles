# 🚀 Deploy Saheli Bangles to GitHub & Go Live

Complete step-by-step guide to deploy your ecommerce website using GitHub and make it live on the internet.

---

## Step 1: Install Git

### Option A: Direct Download (Recommended)
1. Go to [git-scm.com](https://git-scm.com/download/win)
2. Click "Download for Windows"
3. Run the installer
4. Follow the installation wizard (use default settings)
5. Restart your computer

### Option B: Using Chocolatey (if installed)
```powershell
choco install git
```

**Verify Installation:**
```powershell
git --version
# Should show: git version X.X.X
```

---

## Step 2: Configure Git Locally

After installing Git, open PowerShell and run:

```powershell
# Set your name (use your real name)
git config --global user.name "Your Name"

# Set your email (use the same email as GitHub)
git config --global user.email "your-email@gmail.com"

# Verify configuration
git config --global --list
```

---

## Step 3: Create GitHub Account

1. Go to [github.com](https://github.com)
2. Click "Sign up"
3. Enter your email and create password
4. Choose free plan
5. Verify your email
6. You now have a GitHub account! ✅

---

## Step 4: Initialize Git Repository Locally

Navigate to your project and initialize Git:

```powershell
# Navigate to your project
cd c:\Users\malga\OneDrive\Desktop\saheli-bangles

# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Complete Saheli Bangles ecommerce platform"

# Verify
git log --oneline
```

---

## Step 5: Create GitHub Repository

1. **Go to GitHub Dashboard**
   - Log in to [github.com](https://github.com)
   - Click "+" menu → "New repository"

2. **Repository Settings**
   - Repository name: `saheli-bangles` (or your preferred name)
   - Description: "Artificial bangles and jewelry ecommerce platform"
   - Public (so it's accessible)
   - Click "Create repository"

3. **You'll see instructions** - Copy the commands shown

---

## Step 6: Push Code to GitHub

Run these commands in PowerShell:

```powershell
# Navigate to project
cd c:\Users\malga\OneDrive\Desktop\saheli-bangles

# Add remote origin (replace USERNAME with YOUR GitHub username)
git remote add origin https://github.com/USERNAME/saheli-bangles.git

# Rename branch to main
git branch -M main

# Push code to GitHub
git push -u origin main

# Verify
git remote -v
# Should show your GitHub URLs
```

✅ **Your code is now on GitHub!** Visit: `https://github.com/USERNAME/saheli-bangles`

---

## Step 7: Deploy Backend to Render

### Create Render Account
1. Go to [render.com](https://render.com)
2. Click "Sign up" → Choose "GitHub"
3. Connect your GitHub account
4. Authorize Render

### Deploy Backend

1. **Create New Service**
   - Click "+" → "New Web Service"
   - Select "GitHub"
   - Find and connect `saheli-bangles` repo

2. **Configure Service**
   ```
   Name: saheli-bangles-backend
   Environment: Node
   Region: Singapore (closest to India)
   Build Command: npm install
   Start Command: npm start
   Root Directory: backend
   ```

3. **Add Environment Variables**
   - Click "Environment"
   - Add these variables:
   ```
   PORT=10000
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/saheli-bangles?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-jwt-key-here
   CLIENT_URL=https://saheli-bangles.vercel.app
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait 3-5 minutes for deployment
   - Get your backend URL: `https://saheli-bangles-backend.onrender.com`

---

## Step 8: Deploy Frontend to Vercel

### Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign up" → Choose "GitHub"
3. Connect your GitHub account

### Deploy Frontend

1. **Import Project**
   - Click "Add New..." → "Project"
   - Select `saheli-bangles` repository
   - Click "Import"

2. **Configure**
   - Framework: "Other"
   - Root Directory: `frontend`
   - Build Command: (leave empty)
   - Install Command: (leave empty)

3. **Environment Variables**
   - Click "Environment Variables"
   - Add:
   ```
   REACT_APP_API_URL=https://saheli-bangles-backend.onrender.com/api
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Get your frontend URL: `https://saheli-bangles.vercel.app`

---

## Step 9: Setup MongoDB Atlas (Database)

### Create MongoDB Account
1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Click "Try Free"
3. Create account with GitHub or email
4. Verify email

### Create Cluster

1. **Build a Database**
   - Click "Build a Database"
   - Choose "M0 Free" tier
   - Cloud Provider: AWS
   - Region: **ap-south-1** (Mumbai - closest to India)
   - Click "Create"

2. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Username: `saheli_admin`
   - Password: (generate secure password - save it!)
   - Built-in Role: "Atlas Admin"
   - Click "Add User"

3. **Configure Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Add IP: `0.0.0.0/0` (allow all)
   - Click "Confirm"

4. **Get Connection String**
   - Click "Connect" on your cluster
   - Select "Drivers"
   - Copy the connection string
   - Replace `<username>` and `<password>`
   - This is your `MONGODB_URI`

---

## Step 10: Update Backend with Database URI

After getting MongoDB connection string:

1. **Go to Render Dashboard**
   - Select your backend service
   - Click "Environment"
   - Update `MONGODB_URI` with your MongoDB Atlas connection string
   - Click "Save"
   - Service will auto-redeploy

2. **Seed Database with Sample Products**
   ```powershell
   # In your local backend
   cd backend
   npm install
   node scripts/seedData.js
   ```

---

## 🎉 Your Live Website URLs

After deployment:

| Component | URL |
|-----------|-----|
| **Frontend (Store)** | `https://saheli-bangles.vercel.app` |
| **Backend (API)** | `https://saheli-bangles-backend.onrender.com` |
| **GitHub Code** | `https://github.com/USERNAME/saheli-bangles` |

---

## ✅ Final Checklist

- [ ] Git installed and configured
- [ ] GitHub account created
- [ ] Code pushed to GitHub
- [ ] Render account created
- [ ] Backend deployed to Render
- [ ] Vercel account created
- [ ] Frontend deployed to Vercel
- [ ] MongoDB Atlas cluster created
- [ ] Database URI configured
- [ ] Environment variables set
- [ ] Sample data seeded
- [ ] Website is LIVE! 🚀

---

## 🔄 Making Updates

After deployment, here's how to update your website:

```powershell
# 1. Make changes to your code locally

# 2. Commit changes
git add .
git commit -m "Description of changes"

# 3. Push to GitHub
git push origin main

# 4. Services auto-deploy (visible in dashboards)
# - Render: Auto-deploys backend in 1-2 minutes
# - Vercel: Auto-deploys frontend in 1-2 minutes
```

---

## 🧪 Test Your Live Site

1. Visit: `https://saheli-bangles.vercel.app`
2. Click "Products" → Should load from backend
3. Try search and filters
4. Test "Add to Cart" functionality
5. Create an account and login

**Everything working? Congratulations! Your website is LIVE!** 🎊

---

## 💡 Pro Tips

### Custom Domain (Optional)
Want `www.sahelibangles.com` instead of `.vercel.app`?

1. Buy domain from Namecheap, GoDaddy, or Google Domains
2. In Vercel: Settings → Domains → Add custom domain
3. Update DNS records as instructed
4. Wait 24-48 hours for propagation

### Enable HTTPS
- Already done! Both Vercel and Render use HTTPS by default

### Monitor Your Website
- **Vercel Dashboard**: View analytics and logs
- **Render Dashboard**: Check backend health and logs
- **MongoDB Atlas**: Monitor database performance

---

## 🆘 Troubleshooting

### Backend Not Connecting
- [ ] Check `MONGODB_URI` is correct
- [ ] Check MongoDB whitelist includes Render IP
- [ ] Verify environment variables are set
- [ ] Check Render logs for errors

### Frontend API Errors
- [ ] Update `REACT_APP_API_URL` in Vercel
- [ ] Backend service must be running
- [ ] Check CORS is enabled in backend

### Page Won't Load
- [ ] Check internet connection
- [ ] Clear browser cache (Ctrl+Shift+Delete)
- [ ] Check Vercel deployment logs
- [ ] Try incognito/private window

### Database Connection Timeout
- [ ] Verify IP is whitelisted
- [ ] Check connection string is correct
- [ ] MongoDB Atlas must have cluster running

---

## 📞 Support Links

- **GitHub Help**: github.com/features/actions
- **Render Docs**: render.com/docs
- **Vercel Docs**: vercel.com/docs
- **MongoDB Docs**: docs.mongodb.com

---

## 🚀 Next Steps

1. ✅ Get your site live (this guide)
2. Setup custom domain (if needed)
3. Integrate real payment gateway (Razorpay)
4. Setup email notifications
5. Monitor and optimize
6. Marketing and promotion!

---

**Your Saheli Bangles ecommerce store is now LIVE on the internet!** 🎉

**Share your site with friends:**
```
Visit my new jewelry store: https://saheli-bangles.vercel.app
```

---

**Questions?** Check the documentation files:
- `README.md` - Project overview
- `API_DOCS.md` - API reference
- `DEPLOYMENT.md` - More deployment details

**Happy selling!** 💎✨
