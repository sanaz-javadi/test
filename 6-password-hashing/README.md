# Concept 6: Password Hashing - Secure Password Storage

## Why Hash Passwords?

Never store plain text passwords. If your database is compromised, attackers have all user passwords. Password hashing creates a one-way transformation that:

- Cannot be reversed
- Is difficult to brute force
- Verifies password without storing it

## Hashing vs Encryption

- **Hashing**: One-way, deterministic
  - Same input → same hash (but can't reverse)
  - Used for password verification
  - Example: bcrypt, scrypt, Argon2

- **Encryption**: Two-way, requires key
  - Can encrypt and decrypt
  - Used for sensitive data storage
  - Example: AES, ChaCha20

## Password Hashing Algorithms

### ❌ Bad (Don't Use)

- **MD5**: Cryptographically broken, fast (bad for passwords)
- **SHA-1/SHA-256**: Too fast, vulnerable to GPU/ASIC attacks
- **Unsalted hashes**: Vulnerable to rainbow tables

### ✅ Good

- **bcrypt**: Industry standard
  - Adaptive: gets slower over time
  - Built-in salt
  - Configurable work factor
  - 60 characters

- **scrypt**: Stronger than bcrypt
  - Memory-hard (resistant to ASIC)
  - Slower computation
  - Better for high-security apps

- **Argon2**: State-of-the-art
  - Winner of Password Hashing Competition
  - Memory-hard and GPU-resistant
  - Three variants: Argon2i, Argon2d, Argon2id
  - Recommended for new projects

### Medium

- **PBKDF2**: Industry accepted but slower to compute
  - Requires many iterations
  - No memory hardness

## Salts

A salt is random data added to the password before hashing:

- Prevents identical passwords from hashing to same value
- Defeats rainbow table attacks
- Always use cryptographically secure random salts
- bcrypt/scrypt/Argon2 handle salts automatically

## Password Hashing Best Practices

1. **Use bcrypt, scrypt, or Argon2**
   - Never use MD5, SHA-1, or unsalted hashes

2. **Use work factors (cost)**
   - bcrypt: cost 10-12 (default)
   - Increase with hardware improvements

3. **Implement rate limiting**
   - Limit login attempts
   - Slower failed attempts

4. **Force password requirements**
   - Minimum length (12+ characters)
   - Complexity (mix of types)
   - Prevent common passwords

5. **Implement password history**
   - Users can't reuse recent passwords

6. **Support password managers**
   - Don't artificially limit password length
   - Don't require periodic changes without breach

## Real-World Usage

Every application needs password hashing:

- Always hash on backend (never frontend)
- Hash immediately after validation
- Never log or transmit plain passwords
- Support password reset/recovery

## Example Implementation

See `hashing-example.js` for a working bcrypt example.
