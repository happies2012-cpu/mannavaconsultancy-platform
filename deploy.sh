#!/bin/bash

# Mannava Consultancy Deployment Script
# This script helps deploy the application to production

set -e

echo "🚀 Mannava Consultancy Deployment Script"
echo "================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_info() {
    echo -e "${YELLOW}ℹ $1${NC}"
}

# Check if .env file exists
if [ ! -f .env ]; then
    print_error ".env file not found!"
    echo "Please create a .env file with the following variables:"
    echo "VITE_SUPABASE_PROJECT_ID=your_project_id"
    echo "VITE_SUPABASE_PUBLISHABLE_KEY=your_key"
    echo "VITE_SUPABASE_URL=your_url"
    exit 1
fi

print_success ".env file found"

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    print_error "Node.js version must be 18 or higher"
    exit 1
fi

print_success "Node.js version check passed"

# Install dependencies
print_info "Installing dependencies..."
if npm install; then
    print_success "Dependencies installed"
else
    print_error "Failed to install dependencies"
    print_info "Try running: sudo chown -R \$(whoami) ."
    exit 1
fi

# Run linter
print_info "Running linter..."
if npm run lint; then
    print_success "Linting passed"
else
    print_error "Linting failed - please fix errors before deploying"
    exit 1
fi

# Build the project
print_info "Building for production..."
if npm run build; then
    print_success "Build completed successfully"
else
    print_error "Build failed"
    exit 1
fi

# Check if Supabase CLI is installed
if command -v supabase &> /dev/null; then
    print_success "Supabase CLI found"
    
    read -p "Do you want to push database migrations? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        print_info "Pushing database migrations..."
        if supabase db push; then
            print_success "Migrations pushed successfully"
        else
            print_error "Failed to push migrations"
        fi
    fi
    
    read -p "Do you want to deploy edge functions? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        print_info "Deploying edge functions..."
        if supabase functions deploy send-notification-email; then
            print_success "Edge functions deployed"
        else
            print_error "Failed to deploy edge functions"
        fi
    fi
else
    print_info "Supabase CLI not found - skipping database and function deployment"
    print_info "Install with: npm install -g supabase"
fi

echo ""
echo "================================"
print_success "Deployment preparation complete!"
echo ""
echo "Next steps:"
echo "1. Test the build: npm run preview"
echo "2. Deploy to your hosting platform (Vercel, Netlify, etc.)"
echo "3. Configure environment variables on your hosting platform"
echo "4. Set up custom domain and SSL"
echo ""
print_info "Build output is in the 'dist' directory"
echo "================================"
