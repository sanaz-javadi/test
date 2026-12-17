import React, { useState } from 'react';
import { mfaGenerateSecret, mfaVerifyCode } from '../api';
import styles from './Concept.module.css';

export default function MFA() {
  const [mfaCode, setMfaCode] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const response = await mfaGenerateSecret();
      if (response.data.success) {
        setQrCodeUrl(response.data.qrCode);
        setOutput(`
✅ MFA Secret Generated!

📱 Secret Key: ${response.data.secret}

📲 QR Code (scan with Authenticator app):
Authenticator Apps:
• Google Authenticator
• Microsoft Authenticator
• Authy
• FreeOTP

What happens:
1. You scan the QR code with an authenticator app
2. App displays 6-digit codes that change every 30 seconds
3. When logging in, you enter the code
4. Server verifies code matches what it generated

👉 Enter a 6-digit code below and try "Verify Code"!
        `);
      }
    } catch (error) {
      setOutput(`❌ ${error.message}`);
    }
    setLoading(false);
  };

  const handleVerify = async () => {
    if (!mfaCode || mfaCode.length !== 6) {
      setOutput('❌ Please enter a 6-digit code');
      return;
    }

    setLoading(true);
    try {
      const response = await mfaVerifyCode(mfaCode);
      if (response.data.success) {
        setOutput(`
✅ TOTP Code Verified!

✓ Code is valid
✓ Code matches the time-based algorithm

How TOTP Works:
• Secret key shared between server and your phone
• Current time divided into 30-second intervals
• Code = HMAC-SHA1(secret, time) % 1000000
• Both phone and server generate same code

Security:
✓ Even if password is stolen, can't login without code
✓ Codes expire after 30 seconds (single-use)
✓ No network needed (works offline)
✓ Backup codes protect if you lose your phone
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
      <h2>📱 Concept 4: MFA - Multi-Factor Authentication</h2>

      <div className={styles.infoBox}>
        MFA requires a second factor (like a code from an authenticator app) for added security.
      </div>

      <div className={styles.demoSection}>
        <h3>Try It: Enable TOTP/MFA</h3>
        <button onClick={handleGenerate} disabled={loading}>
          📲 Generate Secret & QR Code
        </button>

        {qrCodeUrl && (
          <div style={{ marginTop: '20px' }}>
            <img src={qrCodeUrl} alt="QR Code" className={styles.qrCode} />
          </div>
        )}

        <div style={{ marginTop: '20px' }}>
          <div className={styles.formGroup}>
            <label>Enter TOTP Code:</label>
            <input
              type="text"
              value={mfaCode}
              onChange={(e) => setMfaCode(e.target.value)}
              placeholder="000000"
              maxLength="6"
            />
          </div>
          <button onClick={handleVerify} disabled={loading}>
            ✓ Verify Code
          </button>
        </div>

        {output && (
          <div className={styles.output}>
            {output.split('\n').map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.demoSection} style={{ marginTop: '20px' }}>
        <h3>TOTP Process:</h3>
        <div className={styles.flowDiagram}>
          <div>1️⃣ User enables MFA</div>
          <div>2️⃣ Scan QR code with authenticator app</div>
          <div>3️⃣ App generates 6-digit codes (changes every 30s)</div>
          <div style={{ color: '#28a745' }}>✅ Enter code during login</div>
          <div>4️⃣ Server verifies code matches</div>
        </div>
      </div>

      <div className={styles.infoBox} style={{ marginTop: '20px' }}>
        <strong>When to use:</strong> High-security accounts (admin, financial, email)
      </div>
    </div>
  );
}
