/**
 * Telegram Bot Interface
 * Provides control and monitoring via Telegram
 */

import TelegramBot from 'node-telegram-bot-api';
import { logger } from '../utils/logger.js';

export class TelegramBot {
  constructor(xPostingBot) {
    this.xPostingBot = xPostingBot;
    this.bot = null;
    this.token = process.env.TELEGRAM_BOT_TOKEN;
    this.chatId = process.env.TELEGRAM_CHAT_ID;
  }

  async start() {
    if (!this.token) {
      logger.warn('TelegramBot: No token provided, skipping');
      return;
    }

    try {
      this.bot = new TelegramBot(this.token, { polling: true });

      this.setupCommands();
      this.setupHandlers();

      logger.info('TelegramBot: Started');
    } catch (error) {
      logger.error('TelegramBot: Failed to start:', error.message);
      throw error;
    }
  }

  async stop() {
    if (this.bot) {
      this.bot.stopPolling();
      logger.info('TelegramBot: Stopped');
    }
  }

  setupCommands() {
    // /start - Welcome message
    this.bot.onText(/\/start/, (msg) => {
      const welcome = `
🤖 X Posting Bot Control

Commands:
/status - Check bot status
/generate - Generate and preview a post
/generateai - Generate with AI (multiple options)
/score [text] - Score content viral potential
/trending - Get trending topics
/postnow [text] - Post immediately
/startbot - Start auto-posting
/stopbot - Stop auto-posting
/help - Show this help

AI-Powered Content Generation 🚀
      `;
      this.sendMessage(msg.chat.id, welcome);
    });

    // /status - Get bot status
    this.bot.onText(/\/status/, async (msg) => {
      try {
        const status = await this.xPostingBot.getStatus();
        const aiStatus = status.aiEnabled ? '✅ Enabled' : '❌ Disabled';
        
        const statusText = `
📊 Bot Status

Running: ${status.isRunning ? '✅ Yes' : '❌ No'}
AI Generation: ${aiStatus}
Posts Today: ${status.postsToday}/${status.maxPostsPerDay}
Total Posts: ${status.totalPosts}
Interval: ${status.intervalRange}
Last Post: ${status.lastPost || 'None'}

AI Model: ${status.aiModel || 'N/A'}
        `;
        this.sendMessage(msg.chat.id, statusText);
      } catch (error) {
        this.sendMessage(msg.chat.id, `Error: ${error.message}`);
      }
    });

    // /generate - Generate content preview (template)
    this.bot.onText(/\/generate$/, async (msg) => {
      try {
        this.sendMessage(msg.chat.id, '🔄 Generating content...');
        const content = await this.xPostingBot.generateAndPreview({ useAI: false });
        
        const preview = `
📝 Generated Content (Template):

${content.content}

Style: ${content.style}
Topic: ${content.topic}
Pattern: ${content.pattern}
        `;
        this.sendMessage(msg.chat.id, preview);
      } catch (error) {
        this.sendMessage(msg.chat.id, `Error: ${error.message}`);
      }
    });

    // /generateai - Generate with AI
    this.bot.onText(/\/generateai(.*)/, async (msg, match) => {
      try {
        this.sendMessage(msg.chat.id, '🤖 AI is generating content...');
        
        const topic = match[1]?.trim() || null;
        const options = { useAI: true, topic };
        
        const contents = await this.xPostingBot.generateMultiple(options);
        
        if (contents.length === 0) {
          this.sendMessage(msg.chat.id, '❌ AI generation failed. Make sure AI is configured.');
          return;
        }

        contents.forEach((content, index) => {
          setTimeout(() => {
            const preview = `
📝 AI Option ${index + 1}/${contents.length}:

${content.content}

Topic: ${content.topic}
Pattern: ${content.pattern}
Model: ${content.model}
            `;
            this.sendMessage(msg.chat.id, preview);
          }, index * 1000);
        });

      } catch (error) {
        this.sendMessage(msg.chat.id, `Error: ${error.message}`);
      }
    });

    // /score - Score content viral potential
    this.bot.onText(/\/score (.+)/, async (msg, match) => {
      try {
        const content = match[1];
        this.sendMessage(msg.chat.id, '📊 Analyzing viral potential...');
        
        const score = await this.xPostingBot.scoreContent(content);
        
        const scoreText = `
📈 Viral Potential Score

"${content}"

Score: ${score}/10 ${this.getScoreEmoji(score)}

${this.getScoreDescription(score)}
        `;
        this.sendMessage(msg.chat.id, scoreText);
      } catch (error) {
        this.sendMessage(msg.chat.id, `Error: ${error.message}`);
      }
    });

    // /trending - Get trending topics
    this.bot.onText(/\/trending/, async (msg) => {
      try {
        this.sendMessage(msg.chat.id, '🔍 Fetching trending topics...');
        
        const trending = await this.xPostingBot.getTrendingTopics();
        
        if (trending.length === 0) {
          this.sendMessage(msg.chat.id, 'No trending topics available.');
          return;
        }

        trending.forEach((topic, index) => {
          setTimeout(() => {
            const topicText = `
🔥 Trending #${index + 1}

${topic.title}

Category: ${topic.category}
Viral Potential: ${topic.viralPotential}/10 ${this.getScoreEmoji(topic.viralPotential)}

Ideas:
${topic.contentIdeas.map(idea => `• ${idea.hook}`).join('\n')}

Hashtags: ${topic.hashtags.join(' ')}
            `;
            this.sendMessage(msg.chat.id, topicText);
          }, index * 1500);
        });

      } catch (error) {
        this.sendMessage(msg.chat.id, `Error: ${error.message}`);
      }
    });

    // /postnow - Post immediately
    this.bot.onText(/\/postnow (.+)/, async (msg, match) => {
      try {
        const content = match[1];
        const result = await this.xPostingBot.postNow(content);

        if (result.success) {
          this.sendMessage(msg.chat.id, `✅ Posted!\n\nID: ${result.postId}\nURL: ${result.url}`);
        } else {
          this.sendMessage(msg.chat.id, `❌ Failed: ${result.error}`);
        }
      } catch (error) {
        this.sendMessage(msg.chat.id, `Error: ${error.message}`);
      }
    });

    // /startbot - Start auto-posting
    this.bot.onText(/\/startbot/, async (msg) => {
      if (!this.xPostingBot.isRunning) {
        await this.xPostingBot.start();
        this.sendMessage(msg.chat.id, '✅ Auto-posting started');
      } else {
        this.sendMessage(msg.chat.id, 'ℹ️ Already running');
      }
    });

    // /stopbot - Stop auto-posting
    this.bot.onText(/\/stopbot/, async (msg) => {
      if (this.xPostingBot.isRunning) {
        await this.xPostingBot.stop();
        this.sendMessage(msg.chat.id, '⏹️ Auto-posting stopped');
      } else {
        this.sendMessage(msg.chat.id, 'ℹ️ Already stopped');
      }
    });

    // /help - Show help
    this.bot.onText(/\/help/, (msg) => {
      const help = `
📚 Help

The X Posting Bot automatically generates and posts content to X (Twitter) at configurable intervals.

Features:
• AI-powered content generation (Qwen)
• Template-based fallback
• Configurable posting intervals
• Daily post limits
• Telegram control interface
• Trending topics research
• Viral potential scoring

AI Setup:
1. Get API key from openrouter.ai
2. Add to .env: OPENROUTER_API_KEY=sk_or_xxx
3. Use /generateai to test

Commands:
/generateai [topic] - AI content
/score [text] - Viral score
/trending - Trending topics

Need help? Check README.md
      `;
      this.sendMessage(msg.chat.id, help);
    });
  }

  setupHandlers() {
    // Handle inline queries (optional)
    this.bot.on('inline_query', (query) => {
      // Can be implemented for inline content generation
    });
  }

  sendMessage(chatId, text) {
    if (!this.bot) return;

    const targetChatId = this.chatId || chatId;

    this.bot.sendMessage(targetChatId, text, {
      parse_mode: 'Markdown'
    }).catch(err => {
      logger.error('TelegramBot: Send failed:', err.message);
    });
  }

  async sendNotification(message) {
    if (!this.bot || !this.chatId) return;

    try {
      await this.bot.sendMessage(this.chatId, message, {
        parse_mode: 'Markdown'
      });
    } catch (error) {
      logger.error('TelegramBot: Notification failed:', error.message);
    }
  }

  getScoreEmoji(score) {
    if (score >= 8) return '🔥';
    if (score >= 6) return '✅';
    if (score >= 4) return '⚠️';
    return '❌';
  }

  getScoreDescription(score) {
    if (score >= 8) return 'Excellent! High viral potential.';
    if (score >= 6) return 'Good. Solid engagement potential.';
    if (score >= 4) return 'Average. Could use improvement.';
    return 'Low. Consider revising content.';
  }
}
