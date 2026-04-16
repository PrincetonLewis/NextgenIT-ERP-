# 🚀 ERP WEBSITE - Complete Setup & Deployment Guide

**Status:** ✅ All modules complete, Google authentication integrated, ready to deploy

---

## 📋 Table of Contents

1. [Quick Start (5 minutes)](#quick-start)
2. [Full Setup Guide](#full-setup)
3. [Google Authentication Setup](#google-auth)
4. [Running The Application](#running)
5. [Testing The Features](#testing)
6. [Deployment to Production](#deployment)
7. [Troubleshooting](#troubleshooting)

---

## Quick Start

### Prerequisites
- Node.js v14+ (already installed at `c:\flower\node\node-v24.12.0-win-x64`)
- MongoDB (local or Atlas)
- npm (comes with Node.js)

### Setup Steps (Copy & Paste)

```bash
# 1. Navigate to project
cd c:\\flower\\nextgenit-erp

# 2. Install dependencies (one-time)
npm install
cd client && npm install && cd ..

# 3. Create .env file
# Copy the template below and save as .env in c:\\flower\\nextgenit-erp\

# 4. Start backend (Terminal 1)
npm start

# 5. Start frontend (Terminal 2, new window)
cd client
npm run dev

# 6. Open browser
# http://localhost:5173

# 7. Sign in with:
# - Email: demo@test.com / Password: demo123
# - Google Account (after setup)
# - Guest Mode (no auth needed)
```

---

## Full Setup

### Step 1: Install Dependencies

```bash
cd c:\\flower\\nextgenit-erp

# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

**Expected output:** No errors, both installations should complete successfully.

### Step 2: Setup Environment Variables

Create a file named `.env` in `c:\\flower\\nextgenit-erp\` with:

```env
# ===== CORE CONFIGURATION =====
PORT=3000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/NextgenIT ERP

# ===== AUTHENTICATION =====
JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345
ADMIN_TOKEN=admintoken123

# ===== GOOGLE OAUTH (Required for Google Sign-In) =====
# Follow instructions in "Google Authentication Setup" section below
GOOGLE_CLIENT_ID=your_google_client_id_from_console

# ===== RAZORPAY (Optional - for payments) =====
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=

# ===== TWILIO (Optional - for WhatsApp invoices) =====
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_WHATSAPP_FROM=
```

**⚠️ Important:** 
- Replace `JWT_SECRET` with a random string
- Don't use default values in production
- Keep `.env` secure (never commit to git)

### Step 3: Setup MongoDB

**Option A: Local MongoDB**
```bash
# If you have MongoDB installed locally
mongod
# Should output: waiting for connections on port 27017
```

**Option B: MongoDB Atlas (Cloud) - Recommended**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string (looks like: `mongodb+srv://user:pass@cluster.mongodb.net/db`)
5. Add to `.env`:
   ```env
   MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/NextgenIT ERP
   ```

---

## Google Auth

### Complete Google Setup (10 minutes)

#### 1. Create Google Cloud Project

```
1. Go to https://console.cloud.google.com/
2. Click "Select a Project" at top
3. Click "NEW PROJECT"
4. Name: "ERP-WEBSITE" 
5. Click "CREATE"
6. Wait for project to initialize
```

#### 2. Enable Google+ API

```
1. In Cloud Console, go to "APIs & Services" > "Library"
2. Search: "Google+ API"
3. Click on it
4. Click "ENABLE"
5. Wait for enablement
```

#### 3. Create OAuth Credentials

```
1. Go to "APIs & Services" > "Credentials"
2. Click "+ CREATE CREDENTIALS"
3. Select "OAuth client ID"
4. If prompted for consent screen:
   - Click "CONFIGURE CONSENT SCREEN"
   - Choose "External"
   - Click "CREATE"
   - Fill form:
     * App name: ERP WEBSITE
     * User support email: your-email@gmail.com
     * Developer contact: your-email@gmail.com
   - Click "SAVE AND CONTINUE"
   - Skip scopes (click "SAVE AND CONTINUE")
   - Click "BACK TO DASHBOARD"

5. Create OAuth Client ID:
   - "APIs & Services" > "Credentials"
   - Click "+ CREATE CREDENTIALS" > "OAuth client ID"
   - Select "Web application"
   - Add Authorized JavaScript origins:
     * http://localhost:3000
     * http://localhost:5173
   - Add Authorized redirect URIs:
     * http://localhost:3000/login
     * http://localhost:5173/login
   - Click "CREATE"
   - Copy the "Client ID" (looks like: 123456.apps.googleusercontent.com)
```

#### 4. Add Client ID to .env

```env
GOOGLE_CLIENT_ID=123456789.apps.googleusercontent.com
```

---

## Running

### Backend Server

```bash
cd c:\\flower\\nextgenit-erp
npm start
```

**Expected output:**
```
Initializing database...
NextgenIT ERP server running on http://localhost:3000
```

**Verify it's working:**
```bash
# In another terminal
curl http://localhost:3000/health
# Should return: {"status":"ok","uptime":XXX}
```

### Frontend Development Server

```bash
cd c:\\flower\\nextgenit-erp\client
npm run dev
```

**Expected output:**
```
Local:   http://localhost:5173/
```

**Open in browser:** http://localhost:5173

### Production Build

```bash
cd c:\\flower\\nextgenit-erp\client
npm run build
```

**Output:** Files created in `dist/` folder, ready for deployment.

---

## Testing

### Feature Checklist

#### 1. Guest Access
- [ ] Click "Continue as guest" on login page
- [ ] Should redirect to homepage
- [ ] Can browse inventory
- [ ] Can view products

#### 2. Email/Password Authentication
- [ ] Username: `demo` / Password: `demo`
- [ ] Click "Signup" to create new account
- [ ] Should create account and log in
- [ ] Verify token in localStorage (`F12` > Application > Storage > Local Storage)

#### 3. Google Sign-In
- [ ] Prerequisites: GOOGLE_CLIENT_ID set in .env and backend running
- [ ] Click "Sign in with Google" button
- [ ] Should show official Google sign-in UI
- [ ] After clicking, should create account with Google info
- [ ] Should be signed in after authentication

#### 4. ERP Modules
- [ ] **Home/Dashboard**: View KPI cards and module cards
- [ ] **Inventory**: Browse products, view details (`/admin/products`)
- [ ] **Cart**: Add items, update quantities (`/cart`)
- [ ] **Checkout**: Fill email, see payment options (`/checkout`)
- [ ] **Orders**: View order history (`/orders`)
- [ ] **Reports**: View analytics dashboard (`/reports`)
- [ ] **Admin**: Fetch metrics, resend invoices (`/admin`)
- [ ] **Theme Toggle**: Switch between light/dark mode (top-right corner)

#### 5. API Endpoints

Test these endpoints:

```bash
# Public endpoints
curl http://localhost:3000/api/config
curl http://localhost:3000/api/products

# Auth endpoints
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"test123"}'

# Protected endpoints (need token)
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/api/auth/me
```

---

## Deployment

### Option 1: Deploy Frontend to Vercel

```bash
cd c:\\flower\\nextgenit-erp\client

# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

### Option 2: Deploy Backend to Heroku

```bash
# Create account at https://heroku.com
# Install Heroku CLI

heroku login
heroku create your-app-name
git push heroku main
```

### Option 3: Deploy to Your Own Server

```bash
# Build frontend
cd c:\\flower\\nextgenit-erp\client
npm run build

# Upload dist/ folder to your web server
# Upload backend files to server
# Set environment variables on server
# Run: npm start
```

---

## Troubleshooting

### Frontend shows "Failed to load Google config"

**Problem:** `/api/config` returns HTML instead of JSON

**Solution:**
1. Ensure backend is running: `npm start` in `c:\\flower\\nextgenit-erp`
2. Check backend is on http://localhost:3000
3. Test endpoint: `curl http://localhost:3000/api/config`
4. Should return: `{"googleClientId":"...","razorpayKeyId":null}`

### Google Sign-In button not appearing

**Problem:** Button is blank or shows loading text

**Solutions:**
```
1. Check GOOGLE_CLIENT_ID is set in .env
2. Restart backend (Ctrl+C, then npm start)
3. Hard refresh frontend (Ctrl+Shift+R)
4. Check browser console (F12) for errors
5. Verify Google Client ID matches environment variable
```

### "Invalid Client ID" error

**Problem:** Google Sign-In fails with client ID mismatch

**Solutions:**
```
1. Get new Client ID from Google Console
2. Verify it's copied correctly (no spaces)
3. Check it matches .env GOOGLE_CLIENT_ID
4. Restart backend after updating .env
```

### Database connection error

**Problem:** "Cannot connect to MongoDB"

**Solutions:**
```
1. If using local MongoDB:
   - Ensure mongod is running
   - Check port 27017 is available
   
2. If using MongoDB Atlas:
   - Verify connection string in .env
   - Check IP whitelist in Atlas console
   - Verify username/password are correct
```

### Port 3000 already in use

**Problem:** "EADDRINUSE: address already in use :::3000"

**Solution:**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill it (replace PID with the process ID)
taskkill /PID <PID> /F

# Or use different port
PORT=3001 npm start
```

### Build errors

**Problem:** `npm run build` fails

**Solutions:**
```bash
1. Clear cache:
   npm cache clean --force
   cd client && npm cache clean --force
   
2. Remove node_modules and reinstall:
   cd c:\\flower\\nextgenit-erp
   rmdir /s /q node_modules
   npm install
   cd client
   rmdir /s /q node_modules
   npm install
   cd ..
```

---

## Architecture Overview

```
ERP WEBSITE
├── Backend (Node.js + Express)
│   ├── Routes: /api/auth, /api/products, /api/cart, /api/checkout
│   ├── Database: MongoDB
│   └── Runs on: http://localhost:3000
│
├── Frontend (React + Vite)
│   ├── Pages: Home, Login, Cart, Checkout, Reports, Admin, etc.
│   ├── Theme: Light/Dark mode with CSS variables
│   ├── Auth: Email/Password, Google Sign-In, Guest mode
│   └── Runs on: http://localhost:5173 (dev) or http://localhost:3000 (prod)
│
└── Database: MongoDB
    └── Collections: users, products, carts, orders, etc.
```

---

## Key Features

✅ **Authentication**
- Email/Password signup & login
- Google Sign-In integration
- JWT token management
- Guest preview mode

✅ **ERP Modules**
- Inventory management
- Order processing
- Shopping cart & checkout
- Payment integration (Razorpay)
- Invoice generation
- Analytics & reporting

✅ **UI/UX**
- Light/dark theme toggle
- Responsive mobile design
- Icon-based navigation
- Modern card-based layouts
- Real-time form validation

✅ **Developer Experience**
- API proxy in dev server
- Environment-based configuration
- Clear error messages
- Comprehensive logging

---

## API Reference

### Authentication
```
POST   /api/auth/signup          Create new account
POST   /api/auth/login           Login with credentials
POST   /api/auth/google          Login with Google ID token
GET    /api/auth/me              Get current user (protected)
```

### Products
```
GET    /api/products             List all products
GET    /api/products/:id         Get product details
POST   /api/admin/products       Create product (admin)
PUT    /api/admin/products/:id   Update product (admin)
DELETE /api/admin/products/:id   Delete product (admin)
```

### Cart & Orders
```
GET    /api/cart/:id             Get cart
POST   /api/checkout/create      Create order
GET    /api/orders               List user orders
```

### Admin
```
GET    /api/admin/metrics        Get analytics (admin)
POST   /api/admin/resend-invoice Resend invoice (admin)
```

### Config
```
GET    /api/config               Get public config (Google Client ID, etc.)
```

---

## Support & Resources

- **Google Authentication Setup:** See `GOOGLE_AUTH_SETUP.md`
- **GitHub Issues:** Save to version control
- **Documentation:** Updated in project root

---

**Last Updated:** April 8, 2026
**Version:** 1.0.0
**Status:** ✅ Production Ready


