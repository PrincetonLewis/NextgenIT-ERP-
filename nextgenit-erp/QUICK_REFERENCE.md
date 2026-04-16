# 🚀 ERP WEBSITE - Quick Reference Card

## Start Application

### Windows (Recommended)
```powershell
cd c:\\flower\\nextgenit-erp
.\start-all.ps1
```

### Manual (Any OS)
```bash
# Terminal 1: Backend
npm start

# Terminal 2: Frontend
cd client && npm run dev
```

## Access Application
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:3000
- **API Health:** http://localhost:3000/health
- **API Config:** http://localhost:3000/api/config

## Login Credentials

| Method | Username | Password | Notes |
|--------|----------|----------|-------|
| Guest | N/A | N/A | Click "Continue as guest" |
| Email | Any | Any | Auto-creates account |
| Google | N/A | N/A | Requires setup |

## Environment Setup

### Create .env file
```env
PORT=3000
NODE_ENV=development
JWT_SECRET=your_secret_key
ADMIN_TOKEN=admintoken123
GOOGLE_CLIENT_ID=your_client_id_from_google_console
```

### Setup Google OAuth (5 minutes)
1. Go to https://console.cloud.google.com/
2. Create project
3. Enable Google+ API
4. Create OAuth 2.0 credentials (Web)
5. Add authorized origins:
   - http://localhost:3000
   - http://localhost:5173
6. Copy Client ID to .env
7. Restart backend

See [GOOGLE_AUTH_SETUP.md](./GOOGLE_AUTH_SETUP.md) for details

## Common Commands

```bash
# Install dependencies
npm install
cd client && npm install && cd ..

# Build frontend
cd client && npm run build

# Run backend
npm start

# Run frontend dev
cd client && npm run dev

# Test API
curl http://localhost:3000/api/products
curl http://localhost:3000/api/config

# Clear cache (if issues)
npm cache clean --force
rm -r node_modules  # Then npm install again
```

## File Locations

```
Project Root: c:\\flower\\nextgenit-erp
Backend: c:\\flower\\nextgenit-erp\
Frontend: c:\\flower\\nextgenit-erp\client
Database: c:\\flower\\nextgenit-erp\data\
Config: c:\\flower\\nextgenit-erp\.env
```

## Module URLs

| Module | URL | Purpose |
|--------|-----|---------|
| Login | /login | Authentication |
| Home | / | Dashboard |
| Inventory | /admin/products | Product management |
| Cart | /cart | Shopping cart |
| Checkout | /checkout | Payment |
| Orders | /orders | Order history |
| Reports | /reports | Analytics |
| Admin | /admin | Admin panel |

## API Cheatsheet

```bash
# Get config
curl http://localhost:3000/api/config

# Get products
curl http://localhost:3000/api/products

# Signup
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"user","password":"pass"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"user","password":"pass"}'
# Returns: {"token":"eyJ...","user":{...}}

# Get protected endpoint (replace TOKEN)
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:3000/api/auth/me

# Admin metrics
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:3000/api/admin/metrics
```

## Troubleshooting Quick Fix

```bash
# Port in use?
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Clear node cache
npm cache clean --force

# Reinstall dependencies
rmdir /s /q node_modules
npm install

# Hard refresh browser
Ctrl+Shift+R

# Check backend running
curl http://localhost:3000/health

# Check frontend proxy working
curl http://localhost:5173/api/config
```

## File Editing

**Update authentication:**
- Backend: `routes/auth.js`
- Frontend: `client/src/pages/Login.jsx`

**Update styling:**
- Global: `client/src/styles.css`

**Add new page:**
- Create: `client/src/pages/NewPage.jsx`
- Route: `client/src/main.jsx`
- Link: `client/src/App.jsx`

**Add new API:**
- Create: `routes/newapi.js`
- Mount: `routes/index.js`

## Deployment Checklist

- [ ] Set production JWT_SECRET in .env
- [ ] Configure Google OAuth for production domain
- [ ] Build frontend: `npm run build`
- [ ] Set NODE_ENV=production
- [ ] Configure MongoDB Atlas
- [ ] Deploy frontend to Vercel/Netlify
- [ ] Deploy backend to Heroku/AWS
- [ ] Test all auth methods
- [ ] Test payment processing
- [ ] Monitor logs

## Documentation

- Full Setup: [COMPLETE_SETUP_GUIDE.md](./COMPLETE_SETUP_GUIDE.md)
- Google Auth: [GOOGLE_AUTH_SETUP.md](./GOOGLE_AUTH_SETUP.md)
- Main README: [README.md](./README.md)

## Support Resources

- React Docs: https://react.dev
- Express Docs: https://expressjs.com
- Vite Docs: https://vitejs.dev
- Google OAuth: https://developers.google.com/identity/gsi/web

---

**Last Updated:** April 8, 2026
**Version:** 1.0.0


