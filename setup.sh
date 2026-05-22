#!/bin/bash
# Setup script for ITU Dashboard

set -e

echo "🚀 Setting up ITU Dashboard..."

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ Error: npm is not installed. Please install Node.js and npm first."
    exit 1
fi

# Navigate to viewer-app and install dependencies
echo "📦 Installing dependencies in viewer-app..."
cd viewer-app
npm install

echo "✅ Setup complete!"
echo "💡 To run the dashboard locally:"
echo "   cd viewer-app && npm run dev"
