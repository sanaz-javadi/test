# Run React + Node.js Authentication Learning Platform 🚀

This guide shows you how to run the modern React frontend with Node.js/Express backend.

## Project Structure

```
authentication/
├── server/                    # Node.js/Express Backend
│   ├── app.js
│   └── package.json
├── client/                    # React Frontend
│   ├── src/
│   │   ├── App.jsx           # Main component
│   │   ├── App.css
│   │   ├── api.js            # API calls to backend
│   │   ├── index.js
│   │   └── components/       # 7 concept components
│   ├── public/
│   │   └── index.html
│   └── package.json
└── [other concept folders]
```

## Prerequisites

- Node.js (v14+) and npm installed
- Two terminal windows (one for backend, one for frontend)

## Quick Start

### Terminal 1: Start Backend Server (Port 5000)

```bash
cd /Users/snappfood/Desktop/authentication/server
npm install
npm start
```

You should see:

```
🚀 Authentication Backend API
📡 Server running on http://localhost:5000

Demo credentials: alice / password123
```

### Terminal 2: Start React Frontend (Port 3000)

```bash
cd /Users/snappfood/Desktop/authentication/client
npm install
npm start
```

The browser will automatically open to: **http://localhost:3000**

You should see the beautiful authentication dashboard! 🎉

## What You Get

### Backend (Node.js/Express)

- RESTful API endpoints for all 7 concepts
- CORS enabled for React communication
- In-memory data storage
- Runs on **http://localhost:5000**

### Frontend (React)

- Beautiful interactive UI
- 7 tabs - one for each authentication concept
- Real API calls to backend
- Dynamic output/feedback
- Runs on **http://localhost:3000**

## API Endpoints

### Available at http://localhost:5000/api

```
POST /api/sessions/login
POST /api/sessions/verify
POST /api/sessions/logout

POST /api/jwt/create
POST /api/jwt/verify

POST /api/oauth/authorize
POST /api/oauth/exchange

POST /api/mfa/generate-secret
POST /api/mfa/verify-code

POST /api/refresh/create-tokens
POST /api/refresh/refresh-token

POST /api/hashing/hash
POST /api/hashing/verify

POST /api/storage/encrypt

GET /api/health
```

## Troubleshooting

### "Cannot find module 'express'"

```bash
cd server
npm install
```

### "Cannot find module 'react-scripts'"

```bash
cd client
npm install
```

### Port 5000 already in use

Edit `server/app.js`:

```javascript
const PORT = 5001; // Change to different port
```

Then update `client/package.json`:

```json
"proxy": "http://localhost:5001",
```

### Port 3000 already in use

React will ask if you want to run on another port. Press `Y` to accept.

### CORS errors

Make sure backend is running on port 5000. The `proxy` setting in `client/package.json` should handle CORS.

## Architecture

```
Browser (React App)
    ↓↑ HTTP Requests/Responses
http://localhost:3000
    ↓↑
Proxy (package.json)
    ↓↑
Backend API
http://localhost:5000/api/*
```

## Development Tips

### Hot Reload

- Both React and Node.js servers support hot reload
- Edit files and they'll automatically update
- React: Changes show immediately in browser
- Node.js: Restart with Ctrl+C, then `npm start`

### View Network Requests

1. Open browser DevTools (F12)
2. Go to Network tab
3. Try actions in the React app
4. See real API calls to backend

### Debug Backend

Add `console.log()` in `server/app.js`:

```javascript
app.post('/api/sessions/login', (req, res) => {
  console.log('Login attempt:', req.body); // Add this
  ...
});
```

## Production Build

### Build React Frontend

```bash
cd client
npm run build
```

Creates optimized build in `client/build/`

### Deploy

You can deploy:

- **Backend**: To Node.js hosting (Heroku, AWS, DigitalOcean)
- **Frontend**: To static hosting (Vercel, Netlify, AWS S3)

## Stopping Servers

Press `Ctrl + C` in each terminal to stop.

## Next Steps

1. Play with each concept tab
2. Try different input values
3. Open DevTools to see API calls
4. Read the concept folders for deeper learning
5. Modify the code to experiment

## Key Files to Understand

- `server/app.js` - Backend API logic
- `client/src/App.jsx` - React main component
- `client/src/api.js` - API communication
- `client/src/components/*.jsx` - Individual concepts
- `client/src/components/Concept.module.css` - Styling

## Learning Resources

- Read the README files in each concept folder
- Check the console output from the backend
- Use DevTools to see the network requests
- Modify code and see what breaks
- Experiment with different inputs

Enjoy learning! 🔐📚
