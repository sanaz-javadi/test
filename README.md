# 7 Authentication Concepts Every Senior Developer Should Know

This project demonstrates 7 key authentication concepts through an **interactive React + Node.js learning platform**.

Based on the YouTube video: "7 Authentication Concepts Every Senior Developer Should Know"

## 🚀 Quick Start

### Option 1: Run React + Node.js (Recommended) 
```bash
# Terminal 1: Start Backend (Port 5000)
cd server
npm install
npm start

# Terminal 2: Start React Frontend (Port 3000)
cd client
npm install
npm start
```

Then open **http://localhost:3000** in your browser! 🎉

**[Detailed React Instructions →](RUN_REACT_APP.md)**

### Option 2: Run Console Demos Only
```bash
npm install
node 1-sessions/server.js    # Run any concept demo
node 2-jwt/jwt-example.js
# ... etc
```

## Project Structure

```
authentication/
├── server/                    # 🔧 Node.js/Express Backend
│   ├── app.js
│   └── package.json
├── client/                    # ⚛️ React Frontend
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js            # API communication
│   │   └── components/       # 7 concept components
│   └── package.json
├── 1-sessions/               # 📚 Educational console demos
│   ├── server.js
│   └── README.md
├── 2-jwt/
├── 3-oauth2/
├── 4-mfa/
├── 5-refresh-tokens/
├── 6-password-hashing/
└── 7-secure-storage/
```

## 7 Concepts Covered

1. **Sessions 🔑** - Stateful authentication (server-side)
2. **JWT 🎫** - Stateless token-based authentication
3. **OAuth 2.0 🌐** - Delegated authorization & social login
4. **MFA/TOTP 📱** - Multi-factor authentication
5. **Refresh Tokens 🔄** - Managing token lifecycle
6. **Password Hashing 🔒** - Secure password storage
7. **Secure Storage 🗝️** - Storing secrets safely

## Features

✅ **Beautiful Interactive UI** - React dashboard with 7 tabs  
✅ **Real API Calls** - See HTTP requests in DevTools  
✅ **Working Examples** - Try each concept with forms  
✅ **Instant Feedback** - See results in real-time  
✅ **Console Demos** - Educational Node.js examples  
✅ **Detailed Docs** - README for each concept  

## Demo Credentials

```
Username: alice
Password: password123
```

## Learning Path

**Start here:**
1. Read `RUN_REACT_APP.md` to get the app running
2. Click through each tab in the React app
3. Try the interactive forms
4. Watch the API calls in DevTools (F12)
5. Read the concept folder READMEs for deeper learning
