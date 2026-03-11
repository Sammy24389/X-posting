/**
 * Trending Topics Research Agent
 * Finds and suggests trending topics for content generation
 */

import axios from 'axios';
import { logger } from '../utils/logger.js';

export class TrendingAgent {
  constructor() {
    this.cache = new Map();
    this.cacheExpiry = 30 * 60 * 1000; // 30 minutes
    this.sources = {
      twitter: 'https://api.twitter.com/1.1/trends/place.json',
      reddit: 'https://www.reddit.com/r/all/hot.json',
      github: 'https://api.github.com/trending'
    };
  }

  async getTrending(options = {}) {
    const {
      category = 'tech',
      limit = 10,
      useCache = true
    } = options;

    const cacheKey = `${category}_${limit}`;
    
    // Check cache
    if (useCache && this.isCacheValid(cacheKey)) {
      logger.info('TrendingAgent: Returning cached trending topics');
      return this.cache.get(cacheKey).data;
    }

    logger.info(`TrendingAgent: Fetching trending ${category} topics...`);

    try {
      const topics = await this.fetchTrending(category);
      const enrichedTopics = await this.enrichTopics(topics, limit);

      // Cache results
      this.cache.set(cacheKey, {
        data: enrichedTopics,
        timestamp: Date.now()
      });

      return enrichedTopics;
    } catch (error) {
      logger.error('TrendingAgent: Failed to fetch trending:', error.message);
      return this.getDefaultTopics(category, limit);
    }
  }

  async fetchTrending(category) {
    const topics = [];

    // Fetch from multiple sources
    const promises = [
      this.fetchFromReddit(category),
      this.fetchFromGitHub(),
      this.fetchFromNews(category)
    ];

    const results = await Promise.allSettled(promises);

    results.forEach(result => {
      if (result.status === 'fulfilled' && result.value) {
        topics.push(...result.value);
      }
    });

    return topics;
  }

  async fetchFromReddit(category) {
    try {
      const subreddits = this.getSubredditsForCategory(category);
      const topics = [];

      for (const subreddit of subreddits.slice(0, 3)) {
        const response = await axios.get(
          `https://www.reddit.com/r/${subreddit}/hot.json?limit=10`,
          {
            headers: { 'User-Agent': 'XPostingBot/1.0' },
            timeout: 5000
          }
        );

        const posts = response.data.data.children.slice(0, 5);
        posts.forEach(post => {
          const title = post.data.title;
          // Remove subreddit prefix and clean title
          const cleanTitle = title.replace(/\[.*?\]/g, '').trim();
          
          if (cleanTitle.length > 10) {
            topics.push({
              title: cleanTitle,
              source: 'reddit',
              subreddit: subreddit,
              score: post.data.score,
              url: `https://reddit.com${post.data.permalink}`
            });
          }
        });
      }

      return topics;
    } catch (error) {
      logger.warn('TrendingAgent: Reddit fetch failed:', error.message);
      return [];
    }
  }

  async fetchFromGitHub() {
    try {
      const response = await axios.get(this.sources.github, {
        timeout: 5000
      });

      const topics = [];
      
      // Parse GitHub trending (HTML format)
      // This is a simplified version - GitHub trending API is unofficial
      const repos = response.data;
      
      repos.forEach(repo => {
        topics.push({
          title: repo.name || repo.full_name || '',
          source: 'github',
          description: repo.description || '',
          stars: repo.stargazers_count || 0,
          url: repo.html_url || ''
        });
      });

      return topics.slice(0, 10);
    } catch (error) {
      logger.warn('TrendingAgent: GitHub fetch failed:', error.message);
      return [];
    }
  }

  async fetchFromNews(category) {
    // Use RSS feeds or news APIs if available
    // For now, return empty array
    return [];
  }

  getSubredditsForCategory(category) {
    const subredditMap = {
      tech: ['technology', 'tech', 'gadgets'],
      programming: ['programming', 'webdev', 'javascript', 'python', 'coding'],
      business: ['business', 'entrepreneur', 'startup', 'marketing'],
      science: ['science', 'technology', 'space', 'futurology'],
      ai: ['artificial', 'MachineLearning', 'artificialintelligence', 'ChatGPT'],
      crypto: ['cryptocurrency', 'bitcoin', 'ethereum', 'crypto'],
      general: ['technology', 'news', 'worldnews', 'todayilearned']
    };

    return subredditMap[category] || subredditMap.general;
  }

  async enrichTopics(topics, limit) {
    // Remove duplicates
    const unique = topics.filter((topic, index, self) =>
      index === self.findIndex(t => t.title === topic.title)
    );

    // Sort by score/engagement
    unique.sort((a, b) => (b.score || 0) - (a.score || 0));

    // Add content suggestions
    const enriched = unique.slice(0, limit).map(topic => ({
      ...topic,
      contentIdeas: this.generateContentIdeas(topic),
      hashtags: this.generateHashtags(topic),
      viralPotential: this.estimateViralPotential(topic)
    }));

    return enriched;
  }

  generateContentIdeas(topic) {
    const ideas = [];
    const title = topic.title.toLowerCase();

    // Generate ideas based on keywords
    if (title.includes('ai') || title.includes('artificial')) {
      ideas.push({
        pattern: 'tutorial',
        hook: `Just tried the new AI tool everyone's talking about...`
      });
      ideas.push({
        pattern: 'opinion',
        hook: `Unpopular opinion: AI won't replace developers, but...`
      });
    }

    if (title.includes('launch') || title.includes('release')) {
      ideas.push({
        pattern: 'news',
        hook: `BREAKING: ${topic.title}`
      });
    }

    if (title.includes('study') || title.includes('research')) {
      ideas.push({
        pattern: 'insight',
        hook: `New research shows something fascinating...`
      });
    }

    // Default ideas
    if (ideas.length === 0) {
      ideas.push({
        pattern: 'question',
        hook: `What do you think about ${topic.title}?`
      });
      ideas.push({
        pattern: 'insight',
        hook: `Here's what ${topic.title} means for developers...`
      });
    }

    return ideas;
  }

  generateHashtags(topic) {
    const hashtags = [];
    const title = topic.title.toLowerCase();

    // Extract keywords and convert to hashtags
    const keywords = title.split(' ').filter(word => word.length > 4);
    
    keywords.slice(0, 3).forEach(word => {
      const hashtag = '#' + word.replace(/[^a-zA-Z]/g, '').capitalize();
      if (hashtag.length > 2 && hashtag.length < 20) {
        hashtags.push(hashtag);
      }
    });

    // Add category hashtags
    if (topic.source === 'reddit') {
      hashtags.push(`#r${topic.subreddit}`);
    }

    return hashtags.slice(0, 3);
  }

  estimateViralPotential(topic) {
    let score = 5; // Base score

    // Higher engagement = higher potential
    if (topic.score > 1000) score += 2;
    else if (topic.score > 500) score += 1;

    // Certain topics tend to perform better
    const title = topic.title.toLowerCase();
    if (title.includes('ai') || title.includes('new') || title.includes('breaking')) {
      score += 1;
    }

    // Questions and discussions perform well
    if (title.includes('?') || title.includes('vs')) {
      score += 1;
    }

    return Math.min(10, score);
  }

  getDefaultTopics(category, limit) {
    const defaultTopics = [
      'AI and automation trends',
      'Developer productivity tips',
      'New programming tools',
      'Tech industry insights',
      'Coding best practices',
      'Startup lessons',
      'Remote work tips',
      'Open source projects',
      'Web development trends',
      'Career advice for developers'
    ];

    return defaultTopics.slice(0, limit).map(topic => ({
      title: topic,
      source: 'default',
      contentIdeas: [{ pattern: 'insight', hook: `Thoughts on ${topic}...` }],
      hashtags: ['#Tech', '#Development'],
      viralPotential: 5
    }));
  }

  isCacheValid(key) {
    const cached = this.cache.get(key);
    if (!cached) return false;
    
    return Date.now() - cached.timestamp < this.cacheExpiry;
  }

  clearCache() {
    this.cache.clear();
    logger.info('TrendingAgent: Cache cleared');
  }

  async getSuggestions(count = 5) {
    const trending = await this.getTrending({ limit: count * 2 });
    
    // Select diverse topics
    const suggestions = [];
    const usedCategories = new Set();

    for (const topic of trending) {
      const category = this.categorizeTopic(topic.title);
      
      if (!usedCategories.has(category) || suggestions.length < count) {
        suggestions.push({
          topic: topic.title,
          category,
          viralPotential: topic.viralPotential,
          contentIdeas: topic.contentIdeas,
          hashtags: topic.hashtags
        });
        usedCategories.add(category);
      }
    }

    return suggestions.slice(0, count);
  }

  categorizeTopic(title) {
    const titleLower = title.toLowerCase();
    
    if (titleLower.includes('ai') || titleLower.includes('machine learning')) return 'AI';
    if (titleLower.includes('code') || titleLower.includes('programming')) return 'Development';
    if (titleLower.includes('business') || titleLower.includes('startup')) return 'Business';
    if (titleLower.includes('design') || titleLower.includes('ui')) return 'Design';
    if (titleLower.includes('security') || titleLower.includes('hack')) return 'Security';
    
    return 'General';
  }
}

// String helper
String.prototype.capitalize = function() {
  return this.charAt(0).toUpperCase() + this.slice(1);
};
