#!/bin/bash

# Mannava Consultancy - Production Setup Script
# This script automates the final steps for a 100% complete production system.

echo "🚀 Starting Production Setup for Mannava Consultancy..."

# 1. Install Dependencies
echo "📦 Installing project dependencies..."
npm install --force

# 2. Database Migration
echo "🗄️ Setting up database..."
if command -v supabase &> /dev/null
then
    echo "Linking Supabase..."
    supabase link --project-ref xjqkvuzcbyzxmqmzgiqc
    echo "Pushing migrations..."
    supabase db push
else
    echo "⚠️ Supabase CLI not found. Please install it with 'npm install -g supabase' to sync the database."
fi

# 3. Edge Functions
echo "🔧 Deploying Edge Functions..."
if command -v supabase &> /dev/null
then
    supabase functions deploy send-notification-email
else
    echo "⚠️ Skipping edge functions deployment (CLI missing)."
fi

# 4. Build System
echo "🏗️ Building production bundle..."
npm run build

# 5. Local AI (Ollama) Setup Hint
echo "🤖 AI Engine Check..."
if command -v ollama &> /dev/null
then
    echo "Pulling Llama 3 for local AI..."
    ollama pull llama3
else
    echo "💡 For local AI, install Ollama from https://ollama.com and run 'ollama pull llama3'"
fi

echo "✅ Setup Complete! You can now run 'npm run preview' to see the production build."
echo "🔗 AI Assistant available at: /ai"
echo "📊 Admin Dashboard available at: /admin"
