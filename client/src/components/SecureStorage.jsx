import React, { useState } from 'react';
import { encryptSecret } from '../api';
import styles from './Concept.module.css';

export default function SecureStorage() {
  const [secret, setSecret] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEncrypt = async () => {
    if (!secret) {
      setOutput('❌ Please enter a secret to encrypt');
      return;
    }

    setLoading(true);
    try {
      const response = await encryptSecret(secret);
      if (response.data.success) {
        setOutput(`
✅ Secret Encrypted!

🔐 Plain Secret: ${secret.substring(0, 50)}
🔒 Encrypted (truncated): ${response.data.encrypted}

Encryption Details:
Algorithm: AES-256-CBC
IV: ${response.data.iv}

Where to Store Secrets:
❌ NEVER: Hardcoded in code
❌ NEVER: Committed to git
⚠️ Development: .env file (add to .gitignore)
✅ Production: AWS Secrets Manager / HashiCorp Vault

Best Practices:
✓ Encrypt secrets at rest (database)
✓ Encrypt secrets in transit (HTTPS/TLS)
✓ Rotate secrets regularly
✓ Limit access (principle of least privilege)
✓ Audit and log secret access
✓ Never log sensitive values
        `);
      }
    } catch (error) {
      setOutput(`❌ ${error.message}`);
    }
    setLoading(false);
  };

  return (
    <div className={styles.concept}>
      <h2>🗝️ Concept 7: Secure Storage - Storing Secrets</h2>

      <div className={styles.infoBox}>
        API keys, database passwords, encryption keys - all need secure storage. Never hardcode
        secrets in code.
      </div>

      <div className={styles.demoSection}>
        <h3>Try It: Encrypt a Secret</h3>
        <div className={styles.formGroup}>
          <label>Secret to encrypt:</label>
          <input
            type="text"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            placeholder="Enter your secret (API key, password, etc)"
          />
        </div>
        <button onClick={handleEncrypt} disabled={loading}>
          🔐 Encrypt Secret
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
        <h3>Secret Storage Hierarchy:</h3>
        <div className={styles.flowDiagram}>
          <div>❌ NEVER: Hardcoded in code</div>
          <div>❌ NEVER: Committed to git</div>
          <div>❌ NEVER: Unencrypted files</div>
          <div>⚠️ Development: Environment variables (.env)</div>
          <div>✅ Production: AWS Secrets Manager / Vault</div>
          <div>✅ Always: Encrypted at rest and in transit</div>
        </div>
      </div>

      <div className={styles.infoBox} style={{ marginTop: '20px' }}>
        <strong>Best practice:</strong> Use HashiCorp Vault or AWS Secrets Manager in production
      </div>
    </div>
  );
}
