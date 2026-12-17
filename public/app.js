// Frontend JavaScript for Interactive Authentication Learning

// Global state
let currentSessionId = null;
let currentJwtToken = null;
let currentRefreshToken = null;
let currentHashedPassword = null;
let currentAuthCode = null;

// ===== TAB MANAGEMENT =====
function showTab(tabIndex) {
  // Hide all tabs
  const tabs = document.querySelectorAll('.tab-content');
  tabs.forEach((tab) => tab.classList.remove('active'));

  // Remove active class from all buttons
  const buttons = document.querySelectorAll('.tab-btn');
  buttons.forEach((btn) => btn.classList.remove('active'));

  // Show selected tab
  document.getElementById(`tab${tabIndex}`).classList.add('active');
  buttons[tabIndex].classList.add('active');
}

// ===== UTILITY FUNCTIONS =====
function showOutput(elementId, message, type = 'info') {
  const output = document.getElementById(elementId);
  output.innerHTML = message;
  output.className = `output ${type}`;
  output.style.display = 'block';
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

async function apiCall(endpoint, data) {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await response.json();
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ===== 1. SESSIONS =====
async function sessionLogin() {
  const username = document.getElementById('session-username').value;
  const password = document.getElementById('session-password').value;

  if (!username || !password) {
    showOutput('session-output', '❌ Please enter username and password', 'error');
    return;
  }

  const result = await apiCall('/api/sessions/login', { username, password });

  if (result.success) {
    currentSessionId = result.sessionId;
    const output = `
✅ <strong>Login Successful!</strong><br><br>
📌 Session ID: <code style="background:#fff; padding:5px;">${result.sessionId.substring(0, 30)}...</code><br>
🍪 Cookie: <code style="background:#fff; padding:5px;">sessionId=${result.sessionId.substring(0, 20)}...</code><br><br>
<strong>What happened:</strong><br>
1. Server validated your credentials<br>
2. Created a session object on the server<br>
3. Sent back session ID in a cookie<br>
4. Browser will include this cookie on every request<br><br>
👉 Try clicking "Verify Session" to confirm it works!
    `;
    showOutput('session-output', output, 'success');
  } else {
    showOutput('session-output', `❌ ${result.error}`, 'error');
  }
}

async function sessionVerify() {
  if (!currentSessionId) {
    showOutput('session-output', '❌ Please login first', 'error');
    return;
  }

  const result = await apiCall('/api/sessions/verify', { sessionId: currentSessionId });

  if (result.success) {
    const output = `
✅ <strong>Session Valid!</strong><br><br>
👤 User: <code style="background:#fff; padding:5px;">${result.session.username}</code><br>
⏰ Created: <code style="background:#fff; padding:5px;">${new Date(result.session.createdAt).toLocaleString()}</code><br>
⏱️ Last Activity: <code style="background:#fff; padding:5px;">${new Date(result.session.lastActivity).toLocaleString()}</code><br><br>
<strong>How it works:</strong><br>
- Server looked up session ID in its store<br>
- Found your user data<br>
- Updated last activity timestamp
    `;
    showOutput('session-output', output, 'success');
  } else {
    showOutput('session-output', `❌ ${result.error}`, 'error');
  }
}

async function sessionLogout() {
  if (!currentSessionId) {
    showOutput('session-output', '❌ No active session', 'error');
    return;
  }

  const result = await apiCall('/api/sessions/logout', { sessionId: currentSessionId });

  if (result.success) {
    currentSessionId = null;
    showOutput(
      'session-output',
      `
✅ <strong>Logout Successful!</strong><br><br>
🗑️ Session destroyed from server<br>
🍪 Cookie will be cleared by browser<br><br>
Next request without valid sessionId will be rejected!
    `,
      'success'
    );
  }
}

// ===== 2. JWT =====
async function jwtCreate() {
  const userId = document.getElementById('jwt-userid').value;
  const username = document.getElementById('jwt-username').value;

  if (!userId || !username) {
    showOutput('jwt-output', '❌ Please enter user ID and username', 'error');
    return;
  }

  const result = await apiCall('/api/jwt/create', { userId, username });

  if (result.success) {
    currentJwtToken = result.token;
    const parts = result.token.split('.');
    const output = `
✅ <strong>JWT Token Created!</strong><br><br>
<strong>Token Structure:</strong><br>
Header: <code style="background:#fff; padding:3px; font-size:11px;">${parts[0].substring(0, 40)}...</code><br>
Payload: <code style="background:#fff; padding:3px; font-size:11px;">${parts[1].substring(0, 40)}...</code><br>
Signature: <code style="background:#fff; padding:3px; font-size:11px;">${parts[2].substring(0, 40)}...</code><br><br>
<strong>Decoded Claims:</strong><br>
User ID: <code style="background:#fff; padding:3px;">${result.decoded.userId}</code><br>
Username: <code style="background:#fff; padding:3px;">${result.decoded.username}</code><br>
Expires: <code style="background:#fff; padding:3px;">${new Date(result.decoded.exp * 1000).toLocaleString()}</code><br><br>
<strong>Key Points:</strong><br>
✓ Token is self-contained (no server storage needed)<br>
✓ Token is BASE64 encoded (readable but protected by signature)<br>
✓ Signature proves token wasn't tampered with<br>
⚠️ NEVER store sensitive data in JWT (it's readable)<br><br>
👉 Try clicking "Verify Token" to confirm it's valid!
    `;
    showOutput('jwt-output', output, 'success');
  }
}

async function jwtVerify() {
  if (!currentJwtToken) {
    showOutput('jwt-output', '❌ Please create a token first', 'error');
    return;
  }

  const result = await apiCall('/api/jwt/verify', { token: currentJwtToken });

  if (result.success) {
    const output = `
✅ <strong>Token Valid and Not Expired!</strong><br><br>
✓ Signature verified<br>
✓ Token not expired<br><br>
Payload:<br>
${JSON.stringify(result.payload, null, 2)
  .split('\n')
  .map(
    (line) =>
      `<code style="background:#fff; padding:2px; display:block;">${escapeHtml(line)}</code>`
  )
  .join('')}
    `;
    showOutput('jwt-output', output, 'success');
  } else {
    showOutput('jwt-output', `❌ ${result.error}`, 'error');
  }
}

// ===== 3. OAUTH =====
async function oauthAuthorize() {
  const result = await apiCall('/api/oauth/authorize', {});

  if (result.success) {
    currentAuthCode = result.authCode;
    const output = `
✅ <strong>Authorization Request Created!</strong><br><br>
🔗 Redirect URL:<br>
<code style="background:#fff; padding:5px; display:block; word-break:break-all; font-size:11px;">${escapeHtml(result.redirectUrl)}</code><br><br>
<strong>What would happen:</strong><br>
1. User is redirected to OAuth provider (Google, GitHub)<br>
2. OAuth provider shows login screen<br>
3. User logs in and approves permissions<br>
4. OAuth provider redirects back with code<br>
5. App exchanges code for access token<br><br>
👉 Try clicking "Exchange Code for Token" to continue!
    `;
    showOutput('oauth-output', output, 'success');
  }
}

async function oauthExchange() {
  if (!currentAuthCode) {
    showOutput('oauth-output', '❌ Please authorize first', 'error');
    return;
  }

  const result = await apiCall('/api/oauth/exchange', { authCode: currentAuthCode });

  if (result.success) {
    const output = `
✅ <strong>OAuth Login Successful!</strong><br><br>
🎫 Access Token: <code style="background:#fff; padding:3px; font-size:11px;">${result.accessToken.substring(0, 40)}...</code><br><br>
👤 <strong>User Info Retrieved:</strong><br>
Name: <code style="background:#fff; padding:3px;">${result.userInfo.name}</code><br>
Email: <code style="background:#fff; padding:3px;">${result.userInfo.email}</code><br>
ID: <code style="background:#fff; padding:3px;">${result.userInfo.id}</code><br><br>
<strong>Key Security Points:</strong><br>
✓ User never shared their password with your app<br>
✓ User can revoke access anytime in OAuth provider<br>
✓ Authorization code is single-use and expires<br>
✓ Code exchange happens backend-to-backend (secure)<br>
✓ Access token is used to fetch user data<br>
    `;
    showOutput('oauth-output', output, 'success');
  }
}

// ===== 4. MFA =====
async function mfaGenerateSecret() {
  const result = await apiCall('/api/mfa/generate-secret', {});

  if (result.success) {
    const output = `
✅ <strong>MFA Secret Generated!</strong><br><br>
📱 Secret Key: <code style="background:#fff; padding:3px; font-size:11px;">${result.secret}</code><br><br>
📲 QR Code (scan with Authenticator app):<br>
<img src="${result.qrCode}" alt="QR Code" class="qr-code"><br><br>
<strong>Authenticator Apps:</strong><br>
• Google Authenticator<br>
• Microsoft Authenticator<br>
• Authy<br>
• FreeOTP<br><br>
<strong>What happens:</strong><br>
1. You scan the QR code with an authenticator app<br>
2. App displays 6-digit codes that change every 30 seconds<br>
3. When logging in, you enter the code<br>
4. Server verifies code matches what it generated<br><br>
👉 Enter a 6-digit code below and try "Verify Code"!
    `;
    document.getElementById('mfa-qr').innerHTML =
      `<img src="${result.qrCode}" alt="QR Code" class="qr-code">`;
    document.getElementById('mfa-qr').style.display = 'block';
    showOutput('mfa-output', output, 'success');
  }
}

async function mfaVerifyCode() {
  const code = document.getElementById('mfa-code').value;

  if (!code || code.length !== 6) {
    showOutput('mfa-output', '❌ Please enter a 6-digit code', 'error');
    return;
  }

  const result = await apiCall('/api/mfa/verify-code', { code });

  if (result.success) {
    const output = `
✅ <strong>TOTP Code Verified!</strong><br><br>
✓ Code is valid<br>
✓ Code matches the time-based algorithm<br><br>
<strong>How TOTP Works:</strong><br>
• Secret key shared between server and your phone<br>
• Current time divided into 30-second intervals<br>
• Code = HMAC-SHA1(secret, time) % 1000000<br>
• Both phone and server generate same code<br><br>
<strong>Security:</strong><br>
✓ Even if password is stolen, can't login without code<br>
✓ Codes expire after 30 seconds (single-use)<br>
✓ No network needed (works offline)<br>
✓ Backup codes protect if you lose your phone<br>
    `;
    showOutput('mfa-output', output, 'success');
  } else {
    showOutput('mfa-output', `❌ ${result.error}`, 'error');
  }
}

// ===== 5. REFRESH TOKENS =====
async function refreshCreateTokens() {
  const userId = document.getElementById('refresh-userid').value;

  if (!userId) {
    showOutput('refresh-output', '❌ Please enter user ID', 'error');
    return;
  }

  const result = await apiCall('/api/refresh/create-tokens', { userId });

  if (result.success) {
    currentRefreshToken = result.refreshToken;
    const output = `
✅ <strong>Tokens Created!</strong><br><br>
🎫 Access Token: <code style="background:#fff; padding:3px; font-size:11px;">${result.accessToken.substring(0, 40)}...</code><br>
Expires in: <code style="background:#fff; padding:3px;">${result.accessTokenExpiresIn} seconds (15 min)</code><br><br>
🔄 Refresh Token: <code style="background:#fff; padding:3px; font-size:11px;">${result.refreshToken.substring(0, 40)}...</code><br>
Expires in: <code style="background:#fff; padding:3px;">${result.refreshTokenExpiresIn} seconds (7 days)</code><br><br>
<strong>How This Protects You:</strong><br>
• Access token expires quickly (15 min)<br>
  → If stolen, attacker has limited time<br>
• Refresh token is long-lived but secure<br>
  → Stored in httpOnly cookie (can't be stolen by XSS)<br>
• Can revoke refresh token anytime<br>
  → If compromised, can logout all devices instantly<br><br>
👉 Try clicking "Refresh Access Token" to get a new one!
    `;
    showOutput('refresh-output', output, 'success');
  }
}

async function refreshRefreshToken() {
  if (!currentRefreshToken) {
    showOutput('refresh-output', '❌ Please create tokens first', 'error');
    return;
  }

  const result = await apiCall('/api/refresh/refresh-token', { refreshToken: currentRefreshToken });

  if (result.success) {
    currentRefreshToken = result.refreshToken;
    const output = `
✅ <strong>Access Token Refreshed!</strong><br><br>
🔄 ${result.message}<br><br>
🎫 New Access Token: <code style="background:#fff; padding:3px; font-size:11px;">${result.accessToken.substring(0, 40)}...</code><br>
🔄 New Refresh Token: <code style="background:#fff; padding:3px; font-size:11px;">${result.refreshToken.substring(0, 40)}...</code><br><br>
<strong>What Just Happened (Token Rotation):</strong><br>
1. Old refresh token was revoked<br>
2. New access token was issued<br>
3. New refresh token was issued<br><br>
<strong>Why Token Rotation?</strong><br>
✓ If attacker steals refresh token, it's one-time use<br>
✓ Each refresh invalidates the old one<br>
✓ Prevents token reuse attacks<br>
✓ Allows detection of compromised tokens<br>
    `;
    showOutput('refresh-output', output, 'success');
  }
}

// ===== 6. PASSWORD HASHING =====
async function hashPassword() {
  const password = document.getElementById('hash-password').value;

  if (!password) {
    showOutput('hash-output', '❌ Please enter a password', 'error');
    return;
  }

  const result = await apiCall('/api/hashing/hash', { password });

  if (result.success) {
    currentHashedPassword = result.fullHash;
    const output = `
✅ <strong>Password Hashed!</strong><br><br>
🔐 Plain Password: <code style="background:#fff; padding:3px;">${result.password}</code><br>
📝 Hashed (truncated): <code style="background:#fff; padding:3px; font-size:11px;">${result.hash}</code><br><br>
<strong>Key Security Points:</strong><br>
✓ Hash is ONE-WAY (cannot be reversed)<br>
✓ Same password produces different hash each time (salt)<br>
✓ Even if database is stolen, passwords are safe<br>
✗ Never store plain passwords<br>
✗ Never use MD5 or SHA-1 for passwords<br><br>
<strong>Use these algorithms instead:</strong><br>
✓ bcrypt - Most popular, adaptive<br>
✓ scrypt - Memory-hard, resistant to ASIC<br>
✓ Argon2 - State-of-the-art, most secure<br><br>
👉 Try entering the SAME password below to verify!
    `;
    showOutput('hash-output', output, 'success');
  }
}

async function verifyPassword() {
  const password = document.getElementById('verify-password').value;

  if (!password) {
    showOutput('hash-output', '❌ Please enter a password to verify', 'error');
    return;
  }

  if (!currentHashedPassword) {
    showOutput('hash-output', '❌ Please hash a password first', 'error');
    return;
  }

  const result = await apiCall('/api/hashing/verify', {
    password,
    hash: currentHashedPassword
  });

  if (result.success) {
    const output = `
✅ <strong>${result.message}</strong><br><br>
<strong>How Login Works:</strong><br>
1. User enters password on login page<br>
2. Server hashes the entered password<br>
3. Server compares hash with stored hash<br>
4. If hashes match → password correct<br><br>
<strong>Constant-Time Comparison:</strong><br>
✓ Comparison takes same time for correct/incorrect<br>
✓ Prevents timing attacks<br>
✓ Attacker can't guess password character by character<br>
    `;
    showOutput('hash-output', output, 'success');
  } else {
    showOutput('hash-output', `❌ ${result.message}`, 'error');
  }
}

// ===== 7. SECURE STORAGE =====
async function encryptSecret() {
  const secret = document.getElementById('secret-input').value;

  if (!secret) {
    showOutput('storage-output', '❌ Please enter a secret to encrypt', 'error');
    return;
  }

  const result = await apiCall('/api/storage/encrypt', { secret });

  if (result.success) {
    const output = `
✅ <strong>Secret Encrypted!</strong><br><br>
🔐 Plain Secret: <code style="background:#fff; padding:3px;">${escapeHtml(secret.substring(0, 50))}</code><br>
🔒 Encrypted (truncated): <code style="background:#fff; padding:3px; font-size:11px;">${result.encrypted}</code><br><br>
<strong>Encryption Details:</strong><br>
Algorithm: AES-256-CBC<br>
IV: <code style="background:#fff; padding:3px; font-size:11px;">${result.iv}</code><br><br>
<strong>Where to Store Secrets:</strong><br>
❌ NEVER: Hardcoded in code<br>
❌ NEVER: Committed to git<br>
⚠️  Development: .env file (add to .gitignore)<br>
✅ Production: AWS Secrets Manager / HashiCorp Vault<br><br>
<strong>Best Practices:</strong><br>
✓ Encrypt secrets at rest (database)<br>
✓ Encrypt secrets in transit (HTTPS/TLS)<br>
✓ Rotate secrets regularly<br>
✓ Limit access (principle of least privilege)<br>
✓ Audit and log secret access<br>
✓ Never log sensitive values<br>
    `;
    showOutput('storage-output', output, 'success');
  }
}
