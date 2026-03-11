/**
 * Qwen AI Agent
 * Generates viral X posts using Qwen AI models
 * Supports multiple providers: OpenRouter, Together AI, or direct API
 */

import axios from 'axios';
import { logger } from '../utils/logger.js';

export class QwenAIAgent {
  constructor() {
    this.apiKey = process.env.QWEN_API_KEY || process.env.OPENROUTER_API_KEY;
    this.provider = process.env.AI_PROVIDER || 'openrouter'; // openrouter, together, direct
    this.model = process.env.QWEN_MODEL || 'qwen/qwen-2.5-72b-instruct';
    this.endpoint = this.getEndpoint();
    
    // Viral content patterns for AI guidance
    this.viralPatterns = [
      'thread-hook',
      'unpopular-opinion',
      'list-post',
      'question-engagement',
      'tutorial',
      'behind-the-scenes',
      'lesson-learned',
      'prediction'
    ];
  }

  getEndpoint() {
    switch (this.provider) {
      case 'openrouter':
        return 'https://openrouter.ai/api/v1/chat/completions';
      case 'together':
        return 'https://api.together.xyz/v1/chat/completions';
      case 'direct':
        return 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation';
      default:
        return 'https://openrouter.ai/api/v1/chat/completions';
    }
  }

  async generate(options = {}) {
    const {
      topic = null,
      style = 'professional',
      includeHashtags = true,
      maxHashtags = 3,
      pattern = null,
      count = 1
    } = options;

    logger.info(`QwenAIAgent: Generating ${count} post(s) about "${topic || 'general'}"...`);

    try {
      const prompt = this.buildPrompt({
        topic,
        style,
        pattern: pattern || this.selectRandomPattern(),
        includeHashtags,
        maxHashtags
      });

      const response = await this.callAI(prompt);
      const content = this.parseResponse(response);

      // Validate content
      if (!this.validate(content)) {
        throw new Error('Generated content failed validation');
      }

      logger.info(`QwenAIAgent: Generated ${content.length} chars`);

      return {
        content,
        topic: topic || 'general',
        style,
        pattern,
        model: this.model,
        generatedAt: new Date().toISOString()
      };

    } catch (error) {
      logger.error('QwenAIAgent: Generation failed:', error.message);
      
      // Fallback to template-based generation
      logger.info('QwenAIAgent: Falling back to template generation');
      throw error;
    }
  }

  async generateMultiple(options = {}) {
    const { count = 5, ...rest } = options;
    const results = [];

    for (let i = 0; i < count; i++) {
      try {
        const result = await this.generate(rest);
        results.push(result);
        
        // Rate limiting
        await this.sleep(500);
      } catch (error) {
        logger.error(`QwenAIAgent: Failed to generate post ${i + 1}:`, error.message);
      }
    }

    return results;
  }

  async generateThread(options = {}) {
    const {
      topic,
      tweetCount = 5,
      style = 'educational'
    } = options;

    logger.info(`QwenAIAgent: Generating thread with ${tweetCount} tweets about "${topic}"...`);

    const prompt = this.buildThreadPrompt({
      topic,
      tweetCount,
      style
    });

    try {
      const response = await this.callAI(prompt);
      const tweets = this.parseThreadResponse(response);

      return {
        tweets,
        topic,
        style,
        model: this.model,
        generatedAt: new Date().toISOString()
      };
    } catch (error) {
      logger.error('QwenAIAgent: Thread generation failed:', error.message);
      throw error;
    }
  }

  buildPrompt(options) {
    const { topic, style, pattern, includeHashtags, maxHashtags } = options;

    const systemPrompt = `You are a viral X (Twitter) content expert. Create engaging posts that:
- Hook readers in the first line
- Use white space for readability
- Include emotional triggers
- Drive engagement (likes, retweets, replies)
- Stay under 280 characters

Style: ${style}
Pattern: ${pattern}

${this.getPatternGuidance(pattern)}`;

    const userPrompt = `Create a viral X post about: ${topic || 'general tech insights'}

Requirements:
- Maximum 280 characters
- ${style} tone
- Use the ${pattern} pattern
- ${includeHashtags ? `Add ${maxHashtags} relevant hashtags` : 'No hashtags'}
- Include emojis sparingly if appropriate
- Make it shareable and engaging

Output ONLY the tweet text, nothing else.`;

    return [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ];
  }

  buildThreadPrompt(options) {
    const { topic, tweetCount, style } = options;

    const systemPrompt = `You are a viral X thread creator. Create educational threads that:
- Start with a strong hook tweet
- Each tweet flows logically to the next
- Provide genuine value
- End with a call-to-action
- Each tweet under 280 characters

Style: ${style}`;

    const userPrompt = `Create a ${tweetCount}-tweet thread about: ${topic}

Structure:
- Tweet 1: Hook that makes people want to read more
- Tweets 2-${tweetCount - 1}: Valuable content, one idea per tweet
- Tweet ${tweetCount}: Summary + call-to-action

Format: Number each tweet like [1/5], [2/5], etc.

Output ONLY the thread content, nothing else.`;

    return [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ];
  }

  getPatternGuidance(pattern) {
    const patterns = {
      'thread-hook': 'Start with "Just discovered...", "Here's what I learned...", or "Unpopular opinion:"',
      'unpopular-opinion': 'Share a contrarian but reasonable take. Start with "Unpopular opinion:" or "Hot take:"',
      'list-post': 'Use numbered lists. Format: "N lessons/tips/things about X:" followed by numbered points',
      'question-engagement': 'Ask an open-ended question. Encourage discussion. End with "Thoughts?" or "👇"',
      'tutorial': 'Step-by-step format. "How to X:" followed by numbered steps',
      'behind-the-scenes': 'Share process/learning. Use "Here's what goes into..." or "Behind the scenes of..."',
      'lesson-learned': 'Share hard-won wisdom. "The biggest lesson I learned about X:" or "X taught me:"',
      'prediction': 'Make a bold but informed prediction. "In 2025, X will..." or "Mark my words:"'
    };

    return patterns[pattern] || '';
  }

  selectRandomPattern() {
    const index = Math.floor(Math.random() * this.viralPatterns.length);
    return this.viralPatterns[index];
  }

  async callAI(messages) {
    const headers = this.getHeaders();
    const payload = this.buildPayload(messages);

    try {
      const response = await axios.post(this.endpoint, payload, {
        headers,
        timeout: 30000
      });

      return this.extractContent(response.data);
    } catch (error) {
      if (error.response) {
        logger.error(`AI API Error ${error.response.status}:`, error.response.data);
      }
      throw new Error(`AI API call failed: ${error.message}`);
    }
  }

  getHeaders() {
    const headers = {
      'Content-Type': 'application/json'
    };

    if (this.provider === 'openrouter') {
      headers['Authorization'] = `Bearer ${this.apiKey}`
      headers['HTTP-Referer'] = 'https://github.com/x-posting-bot';
      headers['X-Title'] = 'X Posting Bot';
    } else if (this.provider === 'together') {
      headers['Authorization'] = `Bearer ${this.apiKey}`;
    } else if (this.provider === 'direct') {
      headers['Authorization'] = `Bearer ${this.apiKey}`;
      headers['X-DashScope-SSE'] = 'disable';
    }

    return headers;
  }

  buildPayload(messages) {
    if (this.provider === 'direct') {
      return {
        model: this.model,
        input: {
          messages: messages
        },
        parameters: {
          max_tokens: 300,
          temperature: 0.7,
          top_p: 0.9
        }
      };
    }

    return {
      model: this.model,
      messages,
      max_tokens: 300,
      temperature: 0.7,
      top_p: 0.9
    };
  }

  extractContent(responseData) {
    if (this.provider === 'direct') {
      return responseData.output?.text || responseData.output?.choices?.[0]?.message?.content || '';
    }
    return responseData.choices?.[0]?.message?.content || '';
  }

  parseResponse(content) {
    if (!content) return '';

    // Remove any markdown code blocks
    content = content.replace(/```[\s\S]*?```/g, '');
    
    // Remove leading/trailing whitespace
    content = content.trim();
    
    // Remove any prefix like "Here's the tweet:"
    content = content.replace(/^(Here's the tweet:|Tweet:|Here you go:)/i, '').trim();

    return content;
  }

  parseThreadResponse(content) {
    if (!content) return [];

    // Split by tweet markers like [1/5], [2/5], etc.
    const tweetRegex = /\[(\d+)\/(\d+)\]\s*(.+?)(?=\[\d+\/\d+\]|$)/gs;
    const tweets = [];
    let match;

    while ((match = tweetRegex.exec(content)) !== null) {
      tweets.push({
        index: parseInt(match[1]),
        total: parseInt(match[2]),
        content: match[3].trim()
      });
    }

    // If no markers found, try splitting by newlines
    if (tweets.length === 0) {
      const lines = content.split('\n\n').filter(line => line.trim().length > 0);
      lines.forEach((line, index) => {
        tweets.push({
          index: index + 1,
          total: lines.length,
          content: line.trim()
        });
      });
    }

    return tweets;
  }

  validate(content) {
    const maxLength = 280;
    const minLength = 20;

    if (content.length > maxLength) {
      logger.warn(`QwenAIAgent: Content too long (${content.length}/${maxLength})`);
      return false;
    }

    if (content.length < minLength) {
      logger.warn('QwenAIAgent: Content too short');
      return false;
    }

    return true;
  }

  async enhance(content, options = {}) {
    const { addHook = true, improveClarity = true, addCTA = false } = options;

    const enhancements = [];
    if (addHook) enhancements.push('Make the first line more attention-grabbing');
    if (improveClarity) enhancements.push('Improve clarity and readability');
    if (addCTA) enhancements.push('Add a call-to-action at the end');

    const prompt = [
      {
        role: 'system',
        content: 'You are an expert at improving social media content. Make it more engaging while keeping it authentic.'
      },
      {
        role: 'user',
        content: `Improve this X post:\n\n"${content}"\n\nEnhancements: ${enhancements.join(', ')}\n\nKeep it under 280 characters. Output only the improved version.`
      }
    ];

    try {
      const response = await this.callAI(prompt);
      return this.parseResponse(response);
    } catch (error) {
      logger.warn('QwenAIAgent: Enhancement failed, using original');
      return content;
    }
  }

  async score(content) {
    const prompt = [
      {
        role: 'system',
        content: 'You are an expert at predicting viral potential of social media posts. Score from 1-10.'
      },
      {
        role: 'user',
        content: `Score this X post for viral potential (1-10):\n\n"${content}"\n\nConsider: hook strength, emotional resonance, shareability, engagement potential.\n\nOutput ONLY a number from 1-10.`
      }
    ];

    try {
      const response = await this.callAI(prompt);
      const score = parseInt(response.match(/\d+/)?.[0] || '5');
      return Math.min(10, Math.max(1, score));
    } catch (error) {
      logger.warn('QwenAIAgent: Scoring failed');
      return 5;
    }
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async getUsage() {
    // Implement usage tracking if API supports it
    return {
      requestsToday: 0,
      tokensUsed: 0
    };
  }
}
