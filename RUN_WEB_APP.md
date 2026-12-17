# Run the Interactive Web App 🚀

This guide shows you how to start the visual, interactive learning platform.

## Prerequisites

- Node.js installed on your system
- npm (comes with Node.js)

## Quick Start

### Step 1: Install Dependencies

```bash
cd /Users/snappfood/Desktop/authentication
npm install express express-session
```

### Step 2: Start the Server

```bash
node app.js
```

You should see:

```
🚀 Authentication Learning Platform
📱 Open http://localhost:3000 in your browser

Demo credentials: alice / password123
```

### Step 3: Open in Browser

Go to: **http://localhost:3000**

You should see a beautiful dashboard with tabs for each concept! 🎉

## What You Can Do

Click on each tab to interact with:

### 1. **Sessions** 🔑

- Login with username/password
- Verify session is valid
- Logout and destroy session
- See how cookies work

### 2. **JWT** 🎫

- Create JWT tokens
- Verify tokens
- See token structure (header.payload.signature)
- Understand claims and expiration

### 3. **OAuth 2.0** 🌐

- Simulate OAuth authorization flow
- Exchange authorization codes for tokens
- See user info retrieval
- Understand social login

### 4. **MFA/TOTP** 📱

- Generate TOTP secrets and QR codes
- See how authenticator apps work
- Verify TOTP codes
- Understand multi-factor security

### 5. **Refresh Tokens** 🔄

- Create access + refresh tokens
- Refresh access tokens
- See token rotation
- Understand token lifecycle

### 6. **Password Hashing** 🔒

- Hash passwords with bcrypt
- Verify passwords against hashes
- See why hashing is one-way
- Learn salt concepts

### 7. **Secure Storage** 🗝️

- Encrypt secrets (API keys, passwords)
- See AES-256 encryption in action
- Learn where to store secrets
- Understand encryption best practices

## Stop the Server

Press `Ctrl + C` in your terminal.

## Troubleshooting

### "Cannot find module 'express'"

```bash
npm install express express-session
```

### "Port 3000 already in use"

If port 3000 is in use by another application:

```bash
# Try a different port by editing app.js:
# Change: const PORT = 3000;
# To: const PORT = 3001;
```

### "Cannot read property 'split' of undefined"

Clear your browser cache or use an incognito/private window

### Page won't load

Make sure both app.js and public/index.html exist:

- `/Users/snappfood/Desktop/authentication/app.js`
- `/Users/snappfood/Desktop/authentication/public/index.html`
- `/Users/snappfood/Desktop/authentication/public/app.js`

## Learning Path

1. **Start with Sessions** - Understand traditional web auth
2. **Learn JWT** - See stateless authentication
3. **Explore OAuth** - Understand social login
4. **Enable MFA** - Add security layers
5. **Use Refresh Tokens** - Manage token lifecycle
6. **Hash Passwords** - Secure storage
7. **Encrypt Secrets** - Protect sensitive data

## Next Steps

After playing with the web app:

1. Read the README.md in each concept folder
2. Run the console demos: `node 1-sessions/server.js`, etc.
3. Modify the code to experiment
4. Build a small authentication system using these concepts

## API Endpoints (for reference)

### Sessions

- `POST /api/sessions/login` - Create session
- `POST /api/sessions/verify` - Check if session valid
- `POST /api/sessions/logout` - Destroy session

### JWT

- `POST /api/jwt/create` - Create JWT token
- `POST /api/jwt/verify` - Verify JWT token

### OAuth

- `POST /api/oauth/authorize` - Start OAuth flow
- `POST /api/oauth/exchange` - Exchange code for token

### MFA

- `POST /api/mfa/generate-secret` - Generate TOTP secret
- `POST /api/mfa/verify-code` - Verify TOTP code

### Refresh Tokens

- `POST /api/refresh/create-tokens` - Create tokens
- `POST /api/refresh/refresh-token` - Refresh access token

### Password Hashing

- `POST /api/hashing/hash` - Hash password
- `POST /api/hashing/verify` - Verify password

### Secure Storage

- `POST /api/storage/encrypt` - Encrypt secret

## Pro Tips

1. **Open DevTools** (F12) to see network requests
2. **Check Console** to see any errors
3. **Try different values** in each form
4. **Read the explanations** shown after each action
5. **Compare concepts** - notice differences between approaches

Happy learning! 🎓
