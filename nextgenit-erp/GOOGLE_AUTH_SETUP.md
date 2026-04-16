# Google Authentication Setup Guide

This guide explains how to set up Google Sign-In for the ERP WEBSITE application.

## Overview

Google Authentication is a secure, one-click login method that allows users to sign in using their Google account. The implementation uses:
- **Google Sign-In Library** (ID tokens via JSO flow)
- **Backend verification** via Google's tokeninfo endpoint
- **Automatic user creation/lookup** in the database

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on the **Select Project** dropdown at the top
3. Click **NEW PROJECT**
4. Enter project name: `ERP-WEBSITE` (or your preferred name)
5. Click **CREATE**
6. Wait for the project to be created (you'll see a notification in the top right)

## Step 2: Enable Google+ API

1. In the Cloud Console, go to **APIs & Services** > **Library**
2. Search for **Google+ API**
3. Click on **Google+ API**
4. Click **ENABLE**

## Step 3: Create OAuth 2.0 Credentials

1. Go to **APIs & Services** > **Credentials**
2. Click **+ CREATE CREDENTIALS** at the top
3. Select **OAuth client ID**
4. If prompted, configure the OAuth consent screen first:
   - Click **CONFIGURE CONSENT SCREEN**
   - Select **External** user type
   - Click **CREATE**
   - Fill in required fields:
     - **App name**: ERP WEBSITE
     - **User support email**: your-email@example.com
     - **Developer contact**: your-email@example.com
   - Click **SAVE AND CONTINUE**
   - Skip optional scopes (not needed)
   - Click **SAVE AND CONTINUE** on summary
   - Click **BACK TO DASHBOARD**

5. Now create the OAuth client ID:
   - Go back to **APIs & Services** > **Credentials**
   - Click **+ CREATE CREDENTIALS** > **OAuth client ID**
   - Select **Web application** as the application type
   - Under **Authorized JavaScript origins**, add:
     ```
     http://localhost:3000
     http://localhost:5173
     ```
   - Under **Authorized redirect URIs**, add:
     ```
     http://localhost:3000/login
     http://localhost:5173/login
     ```
   - Click **CREATE**

6. Copy your **Client ID** (you'll see a popup with the credentials)

## Step 4: Configure Environment Variables

1. Navigate to the project root: `cd c:\\flower\\nextgenit-erp`
2. Create or edit the `.env` file (copy from `.env.example` if it doesn't exist)
3. Add or update the Google Client ID:
   ```
   GOOGLE_CLIENT_ID=your_copied_client_id_here
   ```
4. Save the file

## Step 5: Test Google Sign-In

### Local Development (localhost:5173)

1. Make sure the backend server is running:
   ```bash
   cd c:\\flower\\nextgenit-erp
   npm start
   ```

2. Start the frontend dev server (in a new terminal):
   ```bash
   cd c:\\flower\\nextgenit-erp\client
   npm run dev
   ```

3. Open browser: `http://localhost:5173/login`

4. You should see the Google Sign-In button rendered below the email/password form

5. Click the Google button and sign in with your Google account

### Testing the Backend

To verify the backend is correctly configured:

```bash
curl http://localhost:3000/api/config
```

You should see output similar to:
```json
{
  "googleClientId": "your-client-id-123456.apps.googleusercontent.com",
  "razorpayKeyId": null
}
```

If `googleClientId` is `null`, the environment variable is not set correctly.

## Step 6: Production Deployment

When deploying to production:

1. **Update authorized origins and redirect URIs:**
   - Go to Google Cloud Console > APIs & Services > Credentials
   - Click on your OAuth 2.0 client ID
   - Add your production domain:
     ```
     https://your-domain.com
     https://www.your-domain.com
     ```
   - Add redirect URIs:
     ```
     https://your-domain.com/login
     https://www.your-domain.com/login
     ```

2. **Set environment variable on production server:**
   ```bash
   export GOOGLE_CLIENT_ID=your_client_id_from_google_console
   ```

3. **Ensure HTTPS is enabled** - Google Sign-In requires HTTPS in production

## How It Works

### Client Flow

1. User clicks "Sign in with Google" button
2. Google Sign-In library initializes with your Client ID
3. User completes Google authentication (if not already signed in)
4. Google returns an `id_token` (JWT) to the client
5. Frontend sends `id_token` to backend at `/api/auth/google`

### Backend Flow

1. Backend receives `id_token`
2. Verifies the token with Google's tokeninfo endpoint
3. Extracts user information (email, Google ID)
4. Looks up user in database by `google_id`
5. If user doesn't exist, creates new user with email as username
6. Generates JWT token for session
7. Returns token to client

### Session Management

- Token is stored in `localStorage` as `token`
- Token is valid for 7 days (configured in `JWT_SECRET`)
- User is automatically logged in if token exists
- Guest mode is available without authentication

## Troubleshooting

### Google Button Not Showing

```
Issue: Button is blank or shows loading text
Solution: 
- Check browser console for errors
- Verify GOOGLE_CLIENT_ID is set in .env
- Verify backend /api/config endpoint returns correct Client ID
- Check that Google Sign-In script is loaded (check Network tab)
```

### "Google Client ID not configured" Error

```
Issue: Error message appears when clicking Google button
Solution:
- Verify .env file contains GOOGLE_CLIENT_ID
- Restart backend server after changing .env
- Check backend logs for errors
```

### Token Verification Failed Error

```
Issue: Backend returns "invalid token" or "aud mismatch"
Solution:
- Ensure Client ID in .env matches the one from Google Console
- Verify you're using the same Client ID for initialization
- Check that the token hasn't expired
```

### CORS or Request Blocked Error

```
Issue: Browser console shows CORS errors
Solution:
- Google Sign-In makes requests to Google's servers, not your backend
- If blocked, check if your network/firewall allows Google APIs
- Verify authorized JavaScript origins in Google Console
```

## API Endpoints

### Get Config (Public)
```
GET /api/config
Returns: { googleClientId, razorpayKeyId }
```

### Google Sign-In (Public)
```
POST /api/auth/google
Body: { id_token: "token_from_google" }
Returns: { token, user: { id, username, email } }
```

### Verify User Session (Protected)
```
GET /api/auth/me
Headers: { Authorization: "Bearer {token}" }
Returns: { id, username, email, created_at }
```

## Security Best Practices

1. **Always use HTTPS in production** - Google Sign-In requires it
2. **Keep Client ID safe** - Don't expose Client Secret in frontend code
3. **Verify tokens on backend** - Don't trust client-side verification
4. **Set appropriate token expiry** - 7 days is reasonable; adjust as needed
5. **Use environment variables** - Never hardcode credentials in code
6. **Monitor failed sign-ins** - Log and alert on repeated failures
7. **Rotate secrets periodically** - Create new credentials every 6-12 months

## Additional Resources

- [Google Sign-In for Web Documentation](https://developers.google.com/identity/gsi/web)
- [Google Cloud Console](https://console.cloud.google.com/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc7519)
- [OAuth 2.0 Security Best Practices](https://tools.ietf.org/html/draft-ietf-oauth-security-topics)


