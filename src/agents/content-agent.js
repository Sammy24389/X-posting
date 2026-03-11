/**
 * Content Generation Agent (AI-Powered)
 * Generates engaging X posts using Qwen AI with template fallback
 */

import { logger } from '../utils/logger.js';
import { QwenAIAgent } from './qwen-ai-agent.js';

export class ContentAgent {
  constructor() {
    this.qwenAI = new QwenAIAgent();
    this.topics = [];
    this.generatedCount = 0;
    this.aiEnabled = !!process.env.QWEN_API_KEY || !!process.env.OPENROUTER_API_KEY;
    
    if (this.aiEnabled) {
      logger.info('ContentAgent: AI generation enabled with Qwen');
    } else {
      logger.info('ContentAgent: AI not configured, using template fallback');
    }
  }

  async generate(options = {}) {
    const {
      topic = null,
      style = process.env.CONTENT_STYLE || 'professional',
      includeHashtags = process.env.INCLUDE_HASHTAGS === 'true',
      maxHashtags = parseInt(process.env.MAX_HASHTAGS) || 3,
      useAI = this.aiEnabled,
      pattern = null
    } = options;

    logger.info(`ContentAgent: Generating content (AI: ${useAI ? 'Yes' : 'No'})...`);

    try {
      let result;

      if (useAI && this.aiEnabled) {
        // Try AI generation first
        try {
          result = await this.qwenAI.generate({
            topic,
            style,
            includeHashtags,
            maxHashtags,
            pattern
          });
        } catch (aiError) {
          logger.warn('ContentAgent: AI generation failed, falling back to templates');
          result = await this.generateWithTemplates(topic, style, includeHashtags, maxHashtags);
        }
      } else {
        // Use template-based generation
        result = await this.generateWithTemplates(topic, style, includeHashtags, maxHashtags);
      }

      // Add hashtags if enabled and not already included
      if (includeHashtags && !result.content.includes('#')) {
        result.content = this.addHashtags(result.content, result.topic, maxHashtags);
      }

      // Validate content
      if (!this.validate(result)) {
        throw new Error('Generated content failed validation');
      }

      this.generatedCount++;
      logger.info(`ContentAgent: Generated ${this.generatedCount} posts`);

      return result;

    } catch (error) {
      logger.error('ContentAgent: Generation failed:', error);
      throw error;
    }
  }

  async generateWithTemplates(topic, style, includeHashtags, maxHashtags) {
    const selectedTopic = topic || await this.selectTopic();
    const post = await this.createPost(selectedTopic, style);

    return {
      content: post.content,
      topic: selectedTopic,
      style,
      pattern: 'template',
      generatedAt: new Date().toISOString()
    };
  }

  async generateMultiple(options = {}) {
    const { count = 5, ...rest } = options;

    if (this.aiEnabled) {
      return await this.qwenAI.generateMultiple({ count, ...rest });
    }

    // Fallback to template generation
    const results = [];
    for (let i = 0; i < count; i++) {
      try {
        const result = await this.generate(rest);
        results.push(result);
      } catch (error) {
        logger.error(`ContentAgent: Failed to generate post ${i + 1}`);
      }
    }
    return results;
  }

  async generateThread(options = {}) {
    if (!this.aiEnabled) {
      throw new Error('AI required for thread generation');
    }

    return await this.qwenAI.generateThread(options);
  }

  async enhance(content) {
    if (!this.aiEnabled) {
      return content;
    }

    return await this.qwenAI.enhance(content);
  }

  async score(content) {
    if (!this.aiEnabled) {
      return 5; // Default score
    }

    return await this.qwenAI.score(content);
  }

  async selectTopic() {
    // Enhanced topic selection with AI suggestions if available
    const defaultTopics = [
      'tech insights',
      'productivity tips',
      'industry trends',
      'lessons learned',
      'quick tutorial',
      'thought leadership',
      'behind the scenes',
      'question for audience',
      'AI and automation',
      'developer tips',
      'startup lessons',
      'coding best practices'
    ];

    const randomIndex = Math.floor(Math.random() * defaultTopics.length);
    return defaultTopics[randomIndex];
  }

  async createPost(topic, style) {
    const templates = this.getTemplatesForStyle(style);
    const template = templates[Math.floor(Math.random() * templates.length)];

    const content = this.fillTemplate(template, topic);

    return {
      content,
      topic,
      style,
      length: content.length
    };
  }

  getTemplatesForStyle(style) {
    const templates = {
      professional: [
        "Just discovered something fascinating about {topic}. Here's what I learned:\n\n🧵 Thread below 👇",
        "Unpopular opinion: {topic} is overrated. Here's why...\n\nChange my mind.",
        "The biggest mistake I see in {topic}:\n\nYou're overcomplicating it.\n\nStart simple. Scale later.",
        "3 lessons from working on {topic}:\n\n1. Consistency beats intensity\n2. Feedback > assumptions\n3. Ship early, iterate often",
        "If you're struggling with {topic}, read this:\n\n[Share actionable insight]\n\nBookmark for later 📌"
      ],
      casual: [
        "Okay but why is {topic} so hard? 😅\n\nAnyone else relate?",
        "Hot take: {topic} is actually fun once you get past the initial learning curve",
        "Me trying to understand {topic} be like... 🤔\n\n[relatable content]",
        "PSA: Stop overthinking {topic}. Just start.",
        "That moment when {topic} finally clicks 💡\n\n*chef's kiss*"
      ],
      educational: [
        "Quick tutorial on {topic}:\n\nStep 1: [First action]\nStep 2: [Second action]\nStep 3: [Third action]\n\nDone! 🎉",
        "ELI5: {topic}\n\n[Simple explanation]\n\nQuestions? Drop them below 👇",
        "The complete guide to {topic} (in 5 tweets):\n\n🧵👇",
        "{topic} cheat sheet:\n\n✅ Do this\n❌ Not that\n\nSave this thread!",
        "Common {topic} mistakes and how to fix them:\n\nMistake → Fix\n\nThread 🧵"
      ],
      engagement: [
        "Question for everyone working on {topic}:\n\nWhat's your biggest challenge right now?\n\nLet's help each other out 👇",
        "Poll: What's your preferred approach to {topic}?\n\nA) Option 1\nB) Option 2\nC) Option 3\nD) Other (comment)",
        "Unpopular opinion about {topic}:\n\n[Controversial but reasonable take]\n\nThoughts?",
        "What's one thing you wish you knew earlier about {topic}?\n\nI'll start: [share insight]\n\nYour turn 👇",
        "Tag someone who's amazing at {topic} 🏆\n\nLet's give credit where it's due!"
      ]
    };

    return templates[style] || templates.professional;
  }

  fillTemplate(template, topic) {
    return template.replace(/{topic}/g, topic);
  }

  addHashtags(content, topic, maxCount) {
    const hashtagMap = {
      'tech insights': ['#Tech', '#Innovation', '#Technology'],
      'productivity tips': ['#Productivity', '#TimeManagement', '#Growth'],
      'industry trends': ['#Trends', '#Industry', '#Future'],
      'lessons learned': ['#Lessons', '#Learning', '#Growth'],
      'quick tutorial': ['#Tutorial', '#HowTo', '#Learn'],
      'thought leadership': ['#Leadership', '#ThoughtLeader', '#Insights'],
      'behind the scenes': ['#BTS', '#BehindTheScenes', '#Process'],
      'question for audience': ['#Community', '#Discussion', '#Question'],
      'AI and automation': ['#AI', '#Automation', '#MachineLearning'],
      'developer tips': ['#DevTips', '#Coding', '#Programming'],
      'startup lessons': ['#Startup', '#Entrepreneur', '#Business'],
      'coding best practices': ['#CleanCode', '#DevTips', '#Programming']
    };

    const hashtags = hashtagMap[topic] || ['#Content', '#Share', '#Post'];
    const selectedHashtags = hashtags.slice(0, maxCount);

    return `${content}\n\n${selectedHashtags.join(' ')}`;
  }

  validate(post) {
    const maxLength = 280;

    if (post.content.length > maxLength) {
      logger.warn(`ContentAgent: Post too long (${post.content.length}/${maxLength})`);
      return false;
    }

    if (post.content.length < 10) {
      logger.warn('ContentAgent: Post too short');
      return false;
    }

    return true;
  }

  getStats() {
    return {
      generatedCount: this.generatedCount,
      aiEnabled: this.aiEnabled,
      model: this.qwenAI.model
    };
  }
}
