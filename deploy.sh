#!/bin/bash

# Aristide Visuals - Quick Deployment Script
# This script helps deploy your website to Vercel

echo "🎨 Aristide Visuals - Deployment Script"
echo "========================================"

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found"
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
    echo "❌ index.html not found. Please run this script from the project root directory."
    exit 1
fi

echo "✅ Project files found"

# Check if assets folder exists
if [ -d "assets" ]; then
    asset_count=$(ls assets/*.{jpg,jpeg,png,gif,webp,svg} 2>/dev/null | wc -l)
    echo "📁 Assets folder found with $asset_count images"
else
    echo "⚠️  Assets folder not found. Create it and add your images."
fi

echo ""
echo "🚀 Starting deployment..."

# Deploy to Vercel
vercel

echo ""
echo "✅ Deployment complete!"
echo "📋 Next steps:"
echo "1. Copy the provided URL"
echo "2. Test the website"
echo "3. Share the URL with your client"
echo ""
echo "📞 Support: +221 788742619"