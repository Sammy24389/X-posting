/**
 * X Poster Agent
 * Handles X (Twitter) API authentication and posting
 */

import { TwitterApi } from 'twitter-api-v2';
import { logger } from '../utils/logger.js';

export class XPosterAgent {
  constructor() {
    this.client = null;
    this.isAuthenticated = false;
  }

  async initialize() {
    logger.info('XPosterAgent: Initializing...');

    try {
      // Validate credentials
      const required = ['X_API_KEY', 'X_API_SECRET', 'X_ACCESS_TOKEN', 'X_ACCESS_SECRET'];
      const missing = required.filter(key => !process.env[key]);

      if (missing.length > 0) {
        throw new Error(`Missing credentials: ${missing.join(', ')}`);
      }

      // Create Twitter client
      this.client = new TwitterApi({
        appKey: process.env.X_API_KEY,
        appSecret: process.env.X_API_SECRET,
        accessToken: process.env.X_ACCESS_TOKEN,
        accessSecret: process.env.X_ACCESS_SECRET
      });

      // Verify credentials
      const user = await this.client.v1.verifyCredentials();
      
      this.isAuthenticated = true;
      logger.info(`XPosterAgent: Authenticated as @${user.screen_name}`);

    } catch (error) {
      logger.error('XPosterAgent: Authentication failed:', error.message);
      this.isAuthenticated = false;
      throw error;
    }
  }

  async post(content) {
    if (!this.isAuthenticated) {
      return {
        success: false,
        error: 'Not authenticated'
      };
    }

    try {
      logger.info('XPosterAgent: Posting content...');

      // Validate content length
      if (content.length > 280) {
        return {
          success: false,
          error: 'Content exceeds 280 character limit'
        };
      }

      // Post tweet
      const tweet = await this.client.v2.tweet(content);

      logger.info(`XPosterAgent: Posted successfully - ID: ${tweet.data.id}`);

      return {
        success: true,
        postId: tweet.data.id,
        content,
        url: `https://twitter.com/status/${tweet.data.id}`,
        postedAt: new Date().toISOString()
      };

    } catch (error) {
      logger.error('XPosterAgent: Post failed:', error.message);

      return {
        success: false,
        error: error.message
      };
    }
  }

  async postThread(contents) {
    if (!this.isAuthenticated) {
      return {
        success: false,
        error: 'Not authenticated'
      };
    }

    try {
      logger.info(`XPosterAgent: Posting thread with ${contents.length} tweets...`);

      // Create media array if needed
      const mediaIds = [];

      // Post first tweet
      const firstTweet = await this.client.v2.tweet({
        text: contents[0],
        media: mediaIds.length > 0 ? { media_ids: mediaIds } : undefined
      });

      const previousTweetId = firstTweet.data.id;
      const tweetIds = [firstTweet.data.id];

      // Post replies
      for (let i = 1; i < contents.length; i++) {
        const reply = await this.client.v2.tweet({
          text: contents[i],
          reply: { in_reply_to_tweet_id: previousTweetId }
        });

        tweetIds.push(reply.data.id);
        previousTweetId = reply.data.id;
      }

      logger.info(`XPosterAgent: Thread posted successfully - ${tweetIds.length} tweets`);

      return {
        success: true,
        tweetIds,
        url: `https://twitter.com/status/${tweetIds[0]}`
      };

    } catch (error) {
      logger.error('XPosterAgent: Thread post failed:', error.message);

      return {
        success: false,
        error: error.message
      };
    }
  }

  async getStats() {
    if (!this.isAuthenticated) {
      return { authenticated: false };
    }

    try {
      const user = await this.client.v1.verifyCredentials();

      return {
        authenticated: true,
        username: user.screen_name,
        displayName: user.name,
        followers: user.followers_count,
        following: user.friends_count
      };
    } catch (error) {
      return { authenticated: false, error: error.message };
    }
  }
}
