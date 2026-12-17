// OAuth 2.0 Authorization Code Flow - Simplified Example

// Simulating an OAuth 2.0 provider (like Google)
class OAuthProvider {
  constructor(clientId, clientSecret, redirectUri) {
    this.clientId = clientId;
    this.clientSecret = clientSecret;
    this.redirectUri = redirectUri;
    this.authorizationCodes = {}; // temp storage for codes
    this.tokens = {}; // token storage
  }

  // Step 1: Generate authorization code
  generateAuthorizationCode(userId) {
    const code = 'auth_code_' + Math.random().toString(36).substring(7);
    this.authorizationCodes[code] = {
      userId,
      createdAt: Date.now(),
      expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
      used: false
    };
    return code;
  }

  // Step 2: Exchange authorization code for access token
  exchangeCodeForToken(code, clientId, clientSecret) {
    if (clientId !== this.clientId || clientSecret !== this.clientSecret) {
      return { error: 'Invalid client credentials' };
    }

    const authCode = this.authorizationCodes[code];
    if (!authCode) {
      return { error: 'Invalid authorization code' };
    }

    if (Date.now() > authCode.expiresAt) {
      return { error: 'Authorization code expired' };
    }

    if (authCode.used) {
      return { error: 'Authorization code already used' };
    }

    // Mark as used
    authCode.used = true;

    // Generate access token
    const accessToken = 'access_token_' + Math.random().toString(36).substring(7);
    this.tokens[accessToken] = {
      userId: authCode.userId,
      createdAt: Date.now(),
      expiresAt: Date.now() + 60 * 60 * 1000 // 1 hour
    };

    return {
      access_token: accessToken,
      token_type: 'Bearer',
      expires_in: 3600,
      scope: 'openid profile email'
    };
  }

  // Step 3: Get user info with access token
  getUserInfo(accessToken) {
    const token = this.tokens[accessToken];
    if (!token) {
      return { error: 'Invalid access token' };
    }

    if (Date.now() > token.expiresAt) {
      return { error: 'Access token expired' };
    }

    // Simulate user data from provider
    const users = {
      'user001': {
        id: 'user001',
        name: 'Alice Johnson',
        email: 'alice@example.com',
        picture: 'https://example.com/alice.jpg'
      },
      'user002': {
        id: 'user002',
        name: 'Bob Smith',
        email: 'bob@example.com',
        picture: 'https://example.com/bob.jpg'
      }
    };

    return users[token.userId] || { error: 'User not found' };
  }

  // Revoke access token
  revokeToken(accessToken) {
    delete this.tokens[accessToken];
    return { status: 'revoked' };
  }
}

// Your application
class OAuthClient {
  constructor(clientId, clientSecret, redirectUri) {
    this.clientId = clientId;
    this.clientSecret = clientSecret;
    this.redirectUri = redirectUri;
    this.users = {}; // Store users who logged in via OAuth
  }

  // Step 1: Generate login URL
  getLoginUrl(state) {
    return `https://oauth-provider.com/authorize?` +
           `client_id=${this.clientId}&` +
           `redirect_uri=${this.redirectUri}&` +
           `response_type=code&` +
           `scope=openid%20profile%20email&` +
           `state=${state}`;
  }

  // Step 2: Handle callback and exchange code
  async handleCallback(code, state, provider) {
    console.log(`   Received authorization code: ${code}`);

    // Exchange code for access token (this happens backend-to-backend)
    const tokenResponse = provider.exchangeCodeForToken(
      code,
      this.clientId,
      this.clientSecret
    );

    if (tokenResponse.error) {
      return { error: tokenResponse.error };
    }

    console.log(`   Exchanged code for access token: ${tokenResponse.access_token}`);

    // Get user info
    const userInfo = provider.getUserInfo(tokenResponse.access_token);

    if (userInfo.error) {
      return { error: userInfo.error };
    }

    console.log(`   Retrieved user info: ${userInfo.name}`);

    // Create or update local user
    const userId = `oauth_${userInfo.id}`;
    this.users[userId] = {
      id: userId,
      name: userInfo.name,
      email: userInfo.email,
      picture: userInfo.picture,
      accessToken: tokenResponse.access_token,
      loginProvider: 'oauth',
      loginAt: new Date().toISOString()
    };

    return {
      success: true,
      userId,
      user: this.users[userId]
    };
  }

  // User can revoke access
  revokeAccess(userId, provider) {
    const user = this.users[userId];
    if (user && user.accessToken) {
      provider.revokeToken(user.accessToken);
      console.log(`   Revoked access for ${user.name}`);
      delete this.users[userId];
    }
  }
}

// Demo usage
console.log('=== OAuth 2.0 Authorization Code Flow Demo ===\n');

const provider = new OAuthProvider(
  'my-app-client-id',
  'my-app-client-secret',
  'https://myapp.com/callback'
);

const client = new OAuthClient(
  'my-app-client-id',
  'my-app-client-secret',
  'https://myapp.com/callback'
);

console.log('Step 1: User clicks "Sign in with OAuth"');
const state = 'random-state-' + Math.random().toString(36).substring(7);
const loginUrl = client.getLoginUrl(state);
console.log(`   Redirect URL: ${loginUrl}\n`);

console.log('Step 2: User logs in at OAuth provider');
const userId = 'user001';
const authCode = provider.generateAuthorizationCode(userId);
console.log(`   OAuth provider generates code: ${authCode}\n`);

console.log('Step 3: User redirected back to app with code');
console.log(`   Callback URL: https://myapp.com/callback?code=${authCode}&state=${state}\n`);

console.log('Step 4: Backend exchanges code for token');
(async () => {
  const result = await client.handleCallback(authCode, state, provider);

  if (result.success) {
    console.log(`   ✓ User logged in: ${result.user.name}\n`);

    console.log('Step 5: User data stored in app');
    console.log(`   User ID: ${result.userId}`);
    console.log(`   Name: ${result.user.name}`);
    console.log(`   Email: ${result.user.email}`);
    console.log(`   Login provider: ${result.user.loginProvider}\n`);

    console.log('Step 6: User can revoke access');
    client.revokeAccess(result.userId, provider);
    console.log(`   ✓ Access revoked\n`);
  }

  // Key Takeaways
  console.log('=== Key Takeaways ===');
  console.log('• Authorization code is short-lived (10 min)');
  console.log('• Code exchange happens backend-to-backend (secure)');
  console.log('• Access token is used to fetch user data');
  console.log('• Users can revoke access anytime');
  console.log('• Never expose client secret in frontend code');
  console.log('• Always validate state parameter to prevent CSRF');
  console.log('• Use PKCE flow for mobile and single-page apps');
})();
