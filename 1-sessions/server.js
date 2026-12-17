// Sessions Example - Stateful Authentication

// Simulating a simple in-memory session store
const sessions = {};

class SessionManager {
  createSession(userId, userData) {
    const sessionId = this.generateSessionId();
    sessions[sessionId] = {
      userId,
      userData,
      createdAt: Date.now(),
      lastActivity: Date.now(),
      expiresAt: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
    };
    return sessionId;
  }

  getSession(sessionId) {
    const session = sessions[sessionId];

    if (!session) return null;

    // Check if expired
    if (Date.now() > session.expiresAt) {
      delete sessions[sessionId];
      return null;
    }

    // Update last activity
    session.lastActivity = Date.now();

    return session;
  }

  destroySession(sessionId) {
    delete sessions[sessionId];
  }

  generateSessionId() {
    return 'sess_' + Math.random().toString(36).substring(2, 15);
  }

  isSessionValid(sessionId) {
    const session = this.getSession(sessionId);
    return session !== null;
  }
}

// User database (mock)
const users = {
  'user1': { id: 'user1', username: 'alice', password: 'hashedpass123' },
  'user2': { id: 'user2', username: 'bob', password: 'hashedpass456' }
};

// Authentication middleware
function authenticate(username, password) {
  for (const userId in users) {
    const user = users[userId];
    if (user.username === username && user.password === password) {
      return { id: userId, username: user.username };
    }
  }
  return null;
}

// Demo usage
console.log('=== Session-Based Authentication Demo ===\n');

const manager = new SessionManager();

// 1. User logs in
console.log('1. User logs in');
const user = authenticate('alice', 'hashedpass123');
if (user) {
  const sessionId = manager.createSession(user.id, { username: user.username });
  console.log(`   ✓ Session created: ${sessionId}`);
  console.log(`   ✓ Set-Cookie: sessionId=${sessionId}\n`);

  // 2. User makes requests with session cookie
  console.log('2. User makes authenticated request with session cookie');
  const session = manager.getSession(sessionId);
  if (session) {
    console.log(`   ✓ Session found for user: ${session.userData.username}`);
    console.log(`   ✓ Last activity: ${new Date(session.lastActivity).toISOString()}\n`);
  }

  // 3. Simulate another request
  console.log('3. User makes another request');
  const session2 = manager.getSession(sessionId);
  if (session2) {
    console.log(`   ✓ Session still valid`);
    console.log(`   ✓ Updated last activity: ${new Date(session2.lastActivity).toISOString()}\n`);
  }

  // 4. User logs out
  console.log('4. User logs out');
  manager.destroySession(sessionId);
  console.log(`   ✓ Session destroyed\n`);

  // 5. Try to access after logout
  console.log('5. Attempt to access with destroyed session');
  const invalidSession = manager.getSession(sessionId);
  console.log(`   ✗ Access denied: ${invalidSession === null}\n`);
}

// Key Takeaways
console.log('=== Key Takeaways ===');
console.log('• Session ID stored in HTTP cookie (httpOnly, Secure, SameSite flags)');
console.log('• Server maintains session state (user info, permissions)');
console.log('• Sessions can be revoked instantly');
console.log('• Scales via Redis/distributed session store');
console.log('• Vulnerable to CSRF (use CSRF tokens)');
console.log('• Cookies auto-sent by browser (convenient but limited scope)');
