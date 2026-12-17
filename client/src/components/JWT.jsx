import React, { useState } from 'react';
import { jwtCreate, jwtVerify } from '../api';
import styles from './Concept.module.css';

export default function JWT() {
  const [userId, setUserId] = useState('user123');
  const [username, setUsername] = useState('alice');
  const [currentToken, setCurrentToken] = useState(null);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    setLoading(true);
    try {
      const response = await jwtCreate(userId, username);
      if (response.data.success) {
        setCurrentToken(response.data.token);
        const parts = response.data.token.split('.');
        setOutput(`
✅ JWT Token Created!

Token Structure:
Header: ${parts[0].substring(0, 40)}...
Payload: ${parts[1].substring(0, 40)}...
Signature: ${parts[2].substring(0, 40)}...

Decoded Claims:
User ID: ${response.data.decoded.userId}
Username: ${response.data.decoded.username}
Expires: ${new Date(response.data.decoded.exp * 1000).toLocaleString()}

Key Points:
✓ Token is self-contained (no server storage needed)
✓ Token is BASE64 encoded (readable but protected by signature)
✓ Signature proves token wasn't tampered with
⚠️ NEVER store sensitive data in JWT (it's readable)

👉 Try clicking "Verify Token" to confirm it's valid!
        `);
      }
    } catch (error) {
      setOutput(`❌ ${error.message}`);
    }
    setLoading(false);
  };

  const handleVerify = async () => {
    if (!currentToken) {
      setOutput('❌ Please create a token first');
      return;
    }

    setLoading(true);
    try {
      const response = await jwtVerify(currentToken);
      if (response.data.success) {
        setOutput(`
✅ Token Valid and Not Expired!

✓ Signature verified
✓ Token not expired

Payload:
${JSON.stringify(response.data.payload, null, 2)}
        `);
      } else {
        setOutput(`❌ ${response.data.error}`);
      }
    } catch (error) {
      setOutput(`❌ ${error.message}`);
    }
    setLoading(false);
  };

  return (
    <div className={styles.concept}>
      <h2>🎫 Concept 2: JWT - Stateless Token-Based Auth</h2>

      <div className={styles.infoBox}>
        JWT is a self-contained token that includes user information. The server verifies the signature without storing any state.
      </div>

      <div className={styles.demoSection}>
        <h3>Try It: Create JWT Token</h3>
        <div className={styles.formGroup}>
          <label>User ID:</label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="user123"
          />
        </div>
        <div className={styles.formGroup}>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="alice"
          />
        </div>
        <button onClick={handleCreate} disabled={loading}>
          🔐 Create JWT Token
        </button>
        <button onClick={handleVerify} disabled={loading} style={{ marginLeft: '10px' }}>
          ✓ Verify Token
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
        <h3>JWT Structure:</h3>
        <div className={styles.flowDiagram}>
          <div>Header.Payload.Signature</div>
          <div></div>
          <div>Header: {"{ \"alg\": \"HS256\", \"typ\": \"JWT\" }"}</div>
          <div>Payload: {"{ \"userId\": \"...\", \"username\": \"...\", \"exp\": \"...\" }"}</div>
          <div>Signature: Cryptographic verification</div>
        </div>
      </div>

      <div className={styles.infoBox} style={{ marginTop: '20px' }}>
        <strong>When to use:</strong> APIs, mobile apps, microservices
      </div>
    </div>
  );
}
