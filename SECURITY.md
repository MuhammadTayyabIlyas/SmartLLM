# 🔒 Security and Privacy

## API Key Protection

### ✅ What We Do

1. **Never Commit API Keys**
   - API keys are stored in `~/.openrouter/config.json`
   - This file is in `.gitignore`
   - The repository only includes `.env.example` (template)

2. **Environment Variables**
   - Support for `OPENROUTER_API_KEY` environment variable
   - Keys can be set without storing in files
   - Recommended for CI/CD environments

3. **Configuration Files Ignored**
   - `.gitignore` excludes all sensitive files
   - `config.json` never uploaded
   - Personal configurations stay local

### 🔐 How Users Should Protect Their Keys

1. **Get Your Own API Key**
   ```bash
   # Visit https://openrouter.ai/keys
   # Sign up and create a new API key
   ```

2. **Configure Safely**
   ```bash
   # Option 1: Interactive configuration
   openrouter configure

   # Option 2: Environment variable (recommended)
   export OPENROUTER_API_KEY="your-key-here"

   # Option 3: Add to ~/.bashrc or ~/.zshrc
   echo 'export OPENROUTER_API_KEY="your-key-here"' >> ~/.bashrc
   ```

3. **Never Share**
   - Don't commit your config.json
   - Don't share your API key in issues or PRs
   - Don't include it in screenshots
   - Don't paste it in chat or forums

## What's Protected

### Files That Are Ignored (Never Uploaded)

```
.env                    # Environment variables
.env.local             # Local environment config
.env.*.local           # Environment-specific configs
config.json            # Configuration with API key
*.log                  # Log files
node_modules/          # Dependencies
.openrouter/           # OpenRouter config directory
~/.openrouter/         # User's OpenRouter config
```

### Files That Are Safe (Uploaded)

```
.env.example           # Template only (no real keys)
.gitignore             # Ignore rules
*.md                   # Documentation
bin/openrouter.js      # CLI tool (no keys)
src/*.js               # Source code (no keys)
package.json           # Dependencies (no keys)
```

## Security Best Practices

### For Contributors

1. **Never commit**:
   - API keys
   - Personal configuration files
   - Log files with sensitive data
   - Environment variables with secrets

2. **Always check** before committing:
   ```bash
   git status
   git diff --staged
   grep -r "sk-or-v1" .  # Check for OpenRouter keys
   ```

3. **Use .env.example** as template:
   ```bash
   cp .env.example .env
   # Edit .env with your keys
   # .env is automatically ignored
   ```

### For Users

1. **Protect your API key**:
   - Store in environment variable
   - Use `openrouter configure` command
   - Never share or commit

2. **Monitor usage**:
   - Check OpenRouter dashboard regularly
   - Set spending limits
   - Review API call logs

3. **Rotate keys** if compromised:
   - Immediately delete old key from OpenRouter
   - Generate new key
   - Update your configuration

## API Key Safety Checklist

Before committing code, verify:

- [ ] No API keys in source files
- [ ] `.gitignore` includes all sensitive patterns
- [ ] Config files are ignored
- [ ] `.env` files are ignored
- [ ] Only `.env.example` committed (no real values)
- [ ] Run: `git status --ignored` to verify
- [ ] Run: `grep -r "sk-or-v1" .` returns nothing

## What to Do If You Accidentally Commit an API Key

1. **Immediately**:
   ```bash
   # Delete the key from OpenRouter dashboard
   # Visit: https://openrouter.ai/keys
   ```

2. **Generate new key**:
   ```bash
   # Create a new API key
   # Update your local configuration
   openrouter configure
   ```

3. **Remove from Git history**:
   ```bash
   # Option 1: If just committed
   git reset HEAD~1
   git add .gitignore  # Make sure .gitignore is updated
   git commit -m "Add proper .gitignore"

   # Option 2: If already pushed (dangerous - rewrites history)
   # Contact GitHub support to purge the commit
   # Or use git-filter-repo tool
   ```

4. **Never** force push to main/master after others have cloned

## Environment Variable Security

### Recommended Setup

```bash
# Add to ~/.bashrc or ~/.zshrc
export OPENROUTER_API_KEY="your-key-here"

# Or use a secrets management tool
# - 1Password CLI
# - AWS Secrets Manager
# - HashiCorp Vault
```

### For CI/CD

```bash
# Use GitHub Secrets (for GitHub Actions)
# Use GitLab CI/CD Variables
# Use environment variables in deployment platform
# Never hardcode in workflow files
```

## Data Privacy

### What We Send to OpenRouter API

1. **Your queries**: The questions you ask
2. **API key**: For authentication
3. **Model selections**: Which models you use
4. **Parameters**: Temperature, tokens, etc.

### What We Don't Send

- Personal configuration files
- Local file contents (unless you include them in queries)
- System information
- Usage statistics

### What OpenRouter Stores

- See OpenRouter's privacy policy
- API call logs
- Usage statistics
- Billing information

## Reporting Security Issues

If you find a security vulnerability:

1. **DO NOT** open a public issue
2. **Email** the maintainer directly
3. **Include**:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

## Security Audit

Last security audit: December 5, 2025

### Audit Results

✅ No hardcoded API keys
✅ Sensitive files properly ignored
✅ Configuration stored securely
✅ No secrets in repository history
✅ Safe file permissions
✅ Environment variable support
✅ User warnings in documentation

## Compliance

This tool:
- Does not store user data
- Does not share API keys
- Does not log sensitive information
- Relies on OpenRouter's compliance measures
- Users responsible for their own API key security

## Additional Security Resources

- [OpenRouter Security](https://openrouter.ai/docs/security)
- [GitHub Security Best Practices](https://docs.github.com/en/code-security)
- [OWASP API Security](https://owasp.org/www-project-api-security/)
- [How to Remove Secrets from Git](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)

## Contact

For security concerns:
- Review the code on GitHub
- Open an issue (for non-sensitive matters)
- Email maintainer (for sensitive issues)

---

**Last Updated**: December 5, 2025
**Status**: Active
**Security Level**: Standard Open Source Project
