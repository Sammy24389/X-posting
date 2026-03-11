# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

```bash
cd /storage/emulated/0/Projects/x-posting-bot
npm install
```

### Step 2: Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

#### Get X API Credentials

1. Go to [Twitter Developer Portal](https://developer.twitter.com/en/portal/dashboard)
2. Create a new project/app
3. Get your credentials:
   - API Key
   - API Secret
   - Access Token
   - Access Token Secret

#### Get Telegram Bot Token (Optional)

1. Open Telegram and search for `@BotFather`
2. Send `/newbot` command
3. Follow instructions to create bot
4. Copy the token
5. Get your chat ID from `@userinfobot`

### Step 3: Start the Bot

```bash
npm start
```

### Step 4: Control via Telegram (Optional)

If you configured Telegram:

1. Open your bot in Telegram
2. Send `/start`
3. Send `/status` to check bot status
4. Send `/startbot` to begin auto-posting

## 📋 Common Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start the bot |
| `npm run dev` | Start with auto-reload |
| `npm test` | Run tests |
| `/status` | Check bot status |
| `/generate` | Preview content |
| `/postnow [text]` | Post immediately |

## ⚙️ Configuration Options

### Posting Frequency

```env
POST_INTERVAL_MIN=30    # Wait at least 30 min between posts
POST_INTERVAL_MAX=120   # Wait at most 120 min between posts
MAX_POSTS_PER_DAY=10    # Maximum 10 posts per day
```

### Content Style

```env
CONTENT_STYLE=professional  # Options: professional, casual, educational, engagement
INCLUDE_HASHTAGS=true       # Add hashtags to posts
MAX_HASHTAGS=3              # Maximum 3 hashtags
```

## 🎯 What's Next?

1. **Customize Content Templates** - Edit `src/agents/content-agent.js`
2. **Add Your Topics** - Modify the `defaultTopics` array
3. **Monitor Performance** - Use `/status` command
4. **Adjust Timing** - Tweak intervals based on engagement

## 🆘 Troubleshooting

### Bot won't start
- Check all credentials in `.env`
- Run `npm install` again
- Check logs in `data/logs/`

### Posts not sending
- Verify X API credentials
- Check rate limits (free tier: 200/day)
- Ensure content < 280 characters

### Telegram not responding
- Verify bot token is correct
- Make sure bot is not blocked
- Check chat ID

## 📚 Learn More

- Full documentation: `README.md`
- Agent skills: `src/skills/x-posting-bot-agent/SKILL.md`
- Antigravity skills: `/storage/emulated/0/Projects/antigravity-awesome-skills`

---

Need help? Use `/help` in Telegram or check the full README.
