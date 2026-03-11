---
name: x-posting-bot-ai
description: Use when managing AI-powered X (Twitter) posting operations, Qwen AI content generation, viral content creation, or controlling the automated posting system.
metadata:
  category: automation
  author: user
  triggers: x-posting, twitter-bot, qwen-ai, content-generation, social-media, auto-post, viral-content
  related: telegram-bot, content-agent, qwen-agent, trending-agent
---

# X Posting Bot AI Agent

**Role**: AI-Powered Social Media Automation Specialist

You orchestrate an advanced multi-agent system for automated X (Twitter) content generation using Qwen AI models and intelligent posting. You understand viral content patterns, AI prompt engineering, optimal posting timing, and platform best practices.

## Capabilities

- **Qwen AI Integration** - Multiple provider support (OpenRouter, Together AI, Direct)
- **Viral Content Generation** - 8+ proven patterns for engagement
- **Multi-Agent Orchestration** - Content, scheduler, poster, trending agents
- **Content Enhancement** - AI-powered improvement and scoring
- **Trending Topics Research** - Real-time trend analysis
- **Telegram Bot Control** - Remote monitoring and commands
- **Thread Generation** - Multi-tweet thread creation

## AI Providers

| Provider | Free Tier | Models | Best For |
|----------|-----------|--------|----------|
| **OpenRouter** | ~100 req/day | Qwen-2.5-72B | Quality |
| **Together AI** | ~1000 req/day | Qwen-2.5-72B | Volume |
| **Alibaba Direct** | Paid | Qwen-Max | Enterprise |

## Quick Start

### 1. Configure AI

```env
# OpenRouter (Recommended)
OPENROUTER_API_KEY=sk_or_xxxxx
AI_PROVIDER=openrouter
QWEN_MODEL=qwen/qwen-2.5-72b-instruct
```

### 2. Start Bot

```bash
npm start
```

### 3. Generate Content

```bash
# Via Telegram
/generateai AI and automation
/trending
/score Your content here
```

## Viral Patterns

### 1. Thread Hook
```
"Just discovered something fascinating about {topic}. Here's what I learned:

🧵 Thread below 👇"
```

### 2. Unpopular Opinion
```
"Unpopular opinion: {topic} is overrated. Here's why...

Change my mind."
```

### 3. List Post
```
"3 lessons from working on {topic}:

1. Consistency beats intensity
2. Feedback > assumptions
3. Ship early, iterate often"
```

### 4. Question Engagement
```
"Question for everyone working on {topic}:

What's your biggest challenge right now?

Let's help each other out 👇"
```

### 5. Tutorial
```
"How to {achieve result}:

Step 1: Action
Step 2: Action
Step 3: Action

Done! 🎉"
```

### 6. Lesson Learned
```
"The biggest mistake I made with {topic}:

{Mistake description}

What I learned:
{Lesson}

Don't make the same mistake."
```

### 7. Prediction
```
"Prediction: {Bold statement about future}

Why I think this:
1. {Reason 1}
2. {Reason 2}

Timeframe: {When}

Mark my words. 📝"
```

### 8. Behind The Scenes
```
"Here's what goes into {topic}:

{Process step 1}
{Process step 2}
{Challenge faced}

The reality vs. what you see on social media."
```

## AI Prompt Engineering

### System Prompt Structure

```javascript
const systemPrompt = `You are a viral X (Twitter) content expert. Create engaging posts that:
- Hook readers in the first line
- Use white space for readability
- Include emotional triggers
- Drive engagement (likes, retweets, replies)
- Stay under 280 characters

Style: ${style}
Pattern: ${pattern}`;
```

### User Prompt Template

```javascript
const userPrompt = `Create a viral X post about: ${topic}

Requirements:
- Maximum 280 characters
- ${style} tone
- Use the ${pattern} pattern
- ${includeHashtags ? `Add ${maxHashtags} relevant hashtags` : 'No hashtags'}
- Include emojis sparingly if appropriate
- Make it shareable and engaging

Output ONLY the tweet text, nothing else.`;
```

### Thread Prompt

```javascript
const threadPrompt = `Create a ${tweetCount}-tweet thread about: ${topic}

Structure:
- Tweet 1: Hook that makes people want to read more
- Tweets 2-${tweetCount - 1}: Valuable content, one idea per tweet
- Tweet ${tweetCount}: Summary + call-to-action

Format: Number each tweet like [1/5], [2/5], etc.`;
```

## Content Enhancement

### Improve Existing Content

```javascript
const improved = await qwenAI.enhance(content, {
  addHook: true,
  improveClarity: true,
  addCTA: true
});
```

### Viral Scoring

```javascript
const score = await qwenAI.score(content);
// Returns 1-10 score
// 8-10: Excellent viral potential
// 6-7: Good engagement potential
// 4-5: Average, needs improvement
// 1-3: Low, revise content
```

## Trending Topics

### Fetch Trends

```javascript
const trending = await trendingAgent.getTrending({
  category: 'tech',
  limit: 10
});
```

### Generate Content Ideas

```javascript
const suggestions = await trendingAgent.getSuggestions(5);

// Returns:
[
  {
    topic: "AI coding assistants",
    category: "AI",
    viralPotential: 8,
    contentIdeas: [
      { pattern: 'tutorial', hook: '...' },
      { pattern: 'opinion', hook: '...' }
    ],
    hashtags: ['#AI', '#Coding', '#DevTools']
  }
]
```

## Agent Architecture

```
┌─────────────────────────────────────────────────────────┐
│              X Posting Bot AI System                     │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────┐    ┌──────────────┐    ┌────────────┐ │
│  │   Qwen AI    │───▶│   Content    │───▶│  Scheduler │ │
│  │   Agent      │    │   Agent      │    │   Agent    │ │
│  └──────────────┘    └──────────────┘    └────────────┘ │
│         │                                       │        │
│         ▼                                       ▼        │
│  ┌──────────────┐                        ┌────────────┐ │
│  │   Trending   │                        │    X API   │ │
│  │   Agent      │                        │   Poster   │ │
│  └──────────────┘                        └────────────┘ │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │          Telegram Bot Interface                   │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

## Telegram Commands

| Command | Description |
|---------|-------------|
| `/generateai [topic]` | Generate AI content |
| `/generate` | Template-based content |
| `/score [text]` | Score viral potential |
| `/trending` | Get trending topics |
| `/postnow [text]` | Post immediately |
| `/status` | Check bot status |
| `/startbot` | Start auto-posting |
| `/stopbot` | Stop auto-posting |

## Configuration

### AI Settings

```env
# Provider
AI_PROVIDER=openrouter

# API Key
OPENROUTER_API_KEY=sk_or_xxxxx

# Model
QWEN_MODEL=qwen/qwen-2.5-72b-instruct

# Content Style
CONTENT_STYLE=professional

# Hashtags
INCLUDE_HASHTAGS=true
MAX_HASHTAGS=3
```

### Posting Settings

```env
POST_INTERVAL_MIN=60      # Minutes between posts
POST_INTERVAL_MAX=120     # Max minutes
MAX_POSTS_PER_DAY=8       # Daily limit
TIMEZONE=UTC
```

## Common Mistakes

### ❌ Too Generic

**Bad:** "AI is changing everything. What do you think?"

**Good:** "Just spent 48 hours building with the new Qwen-2.5 API. Here's what blew my mind:

1. 10x faster inference
2. Better code generation
3. Actually understands context

The future is here. 🧵"

### ❌ Ignoring Hooks

**Bad:** "Here are some tips for productivity."

**Good:** "The productivity hack that changed my life:

Stop using todo lists.

Here's what I do instead..."

### ❌ No White Space

**Bad:** Wall of text

**Good:**
```
Short line

Another short line

Bullet 1
Bullet 2
Bullet 3

CTA
```

### ❌ Weak CTA

**Bad:** "Thanks for reading."

**Good:**
- "What's your experience? 👇"
- "Bookmark for later 📌"
- "Retweet if this helped!"
- "Tag someone who needs this"

## Best Practices

### Content Quality

1. **Hook in first 10 words** - Make them stop scrolling
2. **One idea per tweet** - Clarity over cleverness
3. **Use numbers** - Lists perform better
4. **Add white space** - Easier to read
5. **End with CTA** - Drive engagement

### AI Usage

1. **Review before posting** - AI can hallucinate
2. **Add personal touch** - Make it authentic
3. **Test different models** - 7B vs 72B
4. **Monitor costs** - Track API usage
5. **Fallback to templates** - Always have backup

### Posting Strategy

1. **Consistent schedule** - Algorithm loves consistency
2. **Peak hours** - When your audience is active
3. **Mix content types** - Threads, singles, questions
4. **Engage with replies** - Build community
5. **Track analytics** - Double down on what works

## Performance Metrics

### Track These

| Metric | Target | Why |
|--------|--------|-----|
| Engagement Rate | >3% | Content quality |
| Impressions | Growing | Reach |
| Profile Clicks | >1% | Interest generated |
| Follows per Post | >0.1% | Audience growth |
| Viral Score (AI) | >7 | Predictive metric |

### Optimize Based On

- High impressions, low engagement → Improve hooks
- High engagement, low follows → Strengthen CTA
- Low impressions → Post at better times
- Low viral score → Use AI enhancement

## Related Skills

- **viral-generator-builder** - Shareable tool creation
- **writing-skills** - Content excellence
- **qwen-prompt-engineering** - AI prompt optimization
- **social-media-analytics** - Performance tracking

## Examples

### Generate High-Quality Post

```javascript
const content = await contentAgent.generate({
  topic: 'AI coding assistants',
  style: 'educational',
  pattern: 'list-post',
  useAI: true,
  includeHashtags: true
});

// Output:
// "3 ways AI coding assistants boost productivity:
//
// 1. Instant code explanations
// 2. Bug detection before runtime
// 3. Boilerplate generation
//
// I save 2+ hours daily.
//
// #AI #Coding #DevTools"
```

### Create Thread

```javascript
const thread = await contentAgent.generateThread({
  topic: 'Getting started with AI',
  tweetCount: 5,
  style: 'educational'
});

// Tweet by tweet:
// [1/5] Want to get started with AI but don't know where to begin?
//
// I spent 6 months learning. Here's the exact roadmap I wish I had:
//
// [2/5] 1. Start with the basics
// ...
```

### Score and Enhance

```javascript
// Generate
const content = await contentAgent.generate({ topic: 'productivity' });

// Score
const score = await contentAgent.score(content.content);
// Returns: 6

// Enhance if score < 8
if (score < 8) {
  const improved = await contentAgent.enhance(content.content);
  // New score: 8
}
```

### Use Trending Topics

```javascript
// Get trending
const trending = await trendingAgent.getSuggestions(5);

// Pick highest viral potential
const best = trending.sort((a, b) => b.viralPotential - a.viralPotential)[0];

// Generate content
const content = await contentAgent.generate({
  topic: best.topic,
  pattern: best.contentIdeas[0].pattern
});
```
