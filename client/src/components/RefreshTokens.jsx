import React, { useState } from 'react';
import { refreshCreateTokens, refreshRefreshToken } from '../api';
import styles from './Concept.module.css';

export default function RefreshTokens() {
  const [userId, setUserId] = useState('user123');
  const [currentRefreshToken, setCurrentRefreshToken] = useState(null);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    setLoading(true);
    try {
      const response = await refreshCreateTokens(userId);
      if (response.data.success) {
        setCurrentRefreshToken(response.data.refreshToken);
        setOutput(`
✅ Tokens Created!

🎫 Access Token: ${response.data.accessToken.substring(0, 40)}...
Expires in: ${response.data.accessTokenExpiresIn} seconds (15 min)

🔄 Refresh Token: ${response.data.refreshToken.substring(0, 40)}...
Expires in: ${response.data.refreshTokenExpiresIn} seconds (7 days)

How This Protects You:
• Access token expires quickly (15 min)
  → If stolen, attacker has limited time
• Refresh token is long-lived but secure
  → Stored in httpOnly cookie (can't be stolen by XSS)
• Can revoke refresh token anytime
  → If compromised, can logout all devices instantly

👉 Try clicking "Refresh Access Token" to get a new one!
        `);
      }
    } catch (error) {
      setOutput(`❌ ${error.message}`);
    }
    setLoading(false);
  };

  const handleRefresh = async () => {
    if (!currentRefreshToken) {
      setOutput('❌ Please create tokens first');
      return;
    }

    setLoading(true);
    try {
      const response = await refreshRefreshToken(currentRefreshToken);
      if (response.data.success) {
        setCurrentRefreshToken(response.data.refreshToken);
        setOutput(`
✅ Access Token Refreshed!

🔄 ${response.data.message}

🎫 New Access Token: ${response.data.accessToken.substring(0, 40)}...
🔄 New Refresh Token: ${response.data.refreshToken.substring(0, 40)}...

What Just Happened (Token Rotation):
1. Old refresh token was revoked
2. New access token was issued
3. New refresh token was issued

Why Token Rotation?
✓ If attacker steals refresh token, it's one-time use
✓ Each refresh invalidates the old one
✓ Prevents token reuse attacks
✓ Allows detection of compromised tokens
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
      <h2>🔄 Concept 5: Refresh Tokens - Token Lifecycle</h2>

      <div className={styles.infoBox}>
        Use short-lived access tokens + long-lived refresh tokens. When access token expires, use
        refresh token to get a new one.
      </div>

      <div className={styles.demoSection}>
        <h3>Try It: Token Lifecycle</h3>
        <div className={styles.formGroup}>
          <label>User ID:</label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="user123"
          />
        </div>
        <button onClick={handleCreate} disabled={loading}>
          🔐 Create Access + Refresh Tokens
        </button>
        <button onClick={handleRefresh} disabled={loading} style={{ marginLeft: '10px' }}>
          🔄 Refresh Access Token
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
        <h3>Token Rotation Process:</h3>
        <div className={styles.flowDiagram}>
          <div>1️⃣ User logs in</div>
          <div style={{ color: '#28a745' }}>
            ✅ Get: Access Token (15 min) + Refresh Token (7 days)
          </div>
          <div>2️⃣ Make API requests with Access Token</div>
          <div>3️⃣ Access Token expires → 401 error</div>
          <div style={{ color: '#28a745' }}>✅ Send Refresh Token → get new Access Token</div>
          <div>4️⃣ Old Refresh Token is revoked (token rotation)</div>
        </div>
      </div>

      <div className={styles.infoBox} style={{ marginTop: '20px' }}>
        <strong>Why:</strong> Limits damage if token is stolen. Access token is short-lived, refresh
        token can be revoked instantly.
      </div>
    </div>
  );
}
