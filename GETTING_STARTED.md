# Getting Started - Learn Authentication Concepts by Code

This project teaches you 7 essential authentication concepts through hands-on code examples. Each concept has its own folder with educational code and documentation.

## Quick Start

### 1. Install Dependencies (Optional)

```bash
npm install
```

The examples use Node.js built-in modules by default. Some advanced examples reference optional packages like `bcrypt` and `jsonwebtoken`, but the core concepts are demonstrated with native Node APIs.

### 2. Run Examples

Each concept has a demo script. Run them directly:

```bash
# 1. Session-based authentication
node 1-sessions/server.js

# 2. JWT tokens
node 2-jwt/jwt-example.js

# 3. OAuth 2.0 flow
node 3-oauth2/oauth2-flow.js

# 4. Multi-factor authentication (TOTP)
node 4-mfa/totp-example.js

# 5. Refresh tokens
node 5-refresh-tokens/refresh-token-flow.js

# 6. Password hashing
node 6-password-hashing/hashing-example.js

# 7. Secure storage
node 7-secure-storage/secure-storage.js
```

### 3. Read the Code

Each folder contains:

- **README.md**: Concept explanation
- **Example code**: Working implementation with comments
- **Key takeaways**: What you should remember

## Learning Path

### Beginner

Start here if you're new to authentication:

1. **Sessions** - Traditional web app authentication
2. **Password Hashing** - How to store passwords safely
3. **Secure Storage** - Where to put secrets

### Intermediate

Once you understand basics: 4. **JWT** - Modern stateless authentication 5. **Refresh Tokens** - Managing token lifecycle 6. **MFA** - Adding security layers

### Advanced

Once you're comfortable: 7. **OAuth 2.0** - Integrating third-party auth

## Project Structure Explained

```
authentication/
├── 1-sessions/
│   ├── README.md           ← Learn about sessions
│   └── server.js           ← Working example
├── 2-jwt/
│   ├── README.md           ← Learn about JWT
│   └── jwt-example.js      ← Working example
├── 3-oauth2/
│   ├── README.md           ← Learn about OAuth 2.0
│   └── oauth2-flow.js      ← Working example
├── 4-mfa/
│   ├── README.md           ← Learn about MFA/TOTP
│   └── totp-example.js     ← Working example
├── 5-refresh-tokens/
│   ├── README.md           ← Learn about refresh tokens
│   └── refresh-token-flow.js ← Working example
├── 6-password-hashing/
│   ├── README.md           ← Learn about hashing
│   └── hashing-example.js  ← Working example
├── 7-secure-storage/
│   ├── README.md           ← Learn about secure storage
│   └── secure-storage.js   ← Working example
├── package.json            ← Dependencies
└── GETTING_STARTED.md      ← This file
```

## Key Concepts Summary

### Sessions (Concept 1)

- **When**: Traditional web apps
- **How**: Server stores session, sends ID in cookie
- **Pros**: Complete control, can revoke instantly
- **Cons**: Doesn't scale across servers easily

### JWT (Concept 2)

- **When**: APIs and mobile apps
- **How**: Stateless token with encrypted data
- **Pros**: Scales easily, self-contained
- **Cons**: Can't revoke until expiry

### OAuth 2.0 (Concept 3)

- **When**: Social login (Google, GitHub)
- **How**: User logs in with third-party, app gets token
- **Pros**: Users don't share passwords
- **Cons**: Complex, depends on external provider

### MFA (Concept 4)

- **When**: Any security-sensitive app
- **How**: Requires 2+ factors (password + code)
- **Pros**: Very secure
- **Cons**: Friction, users can get locked out

### Refresh Tokens (Concept 5)

- **When**: APIs with long sessions
- **How**: Short access token + long refresh token
- **Pros**: Limits damage if token stolen
- **Cons**: More complex implementation

### Password Hashing (Concept 6)

- **When**: Always (every login system)
- **How**: One-way hash with salt
- **Pros**: Can't recover passwords from hash
- **Cons**: Brute force is possible (but hard)

### Secure Storage (Concept 7)

- **When**: Storing secrets
- **How**: Environment variables, encryption, Vault
- **Pros**: Secrets protected
- **Cons**: Adds complexity

## Common Patterns

### 1. User Registration

```
1. User enters password
2. Hash password with bcrypt
3. Store hash in database
4. Never store plain password
```

### 2. User Login with JWT

```
1. User enters username/password
2. Verify password against hash
3. Create JWT token
4. Return token to client
5. Client stores token (httpOnly cookie is best)
6. Client sends token with each API request
```

### 3. Protected API Route

```
1. Client sends Authorization: Bearer <token>
2. Server verifies JWT signature
3. Server checks token expiration
4. Server verifies permissions (scopes)
5. Grant/deny access
```

### 4. Token Refresh

```
1. Access token expires
2. Client sends refresh token to /refresh endpoint
3. Server validates refresh token
4. Server returns new access token
5. Client uses new token for requests
```

### 5. Social Login (OAuth 2.0)

```
1. User clicks "Sign in with Google"
2. Browser redirects to Google login
3. User logs in and approves access
4. Google redirects back with code
5. Backend exchanges code for access token
6. Backend gets user info
7. Backend creates session/JWT
```

## Practice Exercises

After reading each concept, try these:

### Session Exercise

1. Add login rate limiting (max 5 attempts per 15 min)
2. Add session timeout (30 min of inactivity)
3. Add "remember me" functionality

### JWT Exercise

1. Add custom claims (like user role)
2. Implement token blacklist (logout)
3. Add token refresh endpoint

### OAuth Exercise

1. Add scope verification
2. Implement token refresh for OAuth tokens
3. Handle revocation

### MFA Exercise

1. Add backup code generation
2. Add device trust (remember device for 30 days)
3. Add challenge replay prevention

### Refresh Token Exercise

1. Implement token rotation
2. Add device tracking
3. Add suspicious activity detection

### Hashing Exercise

1. Implement password strength meter
2. Add password history (can't reuse)
3. Add password expiration

### Storage Exercise

1. Encrypt database passwords
2. Implement secret rotation
3. Add audit logging

## Real-World Implementation

These examples are educational. For production:

1. **Sessions**: Use `express-session` with Redis store
2. **JWT**: Use `jsonwebtoken` library
3. **OAuth**: Use Passport.js or similar
4. **MFA**: Use `speakeasy` library
5. **Hashing**: Use `bcrypt` library
6. **Storage**: Use AWS Secrets Manager / HashiCorp Vault

## Security Checklist

Before shipping any authentication:

- [ ] Passwords hashed with bcrypt/scrypt/Argon2
- [ ] HTTPS everywhere (TLS 1.2+)
- [ ] Rate limiting on login attempts
- [ ] MFA available for high-security accounts
- [ ] Secrets in environment variables (not code)
- [ ] CSRF protection on form submissions
- [ ] XSS protection (Content-Security-Policy)
- [ ] No sensitive data in logs
- [ ] Secure password reset flow
- [ ] Regular security audits
- [ ] Penetration testing before launch

## Resources

### Documentation

- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8949)
- [OAuth 2.0 Security Guide](https://tools.ietf.org/html/draft-ietf-oauth-security-topics)

### Libraries

- **Sessions**: express-session, passport
- **JWT**: jsonwebtoken, jose
- **Hashing**: bcrypt, scrypt, argon2
- **MFA**: speakeasy, otplib
- **OAuth**: passport-oauth2, next-auth

## Tips for Learning

1. **Read the code first**: Don't just run it, read the comments
2. **Modify and experiment**: Change values, add logging
3. **Compare approaches**: Understand trade-offs
4. **Build a project**: Apply concepts to a real app
5. **Follow security best practices**: Don't cut corners
6. **Stay updated**: Security is constantly evolving

## Questions?

Each concept has a detailed README explaining:

- What the concept is
- How it works
- When to use it
- Pros and cons
- Real-world usage

Start with the concept README, then run the example, then modify it!

Happy learning! 🚀
