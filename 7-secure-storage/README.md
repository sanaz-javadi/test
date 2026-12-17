# Concept 7: Secure Storage - Storing Secrets and Sensitive Data

## What Needs Secure Storage?

- API keys and tokens
- Database credentials
- Encryption keys
- Private keys (certificates)
- OAuth secrets
- Payment information
- Sensitive user data

## Storage Locations & Security

### ❌ Never Use

- **Hardcoded in code**: Exposed in git history
- **Committed to git**: Public if repo is public
- **Logs**: Visible to anyone with access
- **Unencrypted files**: Stolen by anyone with disk access

### 🤔 Conditional (with safeguards)

- **Environment variables**: OK for development, not ideal for production
- **Config files**: Only if encrypted and access-controlled
- **localStorage (browser)**: Vulnerable to XSS, don't store tokens
- **cookies**: OK if httpOnly + Secure + SameSite flags set

### ✅ Best Practice

- **Environment variables** (development)
- **Secrets management systems** (production):
  - AWS Secrets Manager
  - Azure Key Vault
  - HashiCorp Vault
  - Google Cloud Secret Manager

- **HSM (Hardware Security Module)**: For critical keys

- **Encrypted at-rest**: Database encryption, encrypted config files

## Secrets Management Best Practices

1. **Rotate secrets regularly**
   - Database passwords
   - API keys
   - OAuth secrets
   - Encryption keys

2. **Principle of Least Privilege**
   - Only give access to secrets needed
   - Revoke access immediately when not needed
   - Use temporary credentials

3. **Audit & Monitor**
   - Log all secret access
   - Alert on unauthorized access
   - Track secret usage

4. **Encryption in Transit**
   - Use HTTPS/TLS for all communication
   - Don't transmit secrets in URLs
   - Use Authorization headers

5. **Encryption at Rest**
   - Database: Transparent encryption (TDE)
   - Files: Use encryption library (AES-256)
   - Backups: Encrypted backups

## Environment Variables in Production

Using `.env` files in production is not ideal but acceptable if:

- Environment variables are protected
- Secrets are encrypted
- Access is monitored
- Rotation is automated
- Never commit `.env` to git

## Real-World Usage

Every production system needs secure storage:

- Backend services: Use Vault/Secrets Manager
- Microservices: Share secrets via secure backend
- Mobile apps: Don't store secrets (use backend)
- SPAs: Never store secrets (use httpOnly cookies)

## Example Implementation

See `secure-storage.js` for practical examples.
