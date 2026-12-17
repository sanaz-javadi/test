# Concept 5: Refresh Tokens - Managing Token Lifecycle

## What are Refresh Tokens?

Refresh tokens solve the problem of token expiration in JWT-based systems. Instead of forcing users to log in again when a token expires, they use a refresh token to get a new access token.

## Two-Token System

- **Access Token**: Short-lived (15 min - 1 hour)
  - Used for every API request
  - If compromised, limited damage
  - Small attack window

- **Refresh Token**: Long-lived (7 days - 1 year)
  - Used only to get new access tokens
  - Stored securely (HTTP-only cookie or secure storage)
  - If compromised, can be revoked immediately

## Token Exchange Flow

```
1. User logs in
   ↓
2. Server issues access token + refresh token
   ↓
3. Client stores refresh token (securely)
   ↓
4. API requests use access token
   ↓
5. Access token expires
   ↓
6. Client uses refresh token to get new access token
   ↓
7. API requests resume with new token
   ↓
8. User logs out → refresh token is blacklisted
```

## Refresh Token Storage

- **Most Secure**: HTTP-only Secure cookie
- **Good**: IndexedDB with encryption
- **Acceptable**: sessionStorage
- **Bad**: localStorage (vulnerable to XSS)
- **Never**: localStorage unencrypted

## Refresh Token Rotation

Modern best practice: Issue new refresh token with each access token renewal

- Old refresh token is invalidated
- If unauthorized refresh, all tokens revoked (device compromised)
- Prevents token reuse attacks

## Pros

- ✅ Limits damage if access token stolen
- ✅ Users stay logged in without storing long-lived tokens
- ✅ Can revoke refresh tokens immediately
- ✅ Better UX than re-authentication
- ✅ Supports token rotation/refresh

## Cons

- ❌ More complex implementation
- ❌ Requires secure token storage
- ❌ Refresh endpoint must be highly available
- ❌ Additional database queries/lookups

## Real-World Usage

Use refresh tokens for:

- APIs with stateless architecture
- Mobile apps
- Single-page applications (SPAs)
- Any JWT-based system with long user sessions

## Example Implementation

See `refresh-token-flow.js` for a complete example.
