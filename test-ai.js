/**
 * Test AI Generation Script
 * Quick test to verify AI integration works
 */

import { ContentAgent } from './src/agents/content-agent.js';

async function test() {
  console.log('🧪 Testing AI Integration...\n');
  
  const agent = new ContentAgent();
  
  console.log('Configuration:');
  console.log(`  AI Enabled: ${agent.aiEnabled}`);
  console.log(`  Model: ${agent.qwenAI.model}`);
  console.log(`  Provider: ${agent.qwenAI.provider}\n`);
  
  if (!agent.aiEnabled) {
    console.log('⚠️  AI not configured!');
    console.log('Add OPENROUTER_API_KEY to .env to enable AI generation\n');
    console.log('Testing template fallback instead...\n');
  }
  
  try {
    const content = await agent.generate({
      topic: 'AI and automation',
      useAI: agent.aiEnabled,
      style: 'professional'
    });
    
    console.log('✅ Generation successful!\n');
    console.log('Generated content:');
    console.log('─'.repeat(50));
    console.log(content.content);
    console.log('─'.repeat(50));
    console.log(`\nLength: ${content.content.length} chars`);
    console.log(`Pattern: ${content.pattern}`);
    console.log(`Style: ${content.style}`);
    console.log(`Topic: ${content.topic}\n`);
    
    if (agent.aiEnabled) {
      console.log('🎉 AI integration working perfectly!');
    } else {
      console.log('🎉 Template generation working!');
      console.log('💡 Add AI key to enable AI generation');
    }
    
  } catch (error) {
    console.error('❌ Generation failed!');
    console.error(error.message);
    process.exit(1);
  }
}

test();
