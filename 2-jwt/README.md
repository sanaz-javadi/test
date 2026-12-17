# Concept 2: JWT (JSON Web Tokens) - Stateless Authentication

## What is JWT?

JWT is a stateless authentication method where the server signs a token containing user information. The client stores and sends this token, and the server verifies it without storing state.

## Token Structure

A JWT has three parts separated by dots:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```

- **Header**: Algorithm & type (`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9`)
- **Payload**: Claims/data (`eyJzdWIiOiIxMjM0NTY3ODkwIn0=`)
- **Signature**: Verification (`SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c`)

## How It Works

1. User logs in with credentials
2. Server validates credentials
3. Server creates JWT with user info and signs it
4. Client stores JWT (localStorage, sessionStorage, or cookie)
5. Client sends JWT in Authorization header on each request
6. Server verifies signature and validates token

## Pros

- ✅ Stateless (no server storage needed)
- ✅ Scales easily across multiple servers
- ✅ Self-contained (all info in token)
- ✅ Works great with APIs and mobile apps
- ✅ Can include metadata/claims

## Cons

- ❌ Cannot revoke instantly (token valid until expiry)
- ❌ Token size is larger
- ❌ Cannot store sensitive data (token is readable)
- ❌ XSS vulnerability if stored in localStorage

## Key Concepts

- **Claims**: Data in the token (iss, sub, aud, exp, iat)
- **Expiration (exp)**: When token expires
- **Issued At (iat)**: When token was created
- **Subject (sub)**: Who the token is for
- **Secret**: Key to sign/verify token (keep secure!)

## Real-World Usage

Use JWT when:

- Building APIs (REST, GraphQL)
- Need stateless authentication
- Scaling across microservices
- Building mobile apps
- Implementing OAuth 2.0

## Example Implementation

See `jwt-example.js` for a working example.
