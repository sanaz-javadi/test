import React, { useState } from 'react';
import { sessionLogin, sessionVerify, sessionLogout } from '../api';
import styles from './Concept.module.css';

export default function Sessions() {
  const [username, setUsername] = useState('alice');
  const [password, setPassword] = useState('password123');
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const response = await sessionLogin(username, password);
      if (response.data.success) {
        setCurrentSessionId(response.data.sessionId);
        setOutput(`
✅ Login Successful!

📌 Session ID: ${response.data.sessionId.substring(0, 30)}...
🍪 Cookie: sessionId=${response.data.sessionId.substring(0, 20)}...

What happened:
1. Server validated your credentials
2. Created a session object on the server
3. Sent back session ID in a cookie
4. Browser will include this cookie on every request

👉 Try clicking "Verify Session" to confirm it works!
        `);
      }
    } catch (error) {
      setOutput(`❌ ${error.response?.data?.error || 'Login failed'}`);
    }
    setLoading(false);
  };

  const handleVerify = async () => {
    if (!currentSessionId) {
      setOutput('❌ Please login first');
      return;
    }

    setLoading(true);
    try {
      const response = await sessionVerify(currentSessionId);
      if (response.data.success) {
        setOutput(`
✅ Session Valid!

👤 User: ${response.data.session.username}
⏰ Created: ${new Date(response.data.session.createdAt).toLocaleString()}
⏱️ Last Activity: ${new Date(response.data.session.lastActivity).toLocaleString()}

How it works:
- Server looked up session ID in its store
- Found your user data
- Updated last activity timestamp
        `);
      } else {
        setOutput(`❌ ${response.data.error}`);
      }
    } catch (error) {
      setOutput('❌ Verification failed');
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    if (!currentSessionId) {
      setOutput('❌ No active session');
      return;
    }

    setLoading(true);
    try {
      const response = await sessionLogout(currentSessionId);
      if (response.data.success) {
        setCurrentSessionId(null);
        setOutput(`
✅ Logout Successful!

🗑️ Session destroyed from server
🍪 Cookie will be cleared by browser

Next request without valid sessionId will be rejected!
        `);
      }
    } catch (error) {
      setOutput('❌ Logout failed');
    }
    setLoading(false);
  };

  return (
    <div className={styles.concept}>
      <h2>🔑 Concept 1: Sessions - Stateful Authentication</h2>

      <div className={styles.infoBox}>
        Sessions store user state on the server. When you log in, the server creates a session and
        sends a session ID in a cookie.
      </div>

      <div className={styles.demoSection}>
        <h3>Try It: Login with Session</h3>
        <div className={styles.formGroup}>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="alice"
          />
        </div>
        <div className={styles.formGroup}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password123"
          />
        </div>
        <button onClick={handleLogin} disabled={loading}>
          🔐 Login
        </button>
        <button onClick={handleVerify} disabled={loading} style={{ marginLeft: '10px' }}>
          ✓ Verify Session
        </button>
        <button onClick={handleLogout} disabled={loading} style={{ marginLeft: '10px' }}>
          ✗ Logout
        </button>

        {output && (
          <div className={styles.output}>
            {output.split('\n').map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.demoSection} style={{ marginTop: '20px' }}>
        <h3>How It Works:</h3>
        <div className={styles.flowDiagram}>
          <div>1️⃣ User logs in with username & password</div>
          <div>2️⃣ Server validates credentials</div>
          <div>3️⃣ Server creates session (stored in memory/database)</div>
          <div style={{ color: '#28a745' }}>✅ Server sends back session ID in cookie</div>
          <div>4️⃣ Browser includes cookie on every request</div>
          <div>5️⃣ Server looks up session to identify user</div>
        </div>
      </div>

      <div className={styles.infoBox} style={{ marginTop: '20px' }}>
        <strong>When to use:</strong> Traditional web apps, admin panels, internal tools
      </div>
    </div>
  );
}
