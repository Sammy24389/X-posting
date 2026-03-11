# 📋 Deployment Checklist

Use this checklist to deploy your X Posting Bot

---

## ✅ Pre-Deployment

### 1. Get API Credentials

- [ ] **X API Credentials** from [Twitter Developer Portal](https://developer.twitter.com/en/portal/dashboard)
  - [ ] X_API_KEY
  - [ ] X_API_SECRET
  - [ ] X_ACCESS_TOKEN
  - [ ] X_ACCESS_SECRET

- [ ] **AI API Key** (Choose one):
  - [ ] **OpenRouter** (Recommended): https://openrouter.ai/keys
    - [ ] API Key copied
  - [ ] **OR Together AI**: https://together.ai
    - [ ] API Key copied

- [ ] **Telegram** (Optional):
  - [ ] Bot token from @BotFather
  - [ ] Chat ID from @userinfobot

### 2. Configure Environment

- [ ] Copy `.env.example` to `.env`
- [ ] Fill in all required credentials
- [ ] Verify no typos in API keys
- [ ] Set desired posting intervals
- [ ] Save file

### 3. Install Dependencies

```bash
npm install
```

- [ ] Dependencies installed successfully
- [ ] No error messages

---

## ✅ Testing

### Test AI Generation

```bash
node test-ai.js
```

- [ ] Test runs without errors
- [ ] Content generated successfully
- [ ] Content length < 280 chars
- [ ] Content looks good

### Test X API Connection

```bash
node test-x.js
```

- [ ] Connection successful
- [ ] Shows correct username
- [ ] Shows follower count

### Test Full Flow (Optional)

```bash
npm start
```

Let it run for 5 minutes:

- [ ] Bot starts without errors
- [ ] Content generated
- [ ] Post successful (check X profile)
- [ ] Logs written to `data/logs/`

---

## ✅ GitHub Setup

### Initialize Repository

```bash
cd /storage/emulated/0/Projects/x-posting-bot

git init
git add .
git commit -m "Initial commit: AI-powered X posting bot"
git branch -M main
git remote add origin https://github.com/Sammy24389/X-posting.git
git push -u origin main
```

- [ ] Repository initialized
- [ ] Files committed
- [ ] Pushed to GitHub
- [ ] Verify on GitHub: https://github.com/Sammy24389/X-posting

### ⚠️ Security Check

- [ ] `.env` file is NOT in repository (check `.gitignore`)
- [ ] No API keys committed
- [ ] `.env` is listed in `.gitignore`

### Configure GitHub Secrets

Go to: `https://github.com/Sammy24389/X-posting/settings/secrets/actions`

Add these secrets:

- [ ] `X_API_KEY` - Your X API key
- [ ] `X_API_SECRET` - Your X API secret
- [ ] `X_ACCESS_TOKEN` - Your X access token
- [ ] `X_ACCESS_SECRET` - Your X access secret
- [ ] `OPENROUTER_API_KEY` - Your OpenRouter API key

Optional variables:

- [ ] `AI_PROVIDER` - Default: `openrouter`
- [ ] `QWEN_MODEL` - Default: `qwen/qwen-2.5-72b-instruct`
- [ ] `MAX_POSTS_PER_DAY` - Default: `5`

---

## ✅ GitHub Actions Setup

### Verify Workflow

- [ ] Workflow file exists: `.github/workflows/post.yml`
- [ ] Go to Actions tab on GitHub
- [ ] Workflow is visible
- [ ] No errors in workflow file

### Test Manual Trigger

1. Go to Actions tab
2. Click "X Post Bot" workflow
3. Click "Run workflow"
4. Wait for completion

- [ ] Workflow runs successfully
- [ ] Post published to X
- [ ] Check post on your X profile

### Adjust Schedule (Optional)

Edit `.github/workflows/post.yml`:

```yaml
on:
  schedule:
    # Current: Every 2 hours
    - cron: '0 */2 * * *'
    
    # Change to:
    # Every 1 hour: - cron: '0 * * * *'
    # Every 3 hours: - cron: '0 */3 * * *'
    # 3 times/day: - cron: '0 8,14,20 * * *'
```

- [ ] Schedule adjusted to preference
- [ ] Changes committed and pushed

---

## ✅ Deployment Options

### Option 1: GitHub Actions (Recommended)

- [ ] Secrets configured
- [ ] Workflow verified
- [ ] Manual test successful
- [ ] Schedule set

**Done!** Bot will post automatically on schedule.

### Option 2: Run on Termux

```bash
# Start bot
npm start

# Or in background
npm start &

# Or with screen
screen -S x-bot
npm start
# Detach: Ctrl+A, D
```

- [ ] Bot running
- [ ] Terminal stays open
- [ ] Posts appearing on X

### Option 3: Deploy to Server

#### Oracle Cloud Free Tier

- [ ] Server created
- [ ] Node.js installed
- [ ] Code cloned
- [ ] `.env` configured
- [ ] PM2 installed: `npm install -g pm2`
- [ ] Bot started: `pm2 start src/index.js --name x-bot`
- [ ] PM2 saved: `pm2 save`
- [ ] PM2 startup configured: `pm2 startup`

---

## ✅ Monitoring

### Daily Checks

- [ ] Check GitHub Actions: `github.com/.../actions`
- [ ] Verify posts on X profile
- [ ] Check for failed runs
- [ ] Review error logs if any

### Weekly Checks

- [ ] Review engagement metrics
- [ ] Check AI usage limits
- [ ] Adjust content style if needed
- [ ] Review trending topics performance

### Monthly Checks

- [ ] Rotate API keys (security)
- [ ] Review posting frequency
- [ ] Analyze best performing content
- [ ] Update bot if needed

---

## ✅ Troubleshooting

### Common Issues

**AI Not Working:**
- [ ] Check `OPENROUTER_API_KEY` is correct
- [ ] Verify free tier limits not exceeded
- [ ] Test with `node test-ai.js`

**X API Errors:**
- [ ] All 4 credentials in `.env`
- [ ] App permissions correct
- [ ] Test with `node test-x.js`

**GitHub Actions Fails:**
- [ ] Secrets are set correctly (no spaces)
- [ ] Branch name is `main`
- [ ] Workflow file has no syntax errors

**Bot Not Posting:**
- [ ] Check logs: `data/logs/combined.log`
- [ ] Verify interval settings
- [ ] Check daily limit not reached

---

## ✅ Optimization

### Content Quality

- [ ] Review generated posts
- [ ] Adjust `CONTENT_STYLE` in `.env`
- [ ] Add custom topics to `content-agent.js`
- [ ] Enable viral scoring (min score: 7)

### Posting Schedule

- [ ] Analyze best engagement times
- [ ] Adjust `POST_INTERVAL_MIN/MAX`
- [ ] Set appropriate `MAX_POSTS_PER_DAY`
- [ ] Consider timezone settings

### Cost Management

- [ ] Monitor AI usage
- [ ] Stay within free tier limits
- [ ] Adjust posting frequency if needed
- [ ] Consider Together AI for more free requests

---

## 🎉 Post-Deployment

### Celebrate!

- [ ] First post published ✅
- [ ] Bot running smoothly ✅
- [ ] GitHub Actions working ✅

### Share Your Success

- [ ] Star the repository ⭐
- [ ] Share on X/Twitter
- [ ] Report issues or suggestions
- [ ] Contribute improvements

---

## 📞 Need Help?

- **Documentation:** See `/docs` folder
- **Setup Guide:** [SETUP_GUIDE.md](SETUP_GUIDE.md)
- **AI Guide:** [docs/AI_GUIDE.md](docs/AI_GUIDE.md)
- **GitHub Issues:** Create an issue

---

**Last Updated:** 2024
**Version:** 1.0.0
