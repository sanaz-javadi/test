import React, { useState } from 'react';
import { hashPassword, verifyPassword } from '../api';
import styles from './Concept.module.css';

export default function PasswordHashing() {
  const [password, setPassword] = useState('');
  const [verifyPass, setVerifyPass] = useState('');
  const [currentHash, setCurrentHash] = useState(null);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleHash = async () => {
    if (!password) {
      setOutput('❌ Please enter a password');
      return;
    }

    setLoading(true);
    try {
      const response = await hashPassword(password);
      if (response.data.success) {
        setCurrentHash(response.data.fullHash);
        setOutput(`
✅ Password Hashed!

🔐 Plain Password: ${response.data.password}
📝 Hashed (truncated): ${response.data.hash}

Key Security Points:
✓ Hash is ONE-WAY (cannot be reversed)
✓ Same password produces different hash each time (salt)
✓ Even if database is stolen, passwords are safe
✗ Never store plain passwords
✗ Never use MD5 or SHA-1 for passwords

Use these algorithms instead:
✓ bcrypt - Most popular, adaptive
✓ scrypt - Memory-hard, resistant to ASIC
✓ Argon2 - State-of-the-art, most secure

👉 Try entering the SAME password below to verify!
        `);
      }
    } catch (error) {
      setOutput(`❌ ${error.message}`);
    }
    setLoading(false);
  };

  const handleVerify = async () => {
    if (!verifyPass) {
      setOutput('❌ Please enter a password to verify');
      return;
    }

    if (!currentHash) {
      setOutput('❌ Please hash a password first');
      return;
    }

    setLoading(true);
    try {
      const response = await verifyPassword(verifyPass, currentHash);
      if (response.data.success) {
        setOutput(`
✅ ${response.data.message}

How Login Works:
1. User enters password on login page
2. Server hashes the entered password
3. Server compares hash with stored hash
4. If hashes match → password correct

Constant-Time Comparison:
✓ Comparison takes same time for correct/incorrect
✓ Prevents timing attacks
✓ Attacker can't guess password character by character
        `);
      } else {
        setOutput(`❌ ${response.data.message}`);
      }
    } catch (error) {
      setOutput(`❌ ${error.message}`);
    }
    setLoading(false);
  };

  return (
    <div className={styles.concept}>
      <h2>🔒 Concept 6: Password Hashing - Secure Storage</h2>

      <div className={styles.infoBox}>
        Never store plain passwords. Hash them with bcrypt/scrypt/Argon2 instead. Hashing is one-way
        and can't be reversed.
      </div>

      <div className={styles.demoSection}>
        <h3>Try It: Hash a Password</h3>
        <div className={styles.formGroup}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>
        <button onClick={handleHash} disabled={loading}>
          🔐 Hash Password
        </button>

        {output && (
          <div className={styles.output}>
            {output.split('\n').map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        )}

        <div style={{ marginTop: '20px' }}>
          <div className={styles.formGroup}>
            <label>Verify Password:</label>
            <input
              type="password"
              value={verifyPass}
              onChange={(e) => setVerifyPass(e.target.value)}
              placeholder="Enter same password"
            />
          </div>
          <button onClick={handleVerify} disabled={loading}>
            ✓ Verify
          </button>
        </div>
      </div>

      <div className={styles.demoSection} style={{ marginTop: '20px' }}>
        <h3>Hashing Algorithms:</h3>
        <div className={styles.flowDiagram}>
          <div>❌ MD5, SHA-1: Too fast, vulnerable to brute force</div>
          <div>❌ SHA-256: Industry accepted but not ideal for passwords</div>
          <div>✅ bcrypt: Adaptive, gets slower over time</div>
          <div>✅ scrypt: Memory-hard, resistant to ASIC attacks</div>
          <div>✅ Argon2: State-of-the-art, most secure</div>
        </div>
      </div>

      <div className={styles.infoBox} style={{ marginTop: '20px' }}>
        <strong>Key point:</strong> Same password produces different hash each time (due to random
        salt)
      </div>
    </div>
  );
}
