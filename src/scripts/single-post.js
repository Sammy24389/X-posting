/**
 * Single Post Script for GitHub Actions
 * Generates one AI-powered post and publishes to X
 */

import { ContentAgent } from '../agents/content-agent.js';
import { XPosterAgent } from '../agents/x-poster-agent.js';
import { TrendingAgent } from '../agents/trending-agent.js';

async function main() {
  console.log('🚀 X Posting Bot - GitHub Actions\n');
  
  const contentAgent = new ContentAgent();
  const xPoster = new XPosterAgent();
  const trendingAgent = new TrendingAgent();
  
  try {
    // Initialize X API
    console.log('📡 Connecting to X API...');
    await xPoster.initialize();
    const stats = await xPoster.getStats();
    console.log(`✅ Connected as @${stats.username}\n`);
    
    // Try to get trending topic
    let topic = null;
    try {
      console.log('🔍 Fetching trending topics...');
      const suggestions = await trendingAgent.getSuggestions(3);
      if (suggestions.length > 0) {
        topic = suggestions[0].topic;
        console.log(`📈 Using trending topic: ${topic}\n`);
      }
    } catch (error) {
      console.log('⚠️  Could not fetch trending, using AI selection\n');
    }
    
    // Generate AI content
    console.log('🤖 Generating AI content...');
    console.log(`   Model: ${contentAgent.qwenAI.model}`);
    console.log(`   Topic: ${topic || 'Auto-selected'}\n`);
    
    const content = await contentAgent.generate({
      topic,
      useAI: true
    });
    
    console.log('📝 Generated content:');
    console.log('─'.repeat(50));
    console.log(content.content);
    console.log('─'.repeat(50));
    console.log(`Length: ${content.content.length} chars`);
    console.log(`Pattern: ${content.pattern}`);
    console.log(`Style: ${content.style}\n`);
    
    // Post to X
    console.log('📤 Posting to X...');
    const result = await xPoster.post(content.content);
    
    if (result.success) {
      console.log('\n✅ SUCCESS!');
      console.log(`   Post ID: ${result.postId}`);
      console.log(`   URL: ${result.url}`);
      console.log('\n🎉 Post published successfully!');
    } else {
      console.error('\n❌ POST FAILED!');
      console.error(`   Error: ${result.error}`);
      process.exit(1);
    }
    
  } catch (error) {
    console.error('\n❌ FATAL ERROR!');
    console.error(error);
    process.exit(1);
  }
}

main();
