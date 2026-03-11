# System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        X POSTING BOT - AI SYSTEM                         │
│                         (Qwen-Powered Architecture)                      │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                           USER INTERFACES                                │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────────────┐           ┌──────────────────────┐           │
│  │   Telegram Bot       │           │   CLI / Direct       │           │
│  │                      │           │                      │           │
│  │  /generateai         │           │  npm start           │           │
│  │  /score              │           │  npm run dev         │           │
│  │  /trending           │           │  Direct API calls    │           │
│  │  /postnow            │           │                      │           │
│  │  /status             │           │                      │           │
│  └──────────────────────┘           └──────────────────────┘           │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        ORCHESTRATION LAYER                               │
│                           (XPostingBot)                                  │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  • Manages agent lifecycle                                              │
│  • Coordinates posting loop                                             │
│  • Handles errors & fallbacks                                           │
│  • Exposes API to interfaces                                            │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
            ┌───────────────────────┼───────────────────────┐
            │                       │                       │
            ▼                       ▼                       ▼
┌───────────────────────┐ ┌───────────────────────┐ ┌───────────────────────┐
│   CONTENT AGENT       │ │  SCHEDULER AGENT      │ │  X POSTER AGENT       │
│                       │ │                       │ │                       │
│  • AI generation      │ │  • Interval mgmt      │ │  • Authentication     │
│  • Template fallback  │ │  • Daily limits       │ │  • Single tweets      │
│  • Style adaptation   │ │  • Post history       │ │  • Thread posting     │
│  • Pattern selection  │ │  • Timing optimization│ │  • Rate limit mgmt    │
│  • Validation         │ │  • Timezone support   │ │  • Error handling     │
│                       │ │                       │ │                       │
│  Patterns:            │ │  Config:              │ │  API:                 │
│  - Thread Hook        │ │  - POST_INTERVAL_MIN  │ │  - twitter-api-v2     │
│  - Unpopular Opinion  │ │  - POST_INTERVAL_MAX  │ │  - v2 endpoint        │
│  - List Post          │ │  - MAX_POSTS_PER_DAY  │ │  - v1 verify          │
│  - Tutorial           │ │                       │ │                       │
│  - Question           │ │                       │ │                       │
│  - Lesson Learned     │ │                       │ │                       │
│  - Prediction         │ │                       │ │                       │
│  - Behind Scenes      │ │                       │ │                       │
└───────────────────────┘ └───────────────────────┘ └───────────────────────┘
            │                       │                       │
            │                       │                       │
            ▼                       │                       │
┌───────────────────────┐           │                       │
│   QWEN AI AGENT       │           │                       │
│                       │           │                       │
│  Providers:           │           │                       │
│  ┌────────────────┐   │           │                       │
│  │ OpenRouter     │   │           │                       │
│  │ (Recommended)  │   │           │                       │
│  └────────────────┘   │           │                       │
│  ┌────────────────┐   │           │                       │
│  │ Together AI    │   │           │                       │
│  │ (High volume)  │   │           │                       │
│  └────────────────┘   │           │                       │
│  ┌────────────────┐   │           │                       │
│  │ Alibaba Direct │   │           │                       │
│  │ (Enterprise)   │   │           │                       │
│  └────────────────┘   │           │                       │
│                       │           │                       │
│  Features:            │           │                       │
│  • Content generation │           │                       │
│  • Thread creation    │           │                       │
│  • Enhancement        │           │                       │
│  • Viral scoring      │           │                       │
│  • Multi-variation    │           │                       │
│                       │           │                       │
│  Model: Qwen-2.5-72B  │           │                       │
│  Temp: 0.7            │           │                       │
│  Max tokens: 300      │           │                       │
└───────────────────────┘           │                       │
            │                       │                       │
            ▼                       │                       │
┌───────────────────────┐           │                       │
│  TRENDING AGENT       │◄──────────┘                       │
│                       │                                   │
│  Sources:             │                                   │
│  • Reddit API         │                                   │
│  • GitHub Trending    │                                   │
│  • News feeds         │                                   │
│                       │                                   │
│  Features:            │                                   │
│  • Trend fetching     │                                   │
│  • Category filtering │                                   │
│  • Viral estimation   │                                   │
│  • Content ideas      │                                   │
│  • Hashtag generation │                                   │
│                       │                                   │
│  Cache: 30 minutes    │                                   │
└───────────────────────┘                                   │
                                                            │
                                                            ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         EXTERNAL SERVICES                                │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐      │
│  │  X (Twitter) API │  │  OpenRouter API  │  │  Telegram API    │      │
│  │                  │  │                  │  │                  │      │
│  │  • Post tweets   │  │  • Qwen-2.5-72B  │  │  • Bot commands  │      │
│  │  • Get user info │  │  • Content gen   │  │  • Notifications │      │
│  │  • Rate limits   │  │  • Scoring       │  │  • Messaging     │      │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘      │
│                                                                          │
│  ┌──────────────────┐  ┌──────────────────┐                             │
│  │  Reddit API      │  │  GitHub API      │                             │
│  │                  │  │                  │                             │
│  │  • Trending      │  │  • Trending repos│                             │
│  │  • Topics        │  │  • Popular projects│                           │
│  └──────────────────┘  └──────────────────┘                             │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘


DATA FLOW
═════════

1. CONTENT GENERATION FLOW
   ───────────────────────
   User/Timer → Content Agent → Qwen AI Agent → OpenRouter API
                                      ↓
                              Template Fallback (if AI fails)
                                      ↓
                              Validation (length, quality)
                                      ↓
                              Enhanced Content (optional)
                                      ↓
                              Viral Scoring (optional)


2. AUTO-POSTING FLOW
   ─────────────────
   Timer → Scheduler Agent → Check Interval → Check Daily Limit
                                      ↓
                              Trending Agent → Get Topic
                                      ↓
                              Content Agent → Generate Post
                                      ↓
                              X Poster Agent → Post to X
                                      ↓
                              Scheduler → Record in History
                                      ↓
                              Telegram → Notify User


3. TELEGRAM COMMAND FLOW
   ─────────────────────
   User → Telegram Bot → Parse Command → Execute Action
                                    ↓
   /generateai  → Content Agent → Qwen AI → Return Options
   /score       → Qwen AI → Analyze → Return Score (1-10)
   /trending    → Trending Agent → Fetch → Format → Display
   /postnow     → X Poster → Post → Return Result
   /status      → All Agents → Collect Stats → Display


CONFIGURATION HIERARCHY
═══════════════════════

Environment Variables (.env)
         ↓
Process Environment
         ↓
Agent Configuration
         ↓
Runtime Overrides (Telegram commands)


ERROR HANDLING STRATEGY
═══════════════════════

AI Generation Fails → Template Fallback → Log Warning
X API Fails → Retry (3x) → Log Error → Continue
Rate Limit → Wait → Retry → Skip if still limited
Telegram Fails → Log → Continue (non-critical)


MONITORING & LOGS
═════════════════

Logs: data/logs/
  • combined.log - All logs
  • error.log - Errors only

Metrics Tracked:
  • Posts generated (AI vs Template)
  • Posts successful/failed
  • API usage (requests, tokens)
  • Engagement (if tracked)
  • Viral scores distribution

```
