import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Sessions
export const sessionLogin = (username, password) =>
  api.post('/sessions/login', { username, password });

export const sessionVerify = (sessionId) =>
  api.post('/sessions/verify', { sessionId });

export const sessionLogout = (sessionId) =>
  api.post('/sessions/logout', { sessionId });

// JWT
export const jwtCreate = (userId, username) =>
  api.post('/jwt/create', { userId, username });

export const jwtVerify = (token) =>
  api.post('/jwt/verify', { token });

// OAuth
export const oauthAuthorize = () =>
  api.post('/oauth/authorize', {});

export const oauthExchange = (authCode) =>
  api.post('/oauth/exchange', { authCode });

// MFA
export const mfaGenerateSecret = () =>
  api.post('/mfa/generate-secret', {});

export const mfaVerifyCode = (code) =>
  api.post('/mfa/verify-code', { code });

// Refresh Tokens
export const refreshCreateTokens = (userId) =>
  api.post('/refresh/create-tokens', { userId });

export const refreshRefreshToken = (refreshToken) =>
  api.post('/refresh/refresh-token', { refreshToken });

// Password Hashing
export const hashPassword = (password) =>
  api.post('/hashing/hash', { password });

export const verifyPassword = (password, hash) =>
  api.post('/hashing/verify', { password, hash });

// Secure Storage
export const encryptSecret = (secret) =>
  api.post('/storage/encrypt', { secret });

export default api;
