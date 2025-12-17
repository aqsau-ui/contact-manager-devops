# 🔑 GitHub Authentication Guide

## You need to authenticate before pushing to GitHub

### Option 1: Using Personal Access Token (Recommended)

#### Step 1: Create Personal Access Token
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: "DevOps Assignment"
4. Select scopes:
   - ✅ **repo** (all repo permissions)
5. Click "Generate token"
6. **COPY THE TOKEN** - you won't see it again!

#### Step 2: Push with Token
```bash
cd "C:\Users\hp Probook\Desktop\DEVOPS ASSIGNMENTS"

# Push using token as password
git push -u origin main
# Username: aqsau-ui
# Password: paste-your-token-here
```

---

### Option 2: Using GitHub CLI (Easiest)

#### Install GitHub CLI:
1. Download from: https://cli.github.com/
2. Install it
3. Run these commands:

```bash
# Login to GitHub
gh auth login

# Follow prompts:
# - Choose: GitHub.com
# - Choose: HTTPS
# - Authenticate: Yes
# - How: Login with a web browser

# Then push
cd "C:\Users\hp Probook\Desktop\DEVOPS ASSIGNMENTS"
git push -u origin main
```

---

### Option 3: Using SSH (Most Secure)

#### Generate SSH Key:
```bash
ssh-keygen -t ed25519 -C "your-email@example.com"
# Press Enter for all prompts

# Copy the public key
cat ~/.ssh/id_ed25519.pub
```

#### Add SSH Key to GitHub:
1. Go to: https://github.com/settings/keys
2. Click "New SSH key"
3. Paste your public key
4. Click "Add SSH key"

#### Change remote to SSH and push:
```bash
cd "C:\Users\hp Probook\Desktop\DEVOPS ASSIGNMENTS"
git remote set-url origin git@github.com:aqsau-ui/contact-manager-devops.git
git push -u origin main
```

---

## ⚡ Quick Solution (Use Option 1 - Personal Access Token)

1. **Create token**: https://github.com/settings/tokens
2. **Run in PowerShell**:
   ```powershell
   cd "C:\Users\hp Probook\Desktop\DEVOPS ASSIGNMENTS"
   git push -u origin main
   ```
3. **When prompted:**
   - Username: `aqsau-ui`
   - Password: `paste-your-personal-access-token`

---

## 📝 After Successful Push

You can verify at:
https://github.com/aqsau-ui/contact-manager-devops

Then add the instructor as collaborator:
1. Go to: https://github.com/aqsau-ui/contact-manager-devops/settings/access
2. Click "Invite a collaborator"
3. Enter: qasimalik@gmail.com
4. Click "Add"

---

## 💡 Save Your Token (Optional)

To avoid entering token every time:

### Windows (Credential Manager):
```bash
git config --global credential.helper wincred
```

Then push once with your token - it will be saved!

---

**Choose Option 1 (Personal Access Token) - it's the fastest! 🚀**
