#!/bin/bash

# X Posting Bot - Setup Script
# Automates initial configuration

echo "🤖 X Posting Bot Setup"
echo "======================"
echo ""

# Check if .env exists
if [ -f ".env" ]; then
    echo "⚠️  .env file already exists!"
    read -p "Do you want to overwrite it? (y/n): " overwrite
    if [ "$overwrite" != "y" ]; then
        echo "Skipping .env creation..."
        echo ""
    else
        cp .env .env.backup
        echo "✅ Backed up existing .env to .env.backup"
        cp .env.example .env
        echo "✅ Created new .env from template"
        echo ""
    fi
else
    cp .env.example .env
    echo "✅ Created .env from template"
    echo ""
fi

# Interactive setup
echo "📝 Configuration"
echo "----------------"
echo ""

# X API Credentials
echo "Step 1: X (Twitter) API Credentials"
echo "Get these from: https://developer.twitter.com/en/portal/dashboard"
read -p "X API Key: " x_api_key
read -p "X API Secret: " x_api_secret
read -p "X Access Token: " x_access_token
read -p "X Access Secret: " x_access_secret

# Update .env with X credentials
sed -i.bak "s/X_API_KEY=your_api_key_here/X_API_KEY=$x_api_key/" .env
sed -i.bak "s/X_API_SECRET=your_api_secret_here/X_API_SECRET=$x_api_secret/" .env
sed -i.bak "s/X_ACCESS_TOKEN=your_access_token_here/X_ACCESS_TOKEN=$x_access_token/" .env
sed -i.bak "s/X_ACCESS_SECRET=your_access_secret_here/X_ACCESS_SECRET=$x_access_secret/" .env
rm .env.bak 2>/dev/null
echo "✅ X API credentials saved"
echo ""

# Telegram Bot (Optional)
echo "Step 2: Telegram Bot (Optional)"
echo "Get token from @BotFather on Telegram"
read -p "Configure Telegram bot? (y/n): " setup_telegram

if [ "$setup_telegram" = "y" ]; then
    read -p "Telegram Bot Token: " tg_token
    read -p "Telegram Chat ID: " tg_chat_id
    
    sed -i.bak "s/TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here/TELEGRAM_BOT_TOKEN=$tg_token/" .env
    sed -i.bak "s/TELEGRAM_CHAT_ID=your_chat_id_here/TELEGRAM_CHAT_ID=$tg_chat_id/" .env
    rm .env.bak 2>/dev/null
    echo "✅ Telegram bot configured"
else
    echo "⏭️  Skipping Telegram setup (can configure later in .env)"
fi
echo ""

# Qwen AI Configuration
echo "Step 3: Qwen AI Configuration"
echo "Get API key from: https://openrouter.ai/keys (Recommended - Free tier)"
read -p "Configure AI content generation? (y/n): " setup_ai

if [ "$setup_ai" = "y" ]; then
    read -p "API Provider (openrouter/together/direct): " ai_provider
    ai_provider=${ai_provider:-openrouter}
    
    if [ "$ai_provider" = "openrouter" ]; then
        read -p "OpenRouter API Key: " api_key
        sed -i.bak "s/OPENROUTER_API_KEY=sk_or_xxxxx/OPENROUTER_API_KEY=$api_key/" .env
        sed -i.bak "s/AI_PROVIDER=openrouter/AI_PROVIDER=$ai_provider/" .env
    elif [ "$ai_provider" = "together" ]; then
        read -p "Together AI API Key: " api_key
        sed -i.bak "s/TOGETHER_API_KEY=your_together_api_key/TOGETHER_API_KEY=$api_key/" .env
        sed -i.bak "s/AI_PROVIDER=together/AI_PROVIDER=$ai_provider/" .env
    fi
    
    echo "✅ AI configured with provider: $ai_provider"
else
    echo "⏭️  Skipping AI setup (will use template-based generation)"
fi
echo ""

# Bot Configuration
echo "Step 4: Bot Configuration"
read -p "Posts per day (default: 8): " posts_per_day
posts_per_day=${posts_per_day:-8}

read -p "Minimum interval between posts in minutes (default: 60): " interval_min
interval_min=${interval_min:-60}

read -p "Maximum interval between posts in minutes (default: 120): " interval_max
interval_max=${interval_max:-120}

sed -i.bak "s/POST_INTERVAL_MIN=30/POST_INTERVAL_MIN=$interval_min/" .env
sed -i.bak "s/POST_INTERVAL_MAX=120/POST_INTERVAL_MAX=$interval_max/" .env
sed -i.bak "s/MAX_POSTS_PER_DAY=10/MAX_POSTS_PER_DAY=$posts_per_day/" .env
rm .env.bak 2>/dev/null

echo "✅ Bot configuration saved"
echo ""

# Create log directory
mkdir -p data/logs
echo "✅ Created log directory"

# Check for node_modules
if [ ! -d "node_modules" ]; then
    echo ""
    echo "📦 Installing dependencies..."
    npm install
else
    echo "✅ Dependencies already installed"
fi

echo ""
echo "======================"
echo "✅ Setup Complete!"
echo "======================"
echo ""
echo "Next steps:"
echo "1. Review .env file to verify configuration"
echo "2. Run: npm start"
echo "3. Use Telegram commands:"
echo "   /status - Check bot status"
echo "   /generateai - Test AI generation"
echo "   /startbot - Start auto-posting"
echo ""
echo "Documentation:"
echo "- README.md - Full documentation"
echo "- docs/AI_GUIDE.md - AI setup and usage"
echo "- QUICKSTART.md - Quick start guide"
echo ""
