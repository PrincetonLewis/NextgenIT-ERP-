# NextgenIT ERP - Enterprise Resource Planning System

🚀 **Production-ready ERP application** with modern UI, Google authentication, and real-time dashboards.

[![Status](https://img.shields.io/badge/status-production%20ready-brightgreen)]()
[![Version](https://img.shields.io/badge/version-1.0.0-blue)]()
[![License](https://img.shields.io/badge/license-MIT-green)]()

---

## ✨ Features

### 🔐 Authentication
- ✅ Email/Password signup & login
- ✅ Google Sign-In integration
- ✅ JWT token management
- ✅ Guest preview mode

### 📊 ERP Modules
- ✅ **Inventory Management** - Track products, stock levels, SKUs
- ✅ **Sales Pipeline** - Manage leads, deals, and revenue forecasting
- ✅ **Order Processing** - Create, track, and manage orders
- ✅ **Shopping Cart** - Add items, update quantities, tax calculation
- ✅ **Secure Checkout** - Razorpay payments + invoice generation
- ✅ **Analytics & Reports** - Sales trends, inventory turnover, KPIs
- ✅ **Admin Center** - Metrics, settings, invoice resend

### 🎨 User Experience
- ✅ Light/Dark theme toggle
- ✅ Responsive mobile design
- ✅ Icon-based navigation
- ✅ Real-time form validation
- ✅ Intuitive dashboard

---

## 🚀 Quick Start (5 minutes)

### One-Command Setup (Windows PowerShell)

```powershell
# Allow script execution (one-time, if needed)
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Run the startup script
cd c:\\flower\\nextgenit-erp
.\start-all.ps1
```

**That's it!** Both servers will start automatically.

### Manual Setup

**Terminal 1: Backend**
```bash
cd c:\\flower\\nextgenit-erp
npm install
npm start
```

**Terminal 2: Frontend** (new terminal)
```bash
cd c:\\flower\\nextgenit-erp\client
npm install
npm run dev
```

**Open browser:** http://localhost:5173

---

## 🔑 Login Options

- 👤 **Guest Mode**: No authentication needed
- 📧 **Email/Password**: Create account with any credentials
- 🔐 **Google Sign-In**: One-click login with Google account

---

## 📖 Complete Documentation

- **[COMPLETE_SETUP_GUIDE.md](./COMPLETE_SETUP_GUIDE.md)** - Full installation & deployment
- **[GOOGLE_AUTH_SETUP.md](./GOOGLE_AUTH_SETUP.md)** - Google OAuth configuration

---

## 🚀 Deployment

### Vercel (Frontend)
```bash
npm install -g vercel
cd client && vercel
```

### Heroku (Backend)
```bash
heroku create your-app-name
git push heroku main
```

---

## 🐛 Troubleshooting

### "Failed to load Google config"
→ Make sure backend is running on http://localhost:3000

### Port 3000 already in use
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

For more help, see [COMPLETE_SETUP_GUIDE.md](./COMPLETE_SETUP_GUIDE.md#troubleshooting)

---

## 📁 Project Structure

```
NextgenIT ERP/
├── server.js              # Server entry point
├── app.js                 # Express configuration
├── db.js                  # Database setup
├── routes/                # API endpoints
│   ├── auth.js           # Authentication
│   ├── products.js       # Products
│   ├── cart.js           # Shopping cart
│   ├── checkout.js       # Orders
│   └── ...
├── client/               # React frontend
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── App.jsx      # Root component
│   │   └── styles.css   # Global styles
│   └── vite.config.js   # Vite config with API proxy
├── .env.example         # Environment template
├── COMPLETE_SETUP_GUIDE.md
├── GOOGLE_AUTH_SETUP.md
└── README.md
```

---

## 🔌 Key API Endpoints

```bash
# Public
GET    /api/config
GET    /api/products

# Auth
POST   /api/auth/signup
POST   /api/auth/login
POST   /api/auth/google
GET    /api/auth/me         (protected)

# Orders
POST   /api/checkout/create
GET    /api/orders          (protected)

# Admin
GET    /api/admin/metrics   (protected)
POST   /api/admin/resend-invoice
```

---

## 🛠️ Technology Stack

- **Frontend:** React 18 + Vite + React Router
- **Backend:** Node.js + Express
- **Database:** NeDB (local) / MongoDB (production)
- **Auth:** JWT + Google OAuth 2.0
- **Payments:** Razorpay
- **Styling:** CSS3 with variables

---

## ✅ Checklist

- [x] Authentication (Email/Password/Google)
- [x] Inventory Management
- [x] Shopping Cart
- [x] Checkout with Razorpay
- [x] Order Processing
- [x] Analytics Dashboard
- [x] Admin Panel
- [x] Light/Dark Theme
- [x] Mobile Responsive
- [x] API Documentation

---

**Version:** 1.0.0  
**Status:** ✅ Production Ready  
**Last Updated:** April 8, 2026

For detailed setup, see [COMPLETE_SETUP_GUIDE.md](./COMPLETE_SETUP_GUIDE.md)
```

Then open http://localhost:3000

## Admin token
The demo admin token default is `admintoken123`. You can override via `ADMIN_TOKEN` env var.

## Notes
- This is a demo scaffold. Data is in-memory and not persistent.
- Next steps: add a database, proper auth, admin UI, and tests.
### Client (React) frontend
From the `client` folder you can run a dev server (requires Node/npm):

```powershell
cd c:\\flower\\nextgenit-erp\client
npm install
npm run dev
```

The React app is a simple demo that calls the backend API at `/api`. For production, configure a proxy or serve built assets from the server.

### Environment
Create a `.env` from `.env.example` and populate keys for `JWT_SECRET`, `RAZORPAY_*`, `GOOGLE_CLIENT_ID`, and Twilio values if you want to test WhatsApp.

### Notes
- This demo uses local JSON-based data stores for simplicity (nedb-promises). For production, migrate to Postgres/MySQL.
- Payments are implemented with a dummy flow; set `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` for real test mode.
- Emails use Ethereal (test SMTP); the send API returns a preview URL.
### Admin product management and uploads
- Admin product CRUD is available at `/api/admin/products` (requires `x-admin-token` header).
- Product images are uploaded to `public/uploads` and served at `/uploads/<filename>`.

### Docker
You can run the server with Docker:

```powershell
docker-compose up --build
```

This maps server port `3000` and mounts the project directory so code changes are reflected.

## Quick commands (bundled portable Node)
If you don't have Node installed system-wide but the project includes a portable Node under `node/`, use:

```powershell
cd c:\\flower\\nextgenit-erp
.\node\node-v24.12.0-win-x64\npm.cmd install --no-audit --no-fund
.\node\node-v24.12.0-win-x64\node.exe server.js
```

Run tests:

```powershell
.\node\node-v24.12.0-win-x64\npm.cmd test
```

### One-click start (Windows)
You can use the included helpers to start the server and capture logs:

PowerShell:

```powershell
.\start-server.ps1
```

Batch:

```powershell
.\start-server.bat
```

Both scripts start the server (preferring the bundled Node), create `logs/` and redirect stdout/stderr to `logs/server.out.log` and `logs/server.err.log`.


