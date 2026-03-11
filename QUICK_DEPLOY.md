# 🚀 Quick Deployment Guide

**3 Steps to get your AI-powered X posting bot running!**

---

## Step 1: Get Credentials (5 minutes)

### X API Credentials
1. Go to https://developer.twitter.com/en/portal/dashboard
2. Create a project (select "Automated posting")
3. Copy these 4 values:
   - API Key
   - API Secret  
   - Access Token
   - Access Token Secret

### FREE AI API Key
**Option A: OpenRouter** (Easiest - Recommended)
1. Go to https://openrouter.ai/keys
2. Sign up (Google/GitHub)
3. Create key → Copy it (starts with `sk_or_`)

**Free tier:** ~100 posts/day ✅

---

## Step 2: Configure (2 minutes)

```bash
cd /storage/emulated/0/Projects/x-posting-bot

# Copy config template
cp .env.example .env

# Edit with your credentials
nano .env
```

**Minimum required in .env:**
```env
# X API
X_API_KEY=your_key_here
X_API_SECRET=your_secret_here
X_ACCESS_TOKEN=your_token_here
X_ACCESS_SECRET=your_secret_here

# AI (OpenRouter)
OPENROUTER_API_KEY=sk_or_xxxxx
AI_PROVIDER=openrouter
```

**Save:** Ctrl+O, Enter, Ctrl+X

---

## Step 3: Test & Deploy (3 minutes)

### Test Locally
```bash
# Test AI
node test-ai.js

# Test X API
node test-x.js

# If both pass, you're ready!
```

### Deploy to GitHub

```bash
# Initialize git
git init
git add .
git commit -m "AI-powered X posting bot"
git branch -M main
git remote add origin https://github.com/Sammy24389/X-posting.git
git push -u origin main
```

### Configure GitHub Secrets

1. Go to: https://github.com/Sammy24389/X-posting/settings/secrets/actions
2. Add these secrets:
   - `X_API_KEY`
   - `X_API_SECRET`
   - `X_ACCESS_TOKEN`
   - `X_ACCESS_SECRET`
   - `OPENROUTER_API_KEY`

### Test GitHub Actions

1. Go to: https://github.com/Sammy24389/X-posting/actions
2. Click "X Post Bot" workflow
3. Click "Run workflow"
4. Watch it post to X! 🎉

---

## That's It! 🎉

Your bot will now:
- ✅ Post automatically every 2 hours
- ✅ Use AI to generate intelligent content
- ✅ Research trending topics
- ✅ Stay within free tier limits

---

## Optional: Run on Termux

Instead of GitHub Actions, run from your phone:

```bash
# Start bot
npm start

# Or in background
npm start &
```

---

## Monitor Your Bot

### GitHub Actions
- View runs: https://github.com/Sammy24389/X-posting/actions
- Check logs for each post

### X Profile
- Check your X profile for posts
- Monitor engagement

### Logs (Termux)
```bash
tail -f data/logs/combined.log
```

---

## Adjust Posting Schedule

Edit `.github/workflows/post.yml`:

```yaml
# Every 1 hour
- cron: '0 * * * *'

# Every 2 hours (default)
- cron: '0 */2 * * *'

# Every 3 hours
- cron: '0 */3 * * *'

# 3 times/day at specific times
- cron: '0 8,14,20 * * *'
```

---

## Need More Free AI Requests?

Switch to **Together AI** (1000 free requests/day):

1. Get key: https://together.ai
2. Update `.env`:
   ```env
   TOGETHER_API_KEY=your_key
   AI_PROVIDER=together
   ```
3. Update GitHub secret: `TOGETHER_API_KEY`

---

## Common Issues

**"AI generation failed"**
- Check API key is correct
- Verify free tier limits

**"X API authentication failed"**
- Check all 4 credentials
- Verify app permissions

**GitHub Actions fails**
- Check secrets are set (no typos)
- Check workflow logs

---

## Next Steps

1. ✅ Monitor first few automated posts
2. ✅ Adjust content style if needed
3. ✅ Tweak posting schedule
4. ✅ Share your success! 🎉

---

**Full Documentation:** See [SETUP_GUIDE.md](SETUP_GUIDE.md)

**Questions?** Check [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)
