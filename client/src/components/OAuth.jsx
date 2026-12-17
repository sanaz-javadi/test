import React, { useState } from 'react';
import { oauthAuthorize, oauthExchange } from '../api';
import styles from './Concept.module.css';

export default function OAuth() {
  const [currentAuthCode, setCurrentAuthCode] = useState(null);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuthorize = async () => {
    setLoading(true);
    try {
      const response = await oauthAuthorize();
      if (response.data.success) {
        setCurrentAuthCode(response.data.authCode);
        setOutput(`
✅ Authorization Request Created!

🔗 Redirect URL:
${response.data.redirectUrl}

What would happen:
1. User is redirected to OAuth provider (Google, GitHub)
2. OAuth provider shows login screen
3. User logs in and approves permissions
4. OAuth provider redirects back with code
5. App exchanges code for access token
6. App gets user info from provider

👉 Try clicking "Exchange Code for Token" to continue!
        `);
      }
    } catch (error) {
      setOutput(`❌ ${error.message}`);
    }
    setLoading(false);
  };

  const handleExchange = async () => {
    if (!currentAuthCode) {
      setOutput('❌ Please authorize first');
      return;
    }

    setLoading(true);
    try {
      const response = await oauthExchange(currentAuthCode);
      if (response.data.success) {
        setOutput(`
✅ OAuth Login Successful!

🎫 Access Token: ${response.data.accessToken.substring(0, 40)}...

👤 User Info Retrieved:
Name: ${response.data.userInfo.name}
Email: ${response.data.userInfo.email}
ID: ${response.data.userInfo.id}

Key Security Points:
✓ User never shared their password with your app
✓ User can revoke access anytime in OAuth provider
✓ Authorization code is single-use and expires
✓ Code exchange happens backend-to-backend (secure)
✓ Access token is used to fetch user data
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
      <h2>🌐 Concept 3: OAuth 2.0 - Delegated Authorization</h2>

      <div className={styles.infoBox}>
        OAuth allows users to log in with third-party accounts (Google, GitHub) without sharing
        passwords.
      </div>

      <div className={styles.demoSection}>
        <h3>Try It: OAuth 2.0 Flow</h3>
        <button onClick={handleAuthorize} disabled={loading}>
          👤 Sign in with OAuth Provider
        </button>
        <button onClick={handleExchange} disabled={loading} style={{ marginLeft: '10px' }}>
          🔄 Exchange Code for Token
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
        <h3>Authorization Code Flow:</h3>
        <div className={styles.flowDiagram}>
          <div>1️⃣ User clicks "Sign in with OAuth"</div>
          <div>2️⃣ Redirects to OAuth provider (Google, GitHub)</div>
          <div>3️⃣ User logs in and grants permission</div>
          <div style={{ color: '#28a745' }}>✅ OAuth provider returns authorization code</div>
          <div>4️⃣ App exchanges code for access token</div>
          <div>5️⃣ App gets user info from provider</div>
          <div style={{ color: '#28a745' }}>✅ User is logged in</div>
        </div>
      </div>

      <div className={styles.infoBox} style={{ marginTop: '20px' }}>
        <strong>When to use:</strong> Social login, third-party integrations
      </div>
    </div>
  );
}
