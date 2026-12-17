// Authentication Learning Platform - Node.js/Express Backend

const express = require('express');
const session = require('express-session');
const cors = require('cors');
const crypto = require('crypto');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: 'learning-secret',
    resave: false,
    saveUninitialized: true,
    cookie: { httpOnly: true }
  })
);

// In-memory storage for demo
const demoData = {
  users: {},
  sessions: {},
  tokens: {}
};

// ===== API ENDPOINTS =====

// 1. SESSIONS API
app.post('/api/sessions/login', (req, res) => {
  const { username, password } = req.body;

  // Simple auth
  if (username === 'alice' && password === 'password123') {
    const sessionId = crypto.randomBytes(16).toString('hex');
    demoData.sessions[sessionId] = {
      userId: 'alice',
      username: 'alice',
      createdAt: new Date(),
      lastActivity: new Date()
    };

    res.json({
      success: true,
      sessionId,
      message: `Session created: ${sessionId.substring(0, 20)}...`
    });
  } else {
    res.status(401).json({ success: false, error: 'Invalid credentials' });
  }
});

app.post('/api/sessions/verify', (req, res) => {
  const { sessionId } = req.body;
  const session = demoData.sessions[sessionId];

  if (session) {
    res.json({ success: true, session });
  } else {
    res.json({ success: false, error: 'Session not found' });
  }
});

app.post('/api/sessions/logout', (req, res) => {
  const { sessionId } = req.body;
  delete demoData.sessions[sessionId];
  res.json({ success: true, message: 'Session destroyed' });
});

// 2. JWT API
app.post('/api/jwt/create', (req, res) => {
  const { username, userId } = req.body;

  // Simple JWT creation (not real JWT, just for demo)
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64');
  const payload = Buffer.from(
    JSON.stringify({
      userId,
      username,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 3600
    })
  ).toString('base64');
  const signature = 'signature_' + crypto.randomBytes(16).toString('hex');

  const token = `${header}.${payload}.${signature}`;

  res.json({
    success: true,
    token,
    decoded: { userId, username, exp: Math.floor(Date.now() / 1000) + 3600 }
  });
});

app.post('/api/jwt/verify', (req, res) => {
  const { token } = req.body;

  try {
    const parts = token.split('.');
    if (parts.length !== 3) throw new Error('Invalid token format');

    const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());
    const now = Math.floor(Date.now() / 1000);

    if (payload.exp < now) {
      res.json({ success: false, error: 'Token expired' });
    } else {
      res.json({ success: true, payload });
    }
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
});

// 3. OAuth API
app.post('/api/oauth/authorize', (req, res) => {
  const state = crypto.randomBytes(16).toString('hex');
  const authCode = crypto.randomBytes(16).toString('hex');

  demoData.tokens[authCode] = {
    state,
    createdAt: Date.now(),
    expiresAt: Date.now() + 10 * 60 * 1000
  };

  res.json({
    success: true,
    redirectUrl: `https://oauth-provider.example.com/authorize?client_id=demo&state=${state}&redirect_uri=http://localhost:3000/oauth/callback`,
    authCode
  });
});

app.post('/api/oauth/exchange', (req, res) => {
  const { authCode } = req.body;
  const auth = demoData.tokens[authCode];

  if (!auth || Date.now() > auth.expiresAt) {
    return res.json({ success: false, error: 'Invalid or expired code' });
  }

  const accessToken = 'access_' + crypto.randomBytes(16).toString('hex');
  res.json({
    success: true,
    accessToken,
    userInfo: {
      id: 'oauth_user_123',
      name: 'Alice Johnson',
      email: 'alice@example.com',
      picture: 'https://via.placeholder.com/100'
    }
  });
});

// 4. MFA API
app.post('/api/mfa/generate-secret', (req, res) => {
  const secret = Buffer.from(crypto.randomBytes(20)).toString('base64');

  res.json({
    success: true,
    secret,
    qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=otpauth://totp/User?secret=${secret}`
  });
});

app.post('/api/mfa/verify-code', (req, res) => {
  const { code } = req.body;

  // Simple verification (in real app, use speakeasy library)
  if (code.length === 6 && /^\d+$/.test(code)) {
    res.json({ success: true, message: 'Code verified!' });
  } else {
    res.json({ success: false, error: 'Invalid code' });
  }
});

// 5. REFRESH TOKEN API
app.post('/api/refresh/create-tokens', (req, res) => {
  const userId = req.body.userId || 'user123';

  const accessToken = 'access_' + crypto.randomBytes(16).toString('hex');
  const refreshToken = 'refresh_' + crypto.randomBytes(16).toString('hex');

  demoData.tokens[refreshToken] = {
    userId,
    createdAt: Date.now(),
    expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
  };

  res.json({
    success: true,
    accessToken,
    refreshToken,
    accessTokenExpiresIn: 900, // 15 min
    refreshTokenExpiresIn: 604800 // 7 days
  });
});

app.post('/api/refresh/refresh-token', (req, res) => {
  const { refreshToken } = req.body;
  const token = demoData.tokens[refreshToken];

  if (!token || Date.now() > token.expiresAt) {
    return res.json({ success: false, error: 'Invalid or expired refresh token' });
  }

  // Issue new tokens (token rotation)
  const newAccessToken = 'access_' + crypto.randomBytes(16).toString('hex');
  const newRefreshToken = 'refresh_' + crypto.randomBytes(16).toString('hex');

  delete demoData.tokens[refreshToken];
  demoData.tokens[newRefreshToken] = {
    userId: token.userId,
    createdAt: Date.now(),
    expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000
  };

  res.json({
    success: true,
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
    message: 'New tokens issued (token rotation)'
  });
});

// 6. PASSWORD HASHING API
app.post('/api/hashing/hash', (req, res) => {
  const { password } = req.body;

  // Simple hash simulation (not real bcrypt)
  const hash = crypto
    .createHash('sha256')
    .update(password + 'salt123')
    .digest('hex');

  res.json({
    success: true,
    password: password.replace(/./g, '*'),
    hash: hash.substring(0, 50) + '...',
    fullHash: hash
  });
});

app.post('/api/hashing/verify', (req, res) => {
  const { password, hash } = req.body;

  const reHash = crypto
    .createHash('sha256')
    .update(password + 'salt123')
    .digest('hex');

  res.json({
    success: reHash === hash,
    message: reHash === hash ? 'Password matches!' : 'Password does not match'
  });
});

// 7. SECURE STORAGE API
app.post('/api/storage/encrypt', (req, res) => {
  const { secret } = req.body;

  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.alloc(32, 'key'), iv);
  let encrypted = cipher.update(secret, 'utf8', 'hex');
  encrypted += cipher.final('hex');

  res.json({
    success: true,
    encrypted: encrypted.substring(0, 50) + '...',
    fullEncrypted: encrypted,
    iv: iv.toString('hex')
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend running!' });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Authentication Backend API`);
  console.log(`📡 Server running on http://localhost:${PORT}\n`);
  console.log(`Demo credentials: alice / password123\n`);
});
