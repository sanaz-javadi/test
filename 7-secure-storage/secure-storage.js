// Secure Storage - Storing Secrets and Sensitive Data

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// Environment-based secrets (simulated)
const environmentSecrets = {
  development: {
    DATABASE_URL: 'postgresql://user:pass@localhost:5432/mydb',
    JWT_SECRET: 'dev-secret-123',
    API_KEY: 'dev-api-key-456'
  },
  production: {
    // In production, these come from Vault/Secrets Manager
    DATABASE_URL: process.env.DATABASE_URL || '[SECURE VAULT]',
    JWT_SECRET: process.env.JWT_SECRET || '[SECURE VAULT]',
    API_KEY: process.env.API_KEY || '[SECURE VAULT]'
  }
};

// Simulating encrypted secret storage
class SecureStorage {
  constructor() {
    this.encryptionKey = crypto.randomBytes(32); // Should be from secure source
    this.secrets = {};
  }

  // Encrypt a secret
  storeSecret(key, value) {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv('aes-256-cbc', this.encryptionKey, iv);

    let encrypted = cipher.update(value, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    this.secrets[key] = {
      encrypted,
      iv: iv.toString('hex'),
      algorithm: 'aes-256-cbc',
      timestamp: Date.now()
    };

    return { status: 'stored', key };
  }

  // Decrypt a secret
  getSecret(key) {
    const stored = this.secrets[key];
    if (!stored) {
      return { error: 'Secret not found', key };
    }

    try {
      const iv = Buffer.from(stored.iv, 'hex');
      const decipher = crypto.createDecipheriv(
        stored.algorithm,
        this.encryptionKey,
        iv
      );

      let decrypted = decipher.update(stored.encrypted, 'hex', 'utf8');
      decrypted += decipher.final('utf8');

      return { value: decrypted, timestamp: stored.timestamp };
    } catch (error) {
      return { error: 'Failed to decrypt secret' };
    }
  }

  // List all stored secrets (without values)
  listSecrets() {
    return Object.keys(this.secrets).map(key => ({
      key,
      timestamp: this.secrets[key].timestamp,
      algorithm: this.secrets[key].algorithm
    }));
  }

  // Rotate a secret (generate new, keep old as backup)
  rotateSecret(key, newValue) {
    const oldSecret = this.secrets[key];

    this.storeSecret(key, newValue);
    this.secrets[key].previousValue = oldSecret?.encrypted;

    return { status: 'rotated', key };
  }

  // Clear a secret
  deleteSecret(key) {
    delete this.secrets[key];
    return { status: 'deleted', key };
  }
}

// Demo usage
console.log('=== Secure Storage Demo ===\n');

// Part 1: Environment variables
console.log('Part 1: Environment Variables');
console.log('================================');
const env = process.env.NODE_ENV || 'development';
const secrets = environmentSecrets[env];

console.log(`Current environment: ${env}`);
console.log('Loaded secrets:');
Object.keys(secrets).forEach(key => {
  console.log(`  ${key}: ${secrets[key].substring(0, 20)}...`);
});
console.log();

// Part 2: .env file management
console.log('Part 2: .env File Management');
console.log('=============================');
console.log('✓ Create .env file with secrets');
console.log('✓ Add .env to .gitignore');
console.log('✓ Never commit .env to git');
console.log('✓ Document .env.example (without values)\n');

// Example .env.example
const exampleEnv = `# Environment Configuration
# Copy this to .env and fill in actual values

DATABASE_URL=postgresql://user:password@localhost:5432/mydb
JWT_SECRET=your-secret-key-here
API_KEY=your-api-key-here
OAUTH_CLIENT_SECRET=your-oauth-secret
ENCRYPTION_KEY=your-encryption-key
`;

console.log('.env.example template:');
console.log(exampleEnv);

// Part 3: Encrypted secret storage
console.log('Part 3: Encrypted Secret Storage');
console.log('=================================');

const storage = new SecureStorage();

// Store secrets
console.log('Storing secrets (encrypted):');
storage.storeSecret('db_password', 'SuperSecurePassword123!');
storage.storeSecret('api_key', 'sk_live_abcd1234efgh5678');
storage.storeSecret('encryption_key', crypto.randomBytes(32).toString('hex'));

console.log('✓ 3 secrets stored and encrypted\n');

// Retrieve secrets
console.log('Retrieving secrets:');
const dbPass = storage.getSecret('db_password');
console.log(`✓ db_password: ${dbPass.value}`);
const apiKey = storage.getSecret('api_key');
console.log(`✓ api_key: ${apiKey.value}\n`);

// List secrets
console.log('Listing stored secrets (without exposing values):');
const list = storage.listSecrets();
list.forEach(item => {
  console.log(`  - ${item.key} (${item.algorithm})`);
});
console.log();

// Part 4: Secret rotation
console.log('Part 4: Secret Rotation');
console.log('========================');
console.log('Old API key: sk_live_abcd1234efgh5678');

storage.rotateSecret('api_key', 'sk_live_new9999xyz');
console.log('✓ API key rotated to: sk_live_new9999xyz');
console.log('✓ Old value kept as backup\n');

// Part 5: Browser storage (Don't do this for sensitive data!)
console.log('Part 5: Browser Storage - What NOT To Do');
console.log('=========================================');
console.log('❌ localStorage: Plain text, vulnerable to XSS');
console.log('❌ sessionStorage: Same risks as localStorage');
console.log('✓ httpOnly Cookies: Not accessible to JavaScript (XSS safe)');
console.log('✓ Secure flag: Only sent over HTTPS');
console.log('✓ SameSite flag: Prevents CSRF attacks\n');

// Part 6: Secret transmission
console.log('Part 6: Secret Transmission');
console.log('============================');
console.log('❌ In URL: ?password=secret123');
console.log('❌ In request body (GET): Visible in URL bar');
console.log('❌ In plain HTTP: Interceptable');
console.log('✓ Authorization header with HTTPS');
console.log('✓ POST body with HTTPS');
console.log('✓ Always use TLS/HTTPS\n');

// Part 7: Common mistakes
console.log('Part 7: Common Secrets Management Mistakes');
console.log('===========================================');
console.log('❌ Hardcoding secrets in code');
console.log('❌ Committing .env file to git');
console.log('❌ Using same secret in dev and prod');
console.log('❌ Never rotating secrets');
console.log('❌ Logging sensitive values');
console.log('❌ Storing secrets in cookies (unless httpOnly)');
console.log('❌ No access control on secrets');
console.log('❌ Not encrypting secrets in database\n');

// Best practices summary
console.log('=== Best Practices Summary ===');
console.log('✓ Use environment variables or Vault');
console.log('✓ Encrypt secrets at rest');
console.log('✓ Use TLS/HTTPS for transmission');
console.log('✓ Rotate secrets regularly');
console.log('✓ Limit access (principle of least privilege)');
console.log('✓ Audit and monitor secret access');
console.log('✓ Never log or display secrets');
console.log('✓ Use different secrets for dev/staging/prod');
console.log('✓ Implement automatic secret rotation');
console.log('✓ For production: Use AWS Secrets Manager, Vault, etc.');
