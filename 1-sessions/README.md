# Concept 1: Sessions - Stateful Authentication

## What is Session-Based Authentication?

Session-based authentication stores user state on the server. When a user logs in, the server creates a session and sends a session ID (typically in a cookie) to the client.

## How It Works

1. User logs in with credentials
2. Server validates credentials
3. Server creates a session object (stored in memory/database)
4. Server sends back a session ID in a cookie
5. Client includes cookie in subsequent requests
6. Server looks up session ID to identify user

## Pros

- ✅ Server has complete control
- ✅ Can revoke sessions instantly
- ✅ Automatic logout after inactivity
- ✅ Browser handles cookies automatically

## Cons

- ❌ Requires server memory/database
- ❌ Difficult to scale across multiple servers
- ❌ CSRF attacks possible (requires CSRF tokens)
- ❌ Cookies limited to same-origin

## Key Concepts

- **Session Store**: Where sessions are stored (memory, Redis, database)
- **Session ID**: Unique identifier sent to client in cookie
- **Session Timeout**: How long a session is valid
- **CSRF Protection**: Tokens to prevent cross-site attacks

## Real-World Usage

This is what you use when:

- Building traditional web applications
- Need instant session revocation
- Server is single-instance or clustered with shared store
- Building admin panels or internal tools

## Example Implementation

See `server.js` for a working example using Express.
