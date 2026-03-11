/**
 * Test X API Connection
 * Quick test to verify X API credentials work
 */

import { XPosterAgent } from './src/agents/x-poster-agent.js';

async function test() {
  console.log('🧪 Testing X API Connection...\n');
  
  const agent = new XPosterAgent();
  
  try {
    await agent.initialize();
    const stats = await agent.getStats();
    
    if (stats.authenticated) {
      console.log('✅ X API connected successfully!\n');
      console.log('Account Info:');
      console.log(`  Username: @${stats.username}`);
      console.log(`  Display Name: ${stats.displayName}`);
      console.log(`  Followers: ${stats.followers}`);
      console.log(`  Following: ${stats.following}`);
      console.log('\n🎉 Ready to post!');
    } else {
      console.error('❌ Authentication failed!');
      console.error(stats.error);
      process.exit(1);
    }
    
  } catch (error) {
    console.error('❌ Connection failed!');
    console.error(error.message);
    console.error('\n💡 Check your X API credentials in .env');
    process.exit(1);
  }
}

test();
