// Multi-Factor Authentication (MFA) - TOTP Example

const crypto = require('crypto');

class TOTPManager {
  // Generate a secret for the user
  generateSecret(length = 32) {
    return crypto.randomBytes(length).toString('base64');
  }

  // Generate TOTP code from secret
  generateTOTP(secret) {
    // Convert base64 secret to buffer
    const secretBuffer = Buffer.from(secret, 'base64');

    // Current time in 30-second intervals (Unix timestamp / 30)
    const timeCounter = Math.floor(Date.now() / 1000 / 30);

    // Create HMAC-SHA1
    const hmac = crypto.createHmac('sha1', secretBuffer);
    const timeBuffer = Buffer.alloc(8);
    timeBuffer.writeBigInt64BE(BigInt(timeCounter), 0);
    hmac.update(timeBuffer);

    const digest = hmac.digest();

    // Extract dynamic binary code (DBC)
    const offset = digest[digest.length - 1] & 0xf;
    const dbc = (
      ((digest[offset] & 0x7f) << 24) |
      ((digest[offset + 1] & 0xff) << 16) |
      ((digest[offset + 2] & 0xff) << 8) |
      (digest[offset + 3] & 0xff)
    ) >>> 0;

    // Extract 6 digits
    const totp = (dbc % 1000000).toString().padStart(6, '0');
    return totp;
  }

  // Verify TOTP code (with time window for drift)
  verifyTOTP(secret, code, windowSize = 1) {
    const timeCounter = Math.floor(Date.now() / 1000 / 30);

    // Check current time and nearby windows (for clock drift)
    for (let i = -windowSize; i <= windowSize; i++) {
      const secretBuffer = Buffer.from(secret, 'base64');
      const hmac = crypto.createHmac('sha1', secretBuffer);
      const checkTimeBuffer = Buffer.alloc(8);
      checkTimeBuffer.writeBigInt64BE(BigInt(timeCounter + i), 0);
      hmac.update(checkTimeBuffer);

      const digest = hmac.digest();
      const offset = digest[digest.length - 1] & 0xf;
      const dbc = (
        ((digest[offset] & 0x7f) << 24) |
        ((digest[offset + 1] & 0xff) << 16) |
        ((digest[offset + 2] & 0xff) << 8) |
        (digest[offset + 3] & 0xff)
      ) >>> 0;

      const totp = (dbc % 1000000).toString().padStart(6, '0');

      if (totp === code) {
        return true;
      }
    }

    return false;
  }

  // Generate backup codes
  generateBackupCodes(count = 10) {
    const codes = [];
    for (let i = 0; i < count; i++) {
      const code = crypto
        .randomBytes(4)
        .toString('hex')
        .toUpperCase();
      codes.push(`${code.substring(0, 4)}-${code.substring(4)}`);
    }
    return codes;
  }

  // Get QR code URI (for scanning with authenticator app)
  getQRCodeURI(secret, accountName, issuer = 'MyApp') {
    const encodedAccount = encodeURIComponent(accountName);
    const encodedIssuer = encodeURIComponent(issuer);
    return `otpauth://totp/${encodedIssuer}:${encodedAccount}?` +
           `secret=${secret}&issuer=${encodedIssuer}`;
  }
}

// User database
const users = {
  alice: {
    id: 'alice',
    username: 'alice',
    password: 'hashedpass123',
    mfaEnabled: false,
    mfaSecret: null,
    backupCodes: []
  },
  bob: {
    id: 'bob',
    username: 'bob',
    password: 'hashedpass456',
    mfaEnabled: false,
    mfaSecret: null,
    backupCodes: []
  }
};

// Demo usage
console.log('=== Multi-Factor Authentication (TOTP) Demo ===\n');

const totpManager = new TOTPManager();

// Step 1: Enable MFA for a user
console.log('Step 1: User enables MFA');
const user = users['alice'];
const secret = totpManager.generateSecret();
user.mfaSecret = secret;
console.log(`   ✓ Generated secret: ${secret}`);

// Generate backup codes
user.backupCodes = totpManager.generateBackupCodes(10);
console.log(`   ✓ Generated backup codes:`);
user.backupCodes.slice(0, 3).forEach(code => {
  console.log(`     - ${code}`);
});
console.log(`     ... (7 more)\n`);

// Get QR code URI for authenticator app
const qrUri = totpManager.getQRCodeURI(secret, 'alice@myapp.com', 'MyApp');
console.log('Step 2: User scans QR code with authenticator app');
console.log(`   QR Code URI: ${qrUri}\n`);

// Step 3: Generate TOTP code
console.log('Step 3: Generate TOTP code from authenticator app');
const totpCode = totpManager.generateTOTP(secret);
console.log(`   Current TOTP code: ${totpCode}`);
console.log(`   Code changes every 30 seconds\n`);

// Step 4: Verify TOTP during login
console.log('Step 4: User enters TOTP code during login');
const userCode = totpCode;
const isValid = totpManager.verifyTOTP(secret, userCode);

if (isValid) {
  user.mfaEnabled = true;
  console.log(`   ✓ Code verified: Login successful\n`);
}

// Step 5: Try with invalid code
console.log('Step 5: Attempt login with invalid code');
const invalidCode = '000000';
const isInvalid = totpManager.verifyTOTP(secret, invalidCode);
if (!isInvalid) {
  console.log(`   ✗ Invalid code rejected\n`);
}

// Step 6: Use backup code
console.log('Step 6: User loses device but has backup codes');
const backupCode = user.backupCodes[0];
console.log(`   Using backup code: ${backupCode}`);
user.backupCodes.splice(0, 1); // Remove used code
console.log(`   ✓ Backup code accepted (${user.backupCodes.length} remaining)\n`);

// MFA Login Flow
console.log('=== MFA Login Flow ===');
console.log('1. User enters username/password');
console.log('2. Server validates password');
console.log('3. If MFA enabled, server sends challenge');
console.log('4. User enters TOTP code from authenticator');
console.log('5. Server verifies code (with time window)');
console.log('6. If valid, session created');
console.log('7. If code invalid or expired, ask for new code or backup code\n');

// Key Takeaways
console.log('=== Key Takeaways ===');
console.log('• TOTP is time-based (30 second windows)');
console.log('• Secret must be kept secure on both server and device');
console.log('• Time window (±1 step) handles clock drift');
console.log('• QR codes simplify setup (no manual typing)');
console.log('• Backup codes prevent account lockout');
console.log('• TOTP codes are only 6 digits (small key space)');
console.log('• Rate limit verification attempts to prevent brute force');
console.log('• Consider mandatory MFA for admin/sensitive accounts');
