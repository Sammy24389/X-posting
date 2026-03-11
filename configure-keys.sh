#!/bin/bash

# Quick API Key Setup Helper
# Run this after getting your API keys

echo "🔑 X Posting Bot - API Key Setup"
echo "================================="
echo ""

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo "✅ .env created"
    echo ""
fi

echo "📝 Enter your API keys below"
echo "----------------------------"
echo ""

# X API Credentials
echo "1️⃣  X (Twitter) API Credentials"
echo "   Get from: https://developer.twitter.com/en/portal/dashboard"
echo ""

read -p "   X API Key: " x_api_key
read -p "   X API Secret: " x_api_secret
read -p "   X Access Token: " x_access_token
read -p "   X Access Secret: " x_access_secret

# Update .env
sed -i "s/X_API_KEY=your_api_key_here/X_API_KEY=$x_api_key/" .env
sed -i "s/X_API_SECRET=your_api_secret_here/X_API_SECRET=$x_api_secret/" .env
sed -i "s/X_ACCESS_TOKEN=your_access_token_here/X_ACCESS_TOKEN=$x_access_token/" .env
sed -i "s/X_ACCESS_SECRET=your_access_secret_here/X_ACCESS_SECRET=$x_access_secret/" .env

echo "✅ X API credentials saved"
echo ""

# OpenRouter API Key
echo "2️⃣  OpenRouter API Key (FREE AI)"
echo "   Get from: https://openrouter.ai/keys"
echo ""

read -p "   OpenRouter API Key: " openrouter_key

sed -i "s/OPENROUTER_API_KEY=sk_or_xxxxx/OPENROUTER_API_KEY=$openrouter_key/" .env

echo "✅ OpenRouter API key saved"
echo ""

# Telegram (Optional)
echo "3️⃣  Telegram Bot (OPTIONAL)"
echo "   Skip if you don't want Telegram control"
echo ""

read -p "   Configure Telegram? (y/n): " setup_tg

if [ "$setup_tg" = "y" ]; then
    read -p "   Telegram Bot Token: " tg_token
    read -p "   Telegram Chat ID: " tg_chat_id
    
    sed -i "s/TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here/TELEGRAM_BOT_TOKEN=$tg_token/" .env
    sed -i "s/TELEGRAM_CHAT_ID=your_chat_id_here/TELEGRAM_CHAT_ID=$tg_chat_id/" .env
    
    echo "✅ Telegram configured"
else
    echo "⏭️  Skipping Telegram"
fi

echo ""
echo "=============================="
echo "✅ Configuration Complete!"
echo "=============================="
echo ""

# Test configuration
echo "🧪 Testing configuration..."
echo ""

# Check if all required keys are present
missing_keys=()

if ! grep -q "X_API_KEY=sk" .env && ! grep -q "X_API_KEY=key" .env; then
    if grep -q "X_API_KEY=your_" .env || grep -q "X_API_KEY=$" .env; then
        missing_keys+=("X_API_KEY")
    fi
fi

if [ ${#missing_keys[@]} -eq 0 ]; then
    echo "✅ All required keys configured!"
    echo ""
    echo "Next steps:"
    echo "1. Test AI generation: node test-ai.js"
    echo "2. Test X API: node test-x.js"
    echo "3. Start bot: npm start"
    echo ""
    echo "For GitHub Actions:"
    echo "Add these secrets to your GitHub repo:"
    echo "  - X_API_KEY"
    echo "  - X_API_SECRET"
    echo "  - X_ACCESS_TOKEN"
    echo "  - X_ACCESS_SECRET"
    echo "  - OPENROUTER_API_KEY"
else
    echo "⚠️  Missing keys: ${missing_keys[@]}"
    echo "Please run this script again or edit .env manually"
fi

echo ""
