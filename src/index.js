/**
 * X Posting Bot - Main Entry Point
 * AI-powered multi-agent system for automated X (Twitter) content generation and posting
 */

import dotenv from 'dotenv';
import { logger } from './utils/logger.js';
import { ContentAgent } from './agents/content-agent.js';
import { SchedulerAgent } from './agents/scheduler-agent.js';
import { XPosterAgent } from './agents/x-poster-agent.js';
import { TrendingAgent } from './agents/trending-agent.js';
import { TelegramBot } from './agents/telegram-bot.js';

dotenv.config();

class XPostingBot {
  constructor() {
    this.contentAgent = new ContentAgent();
    this.schedulerAgent = new SchedulerAgent();
    this.xPosterAgent = new XPosterAgent();
    this.trendingAgent = new TrendingAgent();
    this.telegramBot = null;
    
    if (process.env.TELEGRAM_BOT_TOKEN) {
      this.telegramBot = new TelegramBot(this);
    }
    
    this.isRunning = false;
  }

  async start() {
    logger.info('🚀 Starting X Posting Bot...');
    
    try {
      // Initialize agents
      await this.xPosterAgent.initialize();
      await this.schedulerAgent.initialize();
      
      // Start Telegram bot if configured
      if (this.telegramBot) {
        await this.telegramBot.start();
        logger.info('📱 Telegram bot started');
      }
      
      // Start the posting loop
      this.isRunning = true;
      await this.runPostingLoop();
      
      logger.info('✅ X Posting Bot started successfully');
    } catch (error) {
      logger.error('❌ Failed to start bot:', error);
      throw error;
    }
  }

  async stop() {
    logger.info('🛑 Stopping X Posting Bot...');
    this.isRunning = false;
    
    if (this.telegramBot) {
      await this.telegramBot.stop();
    }
    
    this.schedulerAgent.stop();
    logger.info('✅ X Posting Bot stopped');
  }

  async runPostingLoop() {
    while (this.isRunning) {
      try {
        // Check if we should post
        if (await this.schedulerAgent.shouldPost()) {
          logger.info('📝 Generating content...');
          
          // Try to get trending topic
          let topic = null;
          try {
            const suggestions = await this.trendingAgent.getSuggestions(1);
            if (suggestions.length > 0) {
              topic = suggestions[0].topic;
              logger.info(`Using trending topic: ${topic}`);
            }
          } catch (error) {
            logger.warn('Could not fetch trending topic, using default');
          }
          
          // Generate content with AI
          const content = await this.contentAgent.generate({ 
            topic,
            useAI: this.contentAgent.aiEnabled
          });
          
          if (content) {
            logger.info('📤 Posting content...');
            
            // Post to X
            const result = await this.xPosterAgent.post(content.content);
            
            if (result.success) {
              logger.info(`✅ Posted successfully: ${result.postId}`);
              await this.schedulerAgent.recordPost(result);
              
              // Notify via Telegram
              if (this.telegramBot) {
                this.telegramBot.sendNotification(
                  `✅ Posted successfully!\n\n${content.content}\n\nURL: ${result.url}`
                );
              }
            } else {
              logger.error('❌ Post failed:', result.error);
            }
          }
        }
        
        // Wait for next check interval
        const checkInterval = 5 * 60 * 1000; // 5 minutes
        await this.sleep(checkInterval);
        
      } catch (error) {
        logger.error('Error in posting loop:', error);
        await this.sleep(60 * 1000); // Wait 1 minute on error
      }
    }
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Commands that can be triggered by Telegram bot
  async generateAndPreview(options = {}) {
    return await this.contentAgent.generate(options);
  }

  async generateMultiple(options = {}) {
    return await this.contentAgent.generateMultiple(options);
  }

  async postNow(content) {
    return await this.xPosterAgent.post(content);
  }

  async scoreContent(content) {
    return await this.contentAgent.score(content);
  }

  async getTrendingTopics(options = {}) {
    return await this.trendingAgent.getSuggestions(options.count || 5);
  }

  async getStatus() {
    const stats = await this.schedulerAgent.getStats();
    const contentStats = this.contentAgent.getStats();
    
    return {
      isRunning: this.isRunning,
      ...stats,
      aiEnabled: contentStats.aiEnabled,
      aiModel: contentStats.model
    };
  }
}

// CLI mode
if (process.argv[1]?.includes('index.js')) {
  const bot = new XPostingBot();
  
  process.on('SIGINT', async () => {
    await bot.stop();
    process.exit(0);
  });
  
  process.on('SIGTERM', async () => {
    await bot.stop();
    process.exit(0);
  });
  
  bot.start().catch(console.error);
}

export { XPostingBot };
