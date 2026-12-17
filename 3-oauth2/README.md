# Concept 3: OAuth 2.0 - Delegated Authorization

## What is OAuth 2.0?

OAuth 2.0 is an authorization framework that allows users to grant third-party applications access to their resources without sharing passwords. It's used for social login (Sign in with Google, GitHub, etc.).

## OAuth 2.0 Flow (Authorization Code Flow)

```
1. User clicks "Sign in with Google"
   ↓
2. App redirects to Google's authorization server
   ↓
3. User logs in and grants permission
   ↓
4. Google redirects back with authorization code
   ↓
5. App exchanges code for access token (backend-to-backend)
   ↓
6. App gets user info and creates session
   ↓
7. User is logged in
```

## Key Concepts

- **Resource Owner**: The user (owns their data)
- **Client**: Your application
- **Authorization Server**: Where users authenticate (Google, GitHub, etc.)
- **Resource Server**: Serves user data (Google API)
- **Authorization Code**: Temporary code exchanged for token
- **Access Token**: Token to access user's resources
- **Scope**: Permissions requested (email, profile, etc.)

## OAuth 2.0 Flows

1. **Authorization Code** (most common, for web apps)
2. **Implicit** (deprecated, for SPAs, now use PKCE)
3. **Client Credentials** (for server-to-server)
4. **Resource Owner Password** (legacy, not recommended)
5. **PKCE** (for mobile apps and SPAs)

## Pros

- ✅ Users don't share passwords with app
- ✅ Users can revoke access anytime
- ✅ Less password reuse
- ✅ Integrates with existing accounts (Google, GitHub)
- ✅ Fine-grained permissions (scopes)

## Cons

- ❌ Complex setup and configuration
- ❌ Depends on external provider
- ❌ User data limited by provider's API
- ❌ Initial setup requires client ID/secret

## Real-World Usage

Use OAuth 2.0 when:

- Implementing social login (Sign in with Google/GitHub/Facebook)
- Integrating with third-party services
- Accessing user data from other platforms
- Building enterprise SSO solutions

## Example Implementation

See `oauth2-flow.js` for a simplified authorization code flow example.
