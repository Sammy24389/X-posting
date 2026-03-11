# AI Content Generation Guide

## 🤖 Qwen AI Integration

The X Posting Bot now includes **AI-powered content generation** using Qwen models. This provides intelligent, context-aware content creation that goes beyond simple templates.

## Quick Setup

### Option 1: OpenRouter (Recommended - Free Tier)

1. **Get API Key**
   - Visit [openrouter.ai](https://openrouter.ai/keys)
   - Sign up for free account
   - Create a new API key

2. **Configure .env**
   ```env
   OPENROUTER_API_KEY=sk_or_xxxxx
   AI_PROVIDER=openrouter
   QWEN_MODEL=qwen/qwen-2.5-72b-instruct
   ```

3. **Test AI Generation**
   ```bash
   npm start
   # Then use /generateai in Telegram
   ```

### Option 2: Together AI (Free Tier)

1. **Get API Key**
   - Visit [together.ai](https://together.ai)
   - Sign up and create API key

2. **Configure .env**
   ```env
   TOGETHER_API_KEY=your_key_here
   AI_PROVIDER=together
   QWEN_MODEL=Qwen/Qwen2.5-72B-Instruct
   ```

### Option 3: Alibaba Cloud Direct

1. **Get API Key**
   - Visit Alibaba Cloud DashScope
   - Create account and get API key

2. **Configure .env**
   ```env
   QWEN_API_KEY=your_dashscope_key
   AI_PROVIDER=direct
   ```

## Features

### 1. AI Content Generation

Generate intelligent, context-aware posts:

```javascript
// Via Telegram
/generateai AI and automation
/generateai productivity tips

// Via code
const content = await contentAgent.generate({
  topic: 'AI and automation',
  style: 'professional',
  useAI: true,
  pattern: 'thread-hook'
});
```

### 2. Multiple Variations

Get multiple AI-generated options:

```javascript
// Via Telegram
/generateai startup lessons

// Via code
const options = await contentAgent.generateMultiple({
  topic: 'startup lessons',
  count: 5,
  style: 'educational'
});
```

### 3. Thread Generation

Create multi-tweet threads:

```javascript
const thread = await contentAgent.generateThread({
  topic: 'Machine Learning basics',
  tweetCount: 5,
  style: 'educational'
});

// Posts each tweet as a reply chain
await xPosterAgent.postThread(thread.tweets.map(t => t.content));
```

### 4. Content Enhancement

Improve existing content:

```javascript
const improved = await contentAgent.enhance(originalContent, {
  addHook: true,
  improveClarity: true,
  addCTA: true
});
```

### 5. Viral Potential Scoring

Score content before posting:

```javascript
// Via Telegram
/score Your content here

// Via code
const score = await contentAgent.score(content);
// Returns 1-10 score
```

### 6. Trending Topics

Get trending topics for content:

```javascript
// Via Telegram
/trending

// Via code
const trending = await trendingAgent.getSuggestions(5);
```

## Viral Patterns

The AI uses proven viral patterns:

| Pattern | Description | Example |
|---------|-------------|---------|
| **Thread Hook** | Starts engaging thread | "Just discovered something fascinating..." |
| **Unpopular Opinion** | Contrarian take | "Unpopular opinion: X is overrated" |
| **List Post** | Numbered insights | "3 lessons from working on X:" |
| **Question** | Drives engagement | "What's your biggest challenge with X?" |
| **Tutorial** | Step-by-step guide | "How to achieve X in 3 steps:" |
| **Lesson Learned** | Hard-won wisdom | "The biggest mistake I made with X:" |
| **Prediction** | Bold future claim | "In 2025, X will change everything" |
| **Behind Scenes** | Process reveal | "Here's what goes into X:" |

## Content Styles

Configure the AI tone:

```env
CONTENT_STYLE=professional  # Options below
```

| Style | Use Case | Tone |
|-------|----------|------|
| `professional` | Industry insights | Formal, authoritative |
| `casual` | Relatable content | Friendly, informal |
| `educational` | Tutorials, guides | Informative, clear |
| `engagement` | Questions, polls | Interactive, inviting |

## Advanced Configuration

### Model Selection

Choose different Qwen models:

```env
# Best quality
QWEN_MODEL=qwen/qwen-2.5-72b-instruct

# Faster, good quality
QWEN_MODEL=qwen/qwen-2.5-32b-instruct

# Fastest, decent quality
QWEN_MODEL=qwen/qwen-2.5-7b-instruct
```

### Temperature & Creativity

Control AI creativity:

```javascript
// In qwen-ai-agent.js, modify buildPayload:
{
  temperature: 0.7,  // 0.5 = focused, 0.9 = creative
  top_p: 0.9
}
```

### Rate Limits

OpenRouter free tier:
- ~100 requests/day with Qwen-2.5-72B
- Adjust posting intervals accordingly

```env
POST_INTERVAL_MIN=60    # Longer intervals for AI
MAX_POSTS_PER_DAY=8     # Stay under limits
```

## Usage Examples

### Example 1: Auto-Post with AI

```bash
# Start bot with AI generation
npm start

# Bot will:
# 1. Fetch trending topics
# 2. Generate AI content based on trends
# 3. Post at configured intervals
# 4. Notify via Telegram
```

### Example 2: Generate Content Manually

```bash
# Via Telegram
/generateai "lessons learned from building SaaS"

# Bot responds with 3-5 AI-generated options
# Choose best one and post:
/postnow [selected content]
```

### Example 3: Score Before Posting

```bash
# Generate content
/generateai productivity tips

# Score it
/score Your content here

# If score >= 7, post it
/postnow Your content here
```

### Example 4: Create Thread

```javascript
// In your code
const thread = await bot.contentAgent.generateThread({
  topic: '10 lessons from 10 years of coding',
  tweetCount: 10,
  style: 'educational'
});

// Review and post
console.log(thread.tweets);
await bot.xPosterAgent.postThread(thread.tweets.map(t => t.content));
```

## Fallback System

If AI fails (API down, rate limited, etc.):

1. **Automatic fallback** to template-based generation
2. **No interruption** to posting schedule
3. **Logs warning** for monitoring

```javascript
try {
  // Try AI first
  result = await qwenAI.generate(options);
} catch (aiError) {
  // Fallback to templates
  result = await templateGenerator.generate(options);
}
```

## Cost Management

### OpenRouter Pricing (Qwen-2.5-72B)

- ~$0.0007 per 1K tokens
- Average tweet: ~100 tokens
- Cost per tweet: ~$0.00007
- 100 tweets/day: ~$0.007/day

### Free Tier Limits

- OpenRouter: ~100 requests/day free
- Together AI: ~1000 requests/day free
- Adjust `MAX_POSTS_PER_DAY` accordingly

### Optimization Tips

1. **Cache generated content** - Reuse variations
2. **Batch generation** - Generate multiple at once
3. **Use smaller models** - 7B or 32B for drafts
4. **Template hybrid** - AI for topics, templates for structure

## Monitoring

### Check AI Status

```bash
# Via Telegram
/status

# Shows:
# AI Generation: ✅ Enabled
# AI Model: qwen/qwen-2.5-72b-instruct
```

### Logs

```bash
# View AI generation logs
tail -f data/logs/combined.log | grep QwenAIAgent
```

### Usage Tracking

```javascript
const stats = contentAgent.getStats();
console.log({
  generatedCount: stats.generatedCount,
  aiEnabled: stats.aiEnabled,
  model: stats.model
});
```

## Troubleshooting

### AI Not Generating

**Problem:** AI generation fails silently

**Solution:**
1. Check API key is valid
2. Verify `.env` configuration
3. Check logs: `data/logs/error.log`
4. Test API directly:
   ```bash
   curl https://openrouter.ai/api/v1/models \
     -H "Authorization: Bearer YOUR_KEY"
   ```

### Rate Limit Errors

**Problem:** Getting 429 errors

**Solution:**
1. Increase `POST_INTERVAL_MIN`
2. Reduce `MAX_POSTS_PER_DAY`
3. Upgrade API tier
4. Use smaller model (7B instead of 72B)

### Content Too Long

**Problem:** AI generates >280 chars

**Solution:**
- Already handled automatically
- Validation rejects and regenerates
- Can adjust in prompt: "Maximum 280 characters"

### Poor Quality Content

**Problem:** Generic or low-quality posts

**Solution:**
1. Adjust temperature (lower = more focused)
2. Add more specific topics
3. Use pattern guidance
4. Enable content enhancement

## Best Practices

### 1. Start Conservative

```env
POST_INTERVAL_MIN=60
MAX_POSTS_PER_DAY=5
```

### 2. Monitor Engagement

Track which AI-generated posts perform best. Adjust prompts accordingly.

### 3. Human Review

Use `/generateai` to preview before auto-posting starts.

### 4. Mix AI + Templates

```javascript
// Use AI for high-value posts
// Use templates for filler content
const useAI = Math.random() > 0.5;
```

### 5. Topic Curation

Maintain a list of your best-performing topics:

```javascript
const favoriteTopics = [
  'AI and automation',
  'Developer productivity',
  'Startup lessons'
];
```

## Next Steps

1. **Set up API key** - OpenRouter recommended
2. **Test generation** - Use `/generateai`
3. **Configure intervals** - Based on free tier limits
4. **Monitor performance** - Track engagement
5. **Iterate** - Refine prompts and topics

---

**Questions?** Use `/help` in Telegram or check the main README.md.
