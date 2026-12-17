# Concept 4: Multi-Factor Authentication (MFA) - Adding Security Layers

## What is MFA?

Multi-Factor Authentication requires users to verify their identity using multiple methods. Even if a password is compromised, attackers can't access the account without the second factor.

## MFA Methods

1. **TOTP (Time-based One-Time Password)**
   - Apps: Google Authenticator, Authy, Microsoft Authenticator
   - Based on time and secret key
   - 30-second rolling codes

2. **SMS OTP**
   - Code sent via text message
   - Less secure (SIM swapping, interception)

3. **Email OTP**
   - Code sent via email
   - Better than SMS, still not ideal

4. **Biometric**
   - Fingerprint, face recognition
   - Hardware-based, very secure

5. **Security Keys**
   - USB/NFC hardware tokens (YubiKey)
   - Most secure, resistant to phishing

6. **Backup Codes**
   - Generated during MFA setup
   - Used if primary method unavailable

## TOTP Deep Dive

TOTP (RFC 6238) uses:

- A shared secret between server and client
- Current time (divided into 30-second intervals)
- HMAC-SHA1 to generate 6-digit codes

Formula: `TOTP = HMAC-SHA1(secret, time) % 1000000`

## MFA Flow

```
1. User enters username & password
   ↓
2. Server validates credentials
   ↓
3. Server sends MFA challenge
   ↓
4. User enters code from authenticator app
   ↓
5. Server verifies code
   ↓
6. User granted access
```

## Pros

- ✅ Significantly increases security
- ✅ Protects against password reuse/bruteforce
- ✅ TOTP works offline (no server call needed)
- ✅ Backup codes prevent lockouts
- ✅ User controls which devices need MFA

## Cons

- ❌ User experience friction
- ❌ Support burden (lost codes, etc.)
- ❌ Implementation complexity
- ❌ Users can lose access if they lose device

## Real-World Usage

Implement MFA for:

- Admin/privileged accounts (required)
- Financial accounts (banking, payment)
- Email accounts (recovery method)
- Developer accounts (GitHub, AWS)
- Security-sensitive applications

## Example Implementation

See `totp-example.js` for a working TOTP example.
