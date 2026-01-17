#!/bin/bash
# Firebase Credentials Setup Script
# This script helps you set up Firebase credentials for NestJS backend

echo "🔑 Firebase Credentials Setup"
echo "=============================="
echo ""

# Check if .env file exists
if [ -f .env ]; then
    echo "✅ .env file found"
else
    echo "❌ .env file not found. Creating from .env.example..."
    cp .env.example .env
fi

echo ""
echo "📋 To complete setup:"
echo ""
echo "1. Go to Firebase Console: https://console.firebase.google.com/"
echo "2. Select project: 'projects-39a99'"
echo "3. Click Settings (⚙️) → Project Settings"
echo "4. Go to 'Service Accounts' tab"
echo "5. Click 'Generate New Private Key'"
echo "6. Open the downloaded JSON file"
echo ""
echo "7. Copy these values into .env:"
echo "   - project_id → FIREBASE_PROJECT_ID"
echo "   - private_key → FIREBASE_PRIVATE_KEY"
echo "   - client_email → FIREBASE_CLIENT_EMAIL"
echo ""
echo "8. Save .env file"
echo "9. Run: npx ts-node src/main.ts"
echo ""
echo "📚 For detailed help: See FIREBASE_SETUP.md"
