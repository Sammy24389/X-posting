# 🚀 X Posting Bot - Complete Setup Guide

## Quick Setup (5 Minutes)

### Step 1: Get X (Twitter) API Credentials

1. Go to [Twitter Developer Portal](https://developer.twitter.com/en/portal/dashboard)
2. Sign in with your X account
3. Click "Get Started" or "Create Project"
4. Fill in:
   - **Project name:** X Posting Bot
   - **Use case:** Select "Automated posting" or "Bot"
5. Get your credentials:
   - API Key
   - API Secret
   - Access Token
   - Access Token Secret

> ⚠️ **Important:** Save these somewhere safe!

---

### Step 2: Get FREE AI API Key

#### Option A: OpenRouter (Recommended - Easiest)

1. Visit: https://openrouter.ai/keys
2. Sign up (Google/GitHub)
3. Click "Create Key"
4. Copy the key (starts with `sk_or_`)

**Free limits:**
- ~100 requests/day with Qwen-2.5-72B
- Enough for 50-100 posts/day

#### Option B: Together AI (More Free Requests)

1. Visit: https://together.ai
2. Sign up
3. Go to API Keys section
4. Create new key

**Free limits:**
- ~1000 requests/day
- Enough for 500+ posts/day

---

### Step 3: Configure Bot

```bash
cd /storage/emulated/0/Projects/x-posting-bot

# Copy example config
cp .env.example .env

# Edit with your credentials
nano .env
```

**Minimum required (.env):**
```env
# X API (REQUIRED)
X_API_KEY=your_x_api_key
X_API_SECRET=your_x_api_secret
X_ACCESS_TOKEN=your_x_access_token
X_ACCESS_SECRET=your_x_access_secret

# AI (REQUIRED for AI generation)
OPENROUTER_API_KEY=sk_or_xxxxx
AI_PROVIDER=openrouter
QWEN_MODEL=qwen/qwen-2.5-72b-instruct

# Bot Settings (Optional - defaults work fine)
POST_INTERVAL_MIN=60
POST_INTERVAL_MAX=120
MAX_POSTS_PER_DAY=8
```

**Telegram (OPTIONAL - skip if you don't want Telegram control):**
```env
# Leave these empty or comment out
# TELEGRAM_BOT_TOKEN=
# TELEGRAM_CHAT_ID=
```

---

### Step 4: Install & Test

```bash
# Install dependencies (if not done)
npm install

# Test configuration
node -e "require('dotenv').config(); console.log('X API:', !!process.env.X_API_KEY); console.log('AI:', !!process.env.OPENROUTER_API_KEY)"

# Should output:
# X API: true
# AI: true
```

---

### Step 5: Run the Bot

```bash
# Start auto-posting
npm start
```

**What happens:**
1. Bot authenticates with X
2. Generates AI content
3. Posts at configured intervals
4. Logs to `data/logs/combined.log`

---

## Hosting Options

### Option 1: Run on Termux (Your Phone) ⭐ Recommended for Testing

**Pros:**
- ✅ Free
- ✅ Always on (if phone is on)
- ✅ No setup needed
- ✅ Easy to monitor

**Cons:**
- ⚠️ Uses phone battery
- ⚠️ Need to keep terminal open

**How to run:**
```bash
cd /storage/emulated/0/Projects/x-posting-bot

# Keep running in background
npm start &

# Or use screen/tmux
pkg install screen
screen -S bot
npm start
# Detach: Ctrl+A, D
# Reattach: screen -r bot
```

---

### Option 2: GitHub Actions (Scheduled Posting)

**Pros:**
- ✅ Free (2000 minutes/month)
- ✅ No server needed
- ✅ Reliable

**Cons:**
- ⚠️ Not truly 24/7 (runs on schedule)
- ⚠️ Max 6 hours runtime

**Setup:**

1. Create `.github/workflows/post.yml`:

```yaml
name: X Post Bot

on:
  schedule:
    # Run every 2 hours
    - cron: '0 */2 * * *'
  workflow_dispatch: # Allow manual trigger

jobs:
  post:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Post to X
        env:
          X_API_KEY: ${{ secrets.X_API_KEY }}
          X_API_SECRET: ${{ secrets.X_API_SECRET }}
          X_ACCESS_TOKEN: ${{ secrets.X_ACCESS_TOKEN }}
          X_ACCESS_SECRET: ${{ secrets.X_ACCESS_SECRET }}
          OPENROUTER_API_KEY: ${{ secrets.OPENROUTER_API_KEY }}
          AI_PROVIDER: openrouter
          QWEN_MODEL: qwen/qwen-2.5-72b-instruct
          MAX_POSTS_PER_DAY: 5
        run: node src/scripts/single-post.js
```

2. Create `src/scripts/single-post.js`:

```javascript
import { ContentAgent } from '../agents/content-agent.js';
import { XPosterAgent } from '../agents/x-poster-agent.js';

async function post() {
  const contentAgent = new ContentAgent();
  const xPoster = new XPosterAgent();
  
  try {
    await xPoster.initialize();
    const content = await contentAgent.generate({ useAI: true });
    const result = await xPoster.post(content.content);
    
    if (result.success) {
      console.log('✅ Posted:', result.url);
    } else {
      console.error('❌ Failed:', result.error);
      process.exit(1);
    }
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

post();
```

3. Add secrets to GitHub repo:
   - Settings → Secrets and variables → Actions
   - Add: `X_API_KEY`, `X_API_SECRET`, `OPENROUTER_API_KEY`, etc.

---

### Option 3: Oracle Cloud Free Tier (Best 24/7)

**Pros:**
- ✅ Always free
- ✅ 24/7 uptime
- ✅ Full VPS (ARM or x86)
- ✅ 4 OCPU + 24GB RAM (ARM)

**Cons:**
- ⚠️ Requires credit card for verification
- ⚠️ More setup needed

**Setup:**

1. Sign up: https://www.oracle.com/cloud/free/
2. Create VM instance (Ubuntu 22.04)
3. SSH into server:
   ```bash
   ssh ubuntu@your-server-ip
   ```
4. Install Node.js:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   ```
5. Clone and setup:
   ```bash
   git clone https://github.com/Sammy24389/X-posting.git
   cd X-posting
   npm install
   cp .env.example .env
   nano .env  # Add credentials
   ```
6. Run with PM2 (process manager):
   ```bash
   sudo npm install -g pm2
   pm2 start src/index.js --name x-bot
   pm2 save
   pm2 startup
   ```

---

### Option 4: Render.com (Easy but Sleeps)

**Pros:**
- ✅ Free tier
- ✅ Easy deployment
- ✅ Git integration

**Cons:**
- ⚠️ Sleeps after 15 min inactivity
- ⚠️ Wakes on HTTP request

**Setup:**

1. Create `render.yaml`:
```yaml
services:
  - type: web
    name: x-posting-bot
    env: node
    buildCommand: npm install
    startCommand: node src/index.js
    envVars:
      - key: X_API_KEY
        sync: false
      - key: X_API_SECRET
        sync: false
      - key: OPENROUTER_API_KEY
        sync: false
```

2. Push to GitHub
3. Connect Render to your repo
4. Add environment variables

**Note:** Bot will sleep. Use UptimeRobot to ping it every 10 min.

---

## My Recommendation

### For Testing (Now):
**Run on Termux** - Your phone
```bash
cd /storage/emulated/0/Projects/x-posting-bot
npm start
```

### For Production (Later):
**GitHub Actions** - Free, reliable, scheduled
- Good for 3-5 posts/day
- No server maintenance

**OR**

**Oracle Cloud** - True 24/7
- Best for serious automation
- More setup but worth it

---

## Push to GitHub

```bash
cd /storage/emulated/0/Projects/x-posting-bot

# Initialize git
git init

# Add remote
git remote add origin https://github.com/Sammy24389/X-posting.git

# Create .gitignore (already exists)
# Make sure .env is NOT committed!

# Add and commit
git add .
git commit -m "Initial commit: AI-powered X posting bot"

# Push
git push -u origin main

# If main doesn't exist:
git branch -M main
git push -u origin main
```

---

## Verify Setup

### Test AI Generation (Without Posting)

```bash
# Create test script
cat > test-ai.js << 'EOF'
import { ContentAgent } from './src/agents/content-agent.js';

const agent = new ContentAgent();

console.log('Testing AI generation...\n');

const content = await agent.generate({
  topic: 'AI and automation',
  useAI: true
});

console.log('Generated content:');
console.log('─────────────────');
console.log(content.content);
console.log('─────────────────');
console.log('Length:', content.content.length, 'chars');
console.log('AI Enabled:', agent.aiEnabled);
EOF

# Run test
node test-ai.js
```

### Test X API Connection

```bash
cat > test-x.js << 'EOF'
import { XPosterAgent } from './src/agents/x-poster-agent.js';

const agent = new XPosterAgent();

try {
  await agent.initialize();
  const stats = await agent.getStats();
  console.log('✅ X API Connected!');
  console.log('Username:', stats.username);
  console.log('Followers:', stats.followers);
} catch (error) {
  console.error('❌ X API Error:', error.message);
}
EOF

# Run test
node test-x.js
```

---

## Troubleshooting

### "Missing credentials" error
- Check `.env` file exists
- Verify all X API fields filled
- Restart bot after editing `.env`

### "AI generation failed"
- Verify `OPENROUTER_API_KEY` is correct
- Check free tier limits not exceeded
- Try Together AI instead

### Bot won't start
```bash
# Check logs
tail -f data/logs/combined.log

# Check Node version
node --version  # Should be 16+

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## Next Steps

1. ✅ Get X API credentials
2. ✅ Get OpenRouter API key (free)
3. ✅ Configure `.env`
4. ✅ Test AI generation
5. ✅ Run on Termux
6. ✅ Push to GitHub
7. ⭐ Set up GitHub Actions or Oracle Cloud

---

**Questions?** Just ask! 🚀
