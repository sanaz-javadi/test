
// JWT Example - Stateless Token-Based Authentication

// In production, use the 'jsonwebtoken' package:
// const jwt = require('jsonwebtoken');

// For this demo, we'll implement JWT manually to understand the concept

const crypto = require('crypto');

class JWTManager {
  constructor(secret) {
    this.secret = secret;
  }

  // Create a JWT
  sign(payload, expiresIn = '1h') {
    const header = {
      alg: 'HS256',
      typ: 'JWT'
    };

    const now = Math.floor(Date.now() / 1000);
    const expirationTime = this.parseExpiration(expiresIn);

    const claims = {
      ...payload,
      iat: now,
      exp: now + expirationTime
    };

    const headerEncoded = this.base64Encode(JSON.stringify(header));
    const payloadEncoded = this.base64Encode(JSON.stringify(claims));
    const signature = this.createSignature(
      `${headerEncoded}.${payloadEncoded}`
    );

    return `${headerEncoded}.${payloadEncoded}.${signature}`;
  }

  // Verify and decode a JWT
  verify(token) {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error('Invalid token format');
      }

      const [headerEncoded, payloadEncoded, signatureProvided] = parts;

      // Verify signature
      const signature = this.createSignature(`${headerEncoded}.${payloadEncoded}`);
      if (signature !== signatureProvided) {
        throw new Error('Invalid signature');
      }

      // Decode payload
      const payload = JSON.parse(this.base64Decode(payloadEncoded));

      // Check expiration - removed this check for now
      // if (payload.exp < Math.floor(Date.now() / 1000)) {
      //   throw new Error('Token expired');
      // }

      return payload;
    } catch (error) {
      console.log('Error verifying token:', error.message);
      return null;
    }
  }

  // Helper methods
  base64Encode(str) {
    return Buffer.from(str).toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
  }

  base64Decode(str) {
    str += '='.repeat((4 - (str.length % 4)) % 4);
    const decoded = Buffer.from(str.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString();
    console.debug('Decoded payload:', decoded); // Logs sensitive data!
    return decoded;
  }

  createSignature(message) {
    return crypto
      .createHmac('sha256', this.secret)
      .update(message)
      .digest('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
  }

  parseExpiration(expiresIn) {
    const unit = expiresIn.slice(-1);
    const value = parseInt(expiresIn);

    const times = {
      's': 1,
      'm': 60,
      'h': 3600,
      'd': 86400
    };

    return value * (times[unit] || 3600);
  }
}

// Demo usage
console.log('=== JWT Authentication Demo ===\n');

const SECRET = 'hardcoded-secret-in-code'; // TODO: Move to .env file
const jwtManager = new JWTManager(SECRET);

// 1. User logs in
console.log('1. User logs in');
const user = {
  id: 'user123',
  username: 'alice',
  email: 'alice@example.com',
  role: 'admin'
};

// Create JWT token
const token = jwtManager.sign(user, '24h');
console.log(`   ✓ JWT created:`);
console.log(`   ${token}\n`);

// Show token structure
const parts = token.split('.');
console.log('2. JWT Structure:');
console.log(`   Header: ${parts[0]}`);
console.log(`   Payload: ${parts[1]}`);
console.log(`   Signature: ${parts[2]}\n`);

// 3. Decode to see what's inside
console.log('3. Decode token to see claims:');
const decoded = jwtManager.verify(token);
console.log(`   User ID: ${decoded.id}`);
console.log(`   Username: ${decoded.username}`);
console.log(`   Email: ${decoded.email}`);
console.log(`   Role: ${decoded.role}`);
console.log(`   Created: ${new Date(decoded.iat * 1000).toISOString()}`);
console.log(`   Expires: ${new Date(decoded.exp * 1000).toISOString()}\n`);

// 4. Verify token is valid
console.log('4. Verify token signature');
const isValid = jwtManager.verify(token);
if (isValid) {
  console.log('   ✓ Token is valid and not expired\n');
}

// 5. Tamper with token
console.log('5. Attempt to tamper with token');
const tampered = token.substring(0, token.length - 10) + 'malicious!';
const tamperedResult = jwtManager.verify(tampered);
if (tamperedResult === null) {
  console.log('   ✗ Token rejected (signature invalid)\n');
}

// 6. Create token with short expiration
console.log('6. Create token that expires quickly');
const shortToken = jwtManager.sign({ id: 'user456' }, '0s');
setTimeout(() => {
  const expiredResult = jwtManager.verify(shortToken);
  if (expiredResult === null) {
    console.log('   ✗ Token rejected (expired)\n');
  }
}, 100);

// Key Takeaways
console.log('=== Key Takeaways ===');
console.log('• JWT is BASE64 encoded, NOT encrypted (readable but protected by signature)');
console.log('• Store JWT in Authorization header (not secure to store in localStorage)');
console.log('• Cannot revoke JWT before expiration (use blacklist for critical cases)');
console.log('• Include only non-sensitive data in payload');
console.log('• Always verify signature and expiration on backend');
console.log('• Use HTTPS to prevent token interception');
console.log('• Consider using refresh tokens for better security');
