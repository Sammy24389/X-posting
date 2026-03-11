# 🔑 How to Get All Required API Keys

Complete guide to getting your API credentials

---

## 📋 Required Keys (Must Have)

### 1. X (Twitter) API Credentials
**Status:** REQUIRED  
**Cost:** FREE  
**Time:** 5-10 minutes

#### Step-by-Step:

1. **Go to Twitter Developer Portal**
   - URL: https://developer.twitter.com/en/portal/dashboard
   - Sign in with your X/Twitter account

2. **Apply for Developer Access**
   - Click "Get Started" or "Apply"
   - Fill in the form:
     ```
     Account type: Individual
     Use case: Hobbyist / Personal
     Country: Your country
     ```

3. **Describe Your Use Case**
   - Question: "In 400 characters or less, describe how you plan to use Twitter data"
   - **Copy this answer:**
   ```
   I'm building a personal bot to automate posting educational content 
   about technology and programming. The bot will generate helpful tips 
   and insights using AI, and post them at regular intervals to share 
   knowledge with my followers. This is for personal/educational use only.
   ```

4. **Agree to Terms**
   - Check the agreement box
   - Click "Submit"

5. **Wait for Approval**
   - Usually instant for Individual accounts
   - May take up to 24 hours
   - You'll get an email when approved

6. **Create a Project**
   - Click "Create Project"
   - Project name: `X Posting Bot`
   - Description: `Automated AI-powered posting bot`
   - Click "Next"

7. **Create an App**
   - App name: `x-posting-bot`
   - Click "Next"

8. **Get Your Credentials**
   - You'll see:
     - API Key
     - API Secret Key
     - Access Token
     - Access Token Secret
   - **Copy all 4 values** and save them somewhere safe!

9. **Upgrade to Elevated Access** (if needed)
   - Go to your project settings
   - Request "Elevated" access
   - This allows posting (write permissions)

---

### 2. OpenRouter API Key (FREE AI)
**Status:** REQUIRED (for AI content)  
**Cost:** FREE (~100 posts/day)  
**Time:** 2 minutes

#### Step-by-Step:

1. **Go to OpenRouter**
   - URL: https://openrouter.ai/keys

2. **Sign Up**
   - Click "Sign In"
   - Use Google or GitHub (easiest)
   - Or create account with email

3. **Create API Key**
   - Click "Create Key"
   - Name it: `X Posting Bot`
   - Click "Create"
   - **Copy the key** (starts with `sk_or_`)
   - ⚠️ **Save it!** You can't see it again

4. **Free Tier Limits**
   - ~100 requests/day with Qwen-2.5-72B
   - Enough for 50-100 posts/day
   - Completely free!

5. **Alternative: Together AI** (More free requests)
   - URL: https://together.ai
   - Sign up
   - Get API key from dashboard
   - Free tier: ~1000 requests/day

---

## 📱 Optional Keys

### 3. Telegram Bot Token
**Status:** OPTIONAL (for remote control)  
**Cost:** FREE  
**Time:** 3 minutes

#### Step-by-Step:

1. **Open Telegram**
   - Search for `@BotFather`
   - Start a chat

2. **Create New Bot**
   - Send: `/newbot`
   - BotFather will ask for:
     - **Bot name:** `X Posting Bot`
     - **Bot username:** `MyXPostingBot` (must end with 'bot')

3. **Get Token**
   - BotFather gives you a token
   - Looks like: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`
   - **Copy this token**

4. **Get Your Chat ID**
   - Search for `@userinfobot` on Telegram
   - Start the bot
   - It shows your Chat ID
   - **Copy this number**

5. **Add to .env**
   ```env
   TELEGRAM_BOT_TOKEN=123456789:ABCdef...
   TELEGRAM_CHAT_ID=123456789
   ```

---

## ✅ Verification Checklist

After getting your keys, verify them:

### X API Keys
- [ ] API Key (20-30 characters)
- [ ] API Secret (40-50 characters)
- [ ] Access Token (20-30 characters)
- [ ] Access Token Secret (40-50 characters)
- [ ] All saved securely

### OpenRouter API Key
- [ ] Key starts with `sk_or_`
- [ ] Saved securely
- [ ] Free tier activated

### Telegram (Optional)
- [ ] Bot token copied
- [ ] Chat ID noted
- [ ] Bot added to contacts

---

## 🔒 Security Tips

### DO:
✅ Store keys in `.env` file (not committed to git)  
✅ Use GitHub Secrets for CI/CD  
✅ Rotate keys every 3-6 months  
✅ Monitor usage regularly  

### DON'T:
❌ Commit `.env` to GitHub  
❌ Share keys publicly  
❌ Hardcode keys in source code  
❌ Use same key across multiple projects  

---

## 🧪 Test Your Keys

### Test X API

```bash
cd /storage/emulated/0/Projects/x-posting-bot

# Create test file
cat > test-keys.js << 'EOF'
import dotenv from 'dotenv';
dotenv.config();

console.log('Testing X API Credentials...\n');

const required = [
  'X_API_KEY',
  'X_API_SECRET', 
  'X_ACCESS_TOKEN',
  'X_ACCESS_SECRET'
];

let allGood = true;

required.forEach(key => {
  const value = process.env[key];
  const masked = value ? `${value.substring(0, 4)}...${value.substring(value.length - 4)}` : 'MISSING';
  const status = value ? '✅' : '❌';
  console.log(`${status} ${key}: ${masked}`);
  if (!value) allGood = false;
});

console.log(allGood ? '\n✅ All X API keys present!' : '\n❌ Missing keys!');
EOF

node test-keys.js
```

### Test OpenRouter Key

```bash
cat > test-openrouter.js << 'EOF'
import dotenv from 'dotenv';
import axios from 'axios';
dotenv.config();

const apiKey = process.env.OPENROUTER_API_KEY;

if (!apiKey) {
  console.log('❌ OPENROUTER_API_KEY not set');
  process.exit(1);
}

console.log('Testing OpenRouter API...\n');

try {
  const response = await axios.get(
    'https://openrouter.ai/api/v1/models',
    {
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    }
  );
  
  console.log('✅ OpenRouter API connected!');
  console.log(`Available models: ${response.data.data.length}`);
} catch (error) {
  console.error('❌ OpenRouter API failed:', error.response?.status || error.message);
}
EOF

node test-openrouter.js
```

---

## 📝 Quick Reference

### Where to Get Keys

| Service | URL | Time | Cost |
|---------|-----|------|------|
| **X API** | https://developer.twitter.com | 10 min | Free |
| **OpenRouter** | https://openrouter.ai/keys | 2 min | Free |
| **Together AI** | https://together.ai | 3 min | Free |
| **Telegram** | @BotFather (in Telegram) | 3 min | Free |

### Required vs Optional

| Key | Required? | Purpose |
|-----|-----------|---------|
| X_API_KEY | ✅ YES | Post to X |
| X_API_SECRET | ✅ YES | Authenticate |
| X_ACCESS_TOKEN | ✅ YES | User access |
| X_ACCESS_SECRET | ✅ YES | Token security |
| OPENROUTER_API_KEY | ✅ YES | AI generation |
| TELEGRAM_BOT_TOKEN | ❌ NO | Remote control |
| TELEGRAM_CHAT_ID | ❌ NO | Telegram notifications |

---

## 🆘 Troubleshooting

### X API Application Rejected

**Problem:** Application denied

**Solution:**
- Be specific about use case
- Mention it's for personal/educational use
- Emphasize you'll follow Twitter rules
- Reapply with more details

### OpenRouter Key Not Working

**Problem:** API returns 401 error

**Solution:**
- Check key starts with `sk_or_`
- Ensure no spaces in key
- Verify account is active
- Try creating new key

### Can't Find Credentials

**Problem:** Lost your API keys

**Solution:**
- X API: Go to developer portal → Your apps → Keys
- OpenRouter: Create new key (old ones still work)
- Telegram: Ask @BotFather for token again

---

## 💡 Pro Tips

1. **Save Keys Immediately**
   - Use a password manager (Bitwarden, 1Password)
   - Or save in secure notes
   - Don't just leave in browser

2. **Use Environment Variables**
   - Never hardcode in source
   - Use `.env` for local dev
   - Use GitHub Secrets for CI/CD

3. **Monitor Usage**
   - Check OpenRouter dashboard weekly
   - Stay within free tier limits
   - Set up usage alerts

4. **Backup Your Keys**
   - Export GitHub Secrets
   - Keep offline backup
   - Document recovery process

---

## 🎯 Next Steps

1. ✅ Get X API credentials (10 min)
2. ✅ Get OpenRouter API key (2 min)
3. ✅ Add to `.env` file
4. ✅ Test with `node test-ai.js`
5. ✅ Add to GitHub Secrets
6. ✅ Run GitHub Actions workflow

---

**Need help?** Just ask! 🚀
