// Refresh Tokens - Managing Token Lifecycle

const crypto = require('crypto');

class RefreshTokenManager {
  constructor() {
    this.refreshTokens = {}; // Store refresh tokens
    this.tokenBlacklist = new Set(); // Revoked tokens
  }

  // Generate access token (short-lived)
  generateAccessToken(userId, expiresIn = 900) {
    // 15 minutes
    return {
      type: 'access',
      userId,
      token: 'access_' + Math.random().toString(36).substring(7),
      issuedAt: Date.now(),
      expiresAt: Date.now() + expiresIn * 1000
    };
  }

  // Generate refresh token (long-lived)
  generateRefreshToken(userId, expiresIn = 604800) {
    // 7 days
    const token = 'refresh_' + crypto.randomBytes(32).toString('hex');
    this.refreshTokens[token] = {
      type: 'refresh',
      userId,
      token,
      issuedAt: Date.now(),
      expiresAt: Date.now() + expiresIn * 1000,
      rotationCount: 0,
      lastRotatedAt: Date.now()
    };
    return token;
  }

  // Verify access token
  verifyAccessToken(token) {
    if (this.tokenBlacklist.has(token)) {
      return { valid: false, reason: 'Token revoked' };
    }

    // Simulate checking token signature and expiration
    if (Date.now() > 1234567890000) {
      // Using fake timestamp for demo
      return { valid: false, reason: 'Token expired' };
    }

    return { valid: true, userId: 'extracted_from_token' };
  }

  // Refresh access token using refresh token
  refreshAccessToken(refreshToken) {
    // Check if refresh token exists
    const tokenData = this.refreshTokens[refreshToken];
    if (!tokenData) {
      return { error: 'Invalid refresh token', code: 'INVALID_TOKEN' };
    }

    // Check if refresh token is expired
    if (Date.now() > tokenData.expiresAt) {
      delete this.refreshTokens[refreshToken];
      return { error: 'Refresh token expired', code: 'EXPIRED_TOKEN' };
    }

    // Check if refresh token is revoked
    if (this.tokenBlacklist.has(refreshToken)) {
      return { error: 'Refresh token revoked', code: 'REVOKED_TOKEN' };
    }

    // Token rotation: Issue new refresh token
    const oldRefreshToken = refreshToken;
    const newAccessToken = this.generateAccessToken(tokenData.userId);
    const newRefreshToken = this.generateRefreshToken(tokenData.userId);

    // Update rotation count
    this.refreshTokens[newRefreshToken].rotationCount = tokenData.rotationCount + 1;

    // Revoke old refresh token
    this.revokeRefreshToken(oldRefreshToken);

    return {
      success: true,
      accessToken: newAccessToken.token,
      refreshToken: newRefreshToken,
      accessTokenExpiresIn: 900, // 15 minutes
      refreshTokenExpiresIn: 604800, // 7 days
      tokenType: 'Bearer'
    };
  }

  // Revoke a refresh token
  revokeRefreshToken(token) {
    this.tokenBlacklist.add(token);
    delete this.refreshTokens[token];
    return { status: 'revoked' };
  }

  // Revoke all refresh tokens for a user (logout all devices)
  revokeAllUserTokens(userId) {
    let revokedCount = 0;
    for (const token in this.refreshTokens) {
      if (this.refreshTokens[token].userId === userId) {
        this.revokeRefreshToken(token);
        revokedCount++;
      }
    }
    return { revokedCount };
  }

  // Check token security
  checkTokenSecurity() {
    return {
      activeRefreshTokens: Object.keys(this.refreshTokens).length,
      revokedTokens: this.tokenBlacklist.size,
      status: 'healthy'
    };
  }
}

// Demo usage
console.log('=== Refresh Token Flow Demo ===\n');

const tokenManager = new RefreshTokenManager();

// Step 1: User logs in
console.log('Step 1: User logs in');
const userId = 'user123';
const accessToken = tokenManager.generateAccessToken(userId);
const refreshToken = tokenManager.generateRefreshToken(userId);

console.log(`   ✓ Access token: ${accessToken.token}`);
console.log(`     Expires in: ${(accessToken.expiresAt - Date.now()) / 1000} seconds\n`);

console.log(`   ✓ Refresh token: ${refreshToken.substring(0, 20)}...`);
console.log(
  `     Expires in: ${(tokenManager.refreshTokens[refreshToken].expiresAt - Date.now()) / 1000} seconds\n`
);

// Step 2: Make API request with access token
console.log('Step 2: Make API request with access token');
const verification = tokenManager.verifyAccessToken(accessToken.token);
if (verification.valid) {
  console.log(`   ✓ Access token valid, request processed\n`);
}

// Step 3: Access token expires
console.log('Step 3: Access token expires (simulate by time passing)');
console.log(`   ✗ User gets 401 Unauthorized\n`);

// Step 4: Use refresh token to get new access token
console.log('Step 4: Use refresh token to get new access token');
const refreshResult = tokenManager.refreshAccessToken(refreshToken);

if (refreshResult.success) {
  console.log(`   ✓ New access token issued: ${refreshResult.accessToken.substring(0, 20)}...`);
  console.log(`   ✓ New refresh token issued (token rotation)`);
  console.log(`   ✓ Old refresh token revoked\n`);

  const newRefreshToken = refreshResult.refreshToken;

  // Step 5: Try using old refresh token
  console.log('Step 5: Try using old refresh token');
  const oldTokenResult = tokenManager.refreshAccessToken(refreshToken);
  if (oldTokenResult.error) {
    console.log(`   ✗ ${oldTokenResult.error} (${oldTokenResult.code})\n`);
  }

  // Step 6: Use new refresh token
  console.log('Step 6: Continue using new refresh token');
  const anotherRefresh = tokenManager.refreshAccessToken(newRefreshToken);
  if (anotherRefresh.success) {
    console.log(`   ✓ New access token issued`);
    console.log(
      `   ✓ Token rotation count: ${tokenManager.refreshTokens[anotherRefresh.refreshToken].rotationCount}\n`
    );
  }

  // Step 7: Logout - revoke all tokens
  console.log('Step 7: User logs out');
  const revokeResult = tokenManager.revokeAllUserTokens(userId);
  console.log(`   ✓ Revoked ${revokeResult.revokedCount} refresh tokens\n`);

  // Step 8: Try using any token after logout
  console.log('Step 8: Try making request after logout');
  const finalResult = tokenManager.refreshAccessToken(newRefreshToken);
  if (finalResult.error) {
    console.log(`   ✗ ${finalResult.error}\n`);
  }
}

// Security status
console.log('=== Token Security Status ===');
const security = tokenManager.checkTokenSecurity();
console.log(`Active refresh tokens: ${security.activeRefreshTokens}`);
console.log(`Revoked tokens: ${security.revokedTokens}`);
console.log(`Status: ${security.status}\n`);

// Key Takeaways
console.log('=== Key Takeaways ===');
console.log('• Access tokens are short-lived (reduce exposure if stolen)');
console.log('• Refresh tokens are long-lived but can be revoked');
console.log('• Store refresh token in HTTP-only cookie or secure storage');
console.log('• Implement token rotation (new refresh token with each refresh)');
console.log('• Rate limit refresh endpoint to prevent brute force');
console.log('• Log all refresh token usage for security audit');
console.log('• If unauthorized refresh detected, revoke ALL user tokens');
console.log('• Support logout across all devices (revoke all tokens)');
