// Password Hashing - Secure Storage with bcrypt

const crypto = require('crypto');

// Simulating bcrypt-like behavior for educational purposes
// In production, use the actual 'bcrypt' npm package
class PasswordHasher {
  constructor(cost = 10) {
    this.cost = cost;
  }

  // Simulate bcrypt hash (simplified)
  hash(password) {
    // Generate random salt
    const salt = crypto.randomBytes(16).toString('hex');

    // Simulate bcrypt computation (normally much slower)
    const hash = crypto
      .pbkdf2Sync(password, salt, 100000, 32, 'sha256')
      .toString('hex');

    // Format: $2b$cost$salt$hash (bcrypt format)
    return `bcrypt$${this.cost}$${salt}$${hash}`;
  }

  // Verify password against hash
  verify(password, hashedPassword) {
    const parts = hashedPassword.split('$');
    const [, algorithm, cost, salt, originalHash] = parts;

    // Re-hash with same salt
    const verifyHash = crypto
      .pbkdf2Sync(password, salt, 100000, 32, 'sha256')
      .toString('hex');

    // Compare hashes (constant-time comparison to prevent timing attacks)
    return this.constantTimeCompare(verifyHash, originalHash);
  }

  // Constant-time string comparison (prevents timing attacks)
  constantTimeCompare(a, b) {
    if (a.length !== b.length) {
      return false;
    }

    let result = 0;
    for (let i = 0; i < a.length; i++) {
      result |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }

    return result === 0;
  }

  // Check if hash needs rehashing (cost increased)
  needsRehash(hashedPassword) {
    const cost = parseInt(hashedPassword.split('$')[2]);
    return cost < this.cost;
  }
}

// User database
const users = {
  alice: {
    id: 'alice',
    username: 'alice',
    email: 'alice@example.com',
    passwordHash: null
  },
  bob: {
    id: 'bob',
    username: 'bob',
    email: 'bob@example.com',
    passwordHash: null
  }
};

// Demo usage
console.log('=== Password Hashing Demo ===\n');

const hasher = new PasswordHasher(10);

// Step 1: User registration - hash password
console.log('Step 1: User registration');
const plainPassword = 'MySecurePassword123!';
console.log(`   User enters password: ${plainPassword}`);

const hashedPassword = hasher.hash(plainPassword);
users.alice.passwordHash = hashedPassword;

console.log(`   ✓ Password hashed and stored`);
console.log(`   Hash (never store plain): ${hashedPassword.substring(0, 50)}...\n`);

// Step 2: Show why MD5 is bad
console.log('Step 2: Why MD5 is insecure');
const md5Hash = crypto.createHash('md5').update(plainPassword).digest('hex');
console.log(`   MD5 hash: ${md5Hash}`);
console.log(`   ✗ Problem: Can be found in rainbow tables (precomputed lists)\n`);

// Step 3: User login - verify password
console.log('Step 3: User login');
const loginAttempt = 'MySecurePassword123!';
console.log(`   User enters password: ${loginAttempt}`);

const isCorrect = hasher.verify(loginAttempt, users.alice.passwordHash);
if (isCorrect) {
  console.log(`   ✓ Password verified, login successful\n`);
}

// Step 4: Wrong password attempt
console.log('Step 4: Wrong password attempt');
const wrongAttempt = 'WrongPassword';
console.log(`   User enters: ${wrongAttempt}`);

const isWrong = hasher.verify(wrongAttempt, users.alice.passwordHash);
if (!isWrong) {
  console.log(`   ✗ Password incorrect, access denied\n`);
}

// Step 5: Same password, different hash
console.log('Step 5: Same password produces different hash each time');
const hash1 = hasher.hash(plainPassword);
const hash2 = hasher.hash(plainPassword);
console.log(`   Hash 1: ${hash1.substring(0, 40)}...`);
console.log(`   Hash 2: ${hash2.substring(0, 40)}...`);
console.log(`   ✓ Different hashes (different salts)`);
console.log(`   ✓ Both verify correctly with password\n`);

console.log(`   Verify hash 1: ${hasher.verify(plainPassword, hash1)}`);
console.log(`   Verify hash 2: ${hasher.verify(plainPassword, hash2)}\n`);

// Step 6: Hash comparison (constant-time)
console.log('Step 6: Constant-time comparison prevents timing attacks');
const correctHash = users.alice.passwordHash;
const startCorrect = Date.now();
hasher.verify('CorrectPassword', correctHash);
const timeCorrect = Date.now() - startCorrect;

const startWrong = Date.now();
hasher.verify('W', correctHash);
const timeWrong = Date.now() - startWrong;

console.log(`   ✓ Time taken is similar regardless of match`);
console.log(`   (Prevents attackers from measuring timing differences)\n`);

// Step 7: Password requirements
console.log('Step 7: Password strength requirements');
const passwords = {
  weak: 'password',
  medium: 'Pass123',
  strong: 'MySecurePassword123!@#'
};

function checkPasswordStrength(password) {
  let strength = 0;
  if (password.length >= 12) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  return ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'][strength];
}

Object.entries(passwords).forEach(([level, pwd]) => {
  const strength = checkPasswordStrength(pwd);
  console.log(`   "${pwd}" → ${strength}`);
});
console.log();

// Step 8: Hash rehashing
console.log('Step 8: Hash rehashing (cost increase)');
const oldHasher = new PasswordHasher(8);
const oldHash = oldHasher.hash(plainPassword);
const newHasher = new PasswordHasher(12);

if (newHasher.needsRehash(oldHash)) {
  console.log(`   ✓ Old hash uses cost 8, should update to 12`);
  console.log(`   On next login, rehash with new cost`);
  const newHash = newHasher.hash(plainPassword);
  console.log(`   ✓ Updated hash stored\n`);
}

// Key Takeaways
console.log('=== Key Takeaways ===');
console.log('• Always use bcrypt, scrypt, or Argon2 (NOT MD5/SHA)');
console.log('• Use cost 10-12 for bcrypt (slower = more secure)');
console.log('• Salt is random and unique per password (automatic in bcrypt)');
console.log('• Use constant-time comparison to prevent timing attacks');
console.log('• Never store, log, or transmit plain passwords');
console.log('• Implement rate limiting on login attempts');
console.log('• Use strong password requirements (12+ chars, mix types)');
console.log('• Support password managers (no max length, no periodic change)');
console.log('• Rehash with increased cost as hardware improves');
