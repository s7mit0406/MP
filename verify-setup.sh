#!/bin/bash

# LiveCode Setup Verification Script
# Run this to verify your system is ready

echo "🔍 LiveCode Setup Verification"
echo "=============================="
echo ""

# Check Node.js
echo "📦 Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo "✅ Node.js installed: $NODE_VERSION"
else
    echo "❌ Node.js not found. Download from https://nodejs.org/"
    exit 1
fi

# Check npm
echo ""
echo "📦 Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo "✅ npm installed: $NPM_VERSION"
else
    echo "❌ npm not found"
    exit 1
fi

# Check if in correct directory
echo ""
echo "📁 Checking directory..."
if [ -f "package.json" ]; then
    echo "✅ Found package.json"
else
    echo "❌ package.json not found. Make sure you're in the 'pro' directory"
    exit 1
fi

# Check dependencies
echo ""
echo "📚 Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "✅ node_modules found"
else
    echo "⚠️  node_modules not found. Run: npm install"
fi

# Check required files
echo ""
echo "📄 Checking files..."
REQUIRED_FILES=("server.js" "index.html" "workspace.html" "script.js" "style.css")
for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ $file missing"
    fi
done

# Check port availability
echo ""
echo "🔌 Checking port 3000..."
if nc -z localhost 3000 2>/dev/null; then
    echo "⚠️  Port 3000 is in use. Stop current process or use different port."
else
    echo "✅ Port 3000 is available"
fi

echo ""
echo "=============================="
echo "✅ Verification complete!"
echo ""
echo "🚀 To start, run:"
echo "   npm install"
echo "   npm start"
echo ""
echo "📖 Then open: http://localhost:3000"
echo ""
