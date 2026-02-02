#!/bin/bash

# Mannava Consultancy - Fix & Deploy Script
# Run this script to fix permission issues and build the project

set -e

echo "🔧 Mannava Consultancy Fix & Deploy Tool"
echo "========================================"

echo "Step 1: Fixing File Permissions..."
echo "Please enter your password if prompted."
# Fix npm cache permissions
sudo chown -R $(whoami) ~/.npm
# Fix project permissions
sudo chown -R $(whoami) .

echo "✅ Permissions Fixed."

echo "Step 2: Re-installing Dependencies..."
rm -rf node_modules package-lock.json
npm install

echo "✅ Dependencies Installed."

echo "Step 3: Building Production Application..."
npm run build

echo "✅ Build Successful!"

echo "Step 4: Running Deployment Checks..."
./deploy.sh

echo "🎉 All Systems Go! The application is production ready."
