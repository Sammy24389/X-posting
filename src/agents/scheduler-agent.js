/**
 * Scheduler Agent
 * Manages posting intervals and timing optimization
 */

import { logger } from '../utils/logger.js';

export class SchedulerAgent {
  constructor() {
    this.posts = [];
    this.intervalMin = parseInt(process.env.POST_INTERVAL_MIN) || 30;
    this.intervalMax = parseInt(process.env.POST_INTERVAL_MAX) || 120;
    this.maxPostsPerDay = parseInt(process.env.MAX_POSTS_PER_DAY) || 10;
    this.timezone = process.env.TIMEZONE || 'UTC';
  }

  async initialize() {
    logger.info('SchedulerAgent: Initializing...');
    await this.loadHistory();
    logger.info('SchedulerAgent: Initialized');
  }

  async loadHistory() {
    // Load post history from data file
    // For now, initialize empty
    this.posts = [];
  }

  async saveHistory() {
    // Save post history to data file
    // Implement file writing when needed
  }

  async shouldPost() {
    try {
      // Check daily limit
      const todayPosts = this.getTodayPosts();
      if (todayPosts >= this.maxPostsPerDay) {
        logger.info(`SchedulerAgent: Daily limit reached (${todayPosts}/${this.maxPostsPerDay})`);
        return false;
      }

      // Check interval
      const lastPost = this.getLastPost();
      if (!lastPost) {
        logger.info('SchedulerAgent: No previous posts, ready to post');
        return true;
      }

      const now = new Date();
      const lastPostDate = new Date(lastPost.timestamp);
      const minutesSinceLastPost = (now - lastPostDate) / 1000 / 60;

      // Calculate dynamic interval based on engagement
      const interval = this.calculateInterval();

      if (minutesSinceLastPost >= interval) {
        logger.info(`SchedulerAgent: Interval passed (${Math.round(minutesSinceLastPost)}min >= ${interval}min)`);
        return true;
      }

      logger.info(`SchedulerAgent: Waiting (${Math.round(minutesSinceLastPost)}/${interval}min)`);
      return false;

    } catch (error) {
      logger.error('SchedulerAgent: Error checking post time:', error);
      return false;
    }
  }

  calculateInterval() {
    // Dynamic interval calculation
    // Can be enhanced based on engagement metrics
    const range = this.intervalMax - this.intervalMin;
    const randomFactor = Math.random() * range;
    return this.intervalMin + randomFactor;
  }

  async recordPost(postResult) {
    const record = {
      id: postResult.postId || Date.now().toString(),
      timestamp: new Date().toISOString(),
      content: postResult.content,
      engagement: {
        likes: 0,
        retweets: 0,
        replies: 0
      }
    };

    this.posts.push(record);
    await this.saveHistory();

    logger.info(`SchedulerAgent: Recorded post ${record.id}`);
  }

  getTodayPosts() {
    const today = new Date().toISOString().split('T')[0];
    return this.posts.filter(post => 
      post.timestamp.startsWith(today)
    ).length;
  }

  getLastPost() {
    if (this.posts.length === 0) return null;
    return this.posts[this.posts.length - 1];
  }

  async getStats() {
    const today = new Date().toISOString().split('T')[0];
    const todayPosts = this.getTodayPosts();
    const totalPosts = this.posts.length;

    return {
      postsToday: todayPosts,
      totalPosts,
      maxPostsPerDay: this.maxPostsPerDay,
      intervalRange: `${this.intervalMin}-${this.intervalMax}min`,
      lastPost: this.getLastPost()?.timestamp || null
    };
  }

  stop() {
    logger.info('SchedulerAgent: Stopped');
  }
}
