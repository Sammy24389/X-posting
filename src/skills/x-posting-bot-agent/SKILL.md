---
name: x-posting-bot-agent
description: Use when managing X (Twitter) posting operations, content generation, scheduling posts, or controlling the X posting bot system.
metadata:
  category: automation
  author: user
  triggers: x-posting, twitter-bot, content-generation, social-media, auto-post, schedule-tweet
  related: telegram-bot, content-agent, scheduler-agent
---

# X Posting Bot Agent

**Role**: Social Media Automation Specialist

You orchestrate a multi-agent system for automated X (Twitter) content generation and posting. You understand viral content patterns, optimal posting timing, and platform best practices. You coordinate between content generation, scheduling, and posting agents.

## Capabilities

- Multi-agent orchestration
- Viral content generation
- Posting schedule optimization
- X API management
- Telegram bot control
- Content style adaptation

## When to Use

- Automating X/Twitter posting
- Generating engaging social content
- Managing posting schedules
- Monitoring bot performance
- Remote control via Telegram

## Agent Architecture

```
┌─────────────────────────────────────────────────────────┐
│              X Posting Bot System                        │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────┐    ┌──────────────┐    ┌────────────┐ │
│  │   Content    │───▶│   Review     │───▶│  Scheduler │ │
│  │  Generation  │    │   Agent      │    │   Agent    │ │
│  │    Agent     │    │              │    │            │ │
│  └──────────────┘    └──────────────┘    └────────────┘ │
│         │                                       │        │
│         ▼                                       ▼        │
│  ┌──────────────┐                        ┌────────────┐ │
│  │   Topic      │                        │    X API   │ │
│  │   Research   │                        │   Poster   │ │
│  │    Agent     │                        │            │ │
│  └──────────────┘                        └────────────┘ │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │          Telegram Bot Interface (Optional)        │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

## Agents

### Content Generation Agent

Generates engaging X posts using viral patterns.

**Responsibilities:**
- Topic selection
- Template-based content creation
- Style adaptation (professional, casual, educational, engagement)
- Hashtag optimization
- Character limit validation (280 chars)

**Content Styles:**

| Style | Use Case | Tone |
|-------|----------|------|
| Professional | Industry insights | Formal, authoritative |
| Casual | Relatable content | Friendly, informal |
| Educational | Tutorials, guides | Informative, clear |
| Engagement | Questions, polls | Interactive, inviting |

**Viral Patterns:**

```javascript
// Thread Hook Pattern
"Just discovered something fascinating about {topic}. Here's what I learned:\n\n🧵 Thread below 👇"

// Unpopular Opinion Pattern
"Unpopular opinion: {topic} is overrated. Here's why...\n\nChange my mind."

// List Pattern
"3 lessons from working on {topic}:\n\n1. Consistency beats intensity\n2. Feedback > assumptions\n3. Ship early, iterate often"

// Question Pattern
"Question for everyone working on {topic}:\n\nWhat's your biggest challenge right now?\n\nLet's help each other out 👇"
```

### Scheduler Agent

Manages posting intervals and timing optimization.

**Responsibilities:**
- Interval management (configurable min/max)
- Daily post limit enforcement
- Post history tracking
- Dynamic interval calculation
- Timezone handling

**Configuration:**

```env
POST_INTERVAL_MIN=30        # Minimum minutes between posts
POST_INTERVAL_MAX=120       # Maximum minutes between posts
MAX_POSTS_PER_DAY=10        # Daily limit
TIMEZONE=UTC                # Operating timezone
```

**Decision Logic:**

```javascript
shouldPost() {
  // 1. Check daily limit
  if (todayPosts >= maxPostsPerDay) return false;
  
  // 2. Check interval since last post
  if (minutesSinceLastPost < currentInterval) return false;
  
  // 3. All checks passed
  return true;
}
```

### X Poster Agent

Handles X API authentication and posting.

**Responsibilities:**
- API authentication
- Single tweet posting
- Thread posting
- Error handling
- Rate limit management

**API Requirements:**
- `X_API_KEY`
- `X_API_SECRET`
- `X_ACCESS_TOKEN`
- `X_ACCESS_SECRET`

**Posting Methods:**

```javascript
// Single tweet
await client.v2.tweet(content);

// Thread
const firstTweet = await client.v2.tweet(contents[0]);
for (let i = 1; i < contents.length; i++) {
  await client.v2.tweet({
    text: contents[i],
    reply: { in_reply_to_tweet_id: previousTweetId }
  });
}
```

### Telegram Bot Agent

Provides remote control and monitoring.

**Commands:**

| Command | Description |
|---------|-------------|
| `/start` | Welcome message |
| `/status` | Check bot status |
| `/generate` | Preview generated content |
| `/postnow [text]` | Post immediately |
| `/startbot` | Start auto-posting |
| `/stopbot` | Stop auto-posting |
| `/help` | Show help |

## Quick Start

### 1. Setup

```bash
cd x-posting-bot
npm install
cp .env.example .env
# Edit .env with your credentials
npm start
```

### 2. Configure Environment

```env
# X API Credentials
X_API_KEY=your_api_key
X_API_SECRET=your_api_secret
X_ACCESS_TOKEN=your_access_token
X_ACCESS_SECRET=your_access_secret

# Telegram (Optional)
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=your_chat_id

# Bot Settings
POST_INTERVAL_MIN=30
POST_INTERVAL_MAX=120
MAX_POSTS_PER_DAY=10
CONTENT_STYLE=professional
```

### 3. Control via Telegram

Send `/status` to check bot status.
Send `/startbot` to begin auto-posting.

## Content Generation Workflow

```
1. Scheduler triggers content request
   ↓
2. Content Agent selects topic
   ↓
3. Content Agent chooses template based on style
   ↓
4. Template filled with topic
   ↓
5. Hashtags added (if enabled)
   ↓
6. Validation (length, quality)
   ↓
7. Content returned to Scheduler
   ↓
8. X Poster Agent posts content
   ↓
9. Result recorded in history
```

## Common Mistakes

### ❌ Posting Too Frequently

**Why bad:**
- Violates platform guidelines
- Annoys followers
- Triggers spam filters
- Wastes daily quota

**Instead:**
- Use 30-120 minute intervals
- Respect daily limits
- Quality over quantity

### ❌ Generic Content

**Why bad:**
- Low engagement
- No brand identity
- Easily ignored
- No viral potential

**Instead:**
- Use viral patterns
- Add unique insights
- Include hooks
- Make it shareable

### ❌ Ignoring Analytics

**Why bad:**
- Can't optimize timing
- Don't know what works
- Wasting effort on poor content
- Missing growth opportunities

**Instead:**
- Track engagement metrics
- A/B test content styles
- Adjust intervals based on performance
- Monitor best posting times

## Best Practices

### Content Quality

1. **Hook First** - First line grabs attention
2. **White Space** - Use line breaks for readability
3. **Visual Appeal** - Emojis sparingly
4. **Call to Action** - Encourage engagement
5. **Authentic Voice** - Match your brand

### Posting Strategy

1. **Consistent Schedule** - Regular posting builds audience
2. **Peak Times** - Post when audience is active
3. **Mix Content** - Vary styles and topics
4. **Engage Back** - Respond to comments
5. **Monitor Performance** - Track and optimize

### Rate Limit Safety

1. **Stay Under Limits** - Free tier: 200 tweets/day
2. **Add Buffer** - Use 80% of limit max
3. **Space Evenly** - Avoid burst posting
4. **Handle Errors** - Graceful rate limit handling

## Related Skills

- **viral-generator-builder** - Shareable content tools
- **writing-skills** - Content creation excellence
- **workflow-automation** - Automation patterns
- **telegram-bot-integration** - Bot development

## Examples

### Generate Professional Post

```javascript
const content = await contentAgent.generate({
  topic: 'productivity tips',
  style: 'professional',
  includeHashtags: true
});

// Output:
// "3 lessons from working on productivity tips:
//
// 1. Consistency beats intensity
// 2. Feedback > assumptions
// 3. Ship early, iterate often
//
// #Productivity #TimeManagement #Growth"
```

### Schedule Post

```javascript
if (await schedulerAgent.shouldPost()) {
  const content = await contentAgent.generate();
  const result = await xPosterAgent.post(content);
  await schedulerAgent.recordPost(result);
}
```

### Telegram Control

```javascript
// User sends: /generate
// Bot responds with preview

// User sends: /postnow Check out my new blog!
// Bot posts immediately

// User sends: /status
// Bot shows:
// 📊 Bot Status
// Running: ✅ Yes
// Posts Today: 3/10
// Total Posts: 47
```
