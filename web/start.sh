#!/bin/bash

# Interactive Zork Explorer - Quick Start Script

echo "🗝️  Interactive Zork Code Explorer"
echo "===================================="
echo ""

# Check if we're in the right directory
if [ ! -f "zork1.zil" ]; then
    echo "❌ Error: Please run this script from the zorkA1 directory"
    echo "   cd /path/to/zorkA1 && ./web/start.sh"
    exit 1
fi

# Check for Python
if command -v python3 &> /dev/null; then
    echo "✓ Found Python 3"
    PYTHON_CMD="python3"
elif command -v python &> /dev/null; then
    echo "✓ Found Python"
    PYTHON_CMD="python"
else
    echo "❌ Python not found. Please install Python 3"
    exit 1
fi

echo ""
echo "🚀 Starting Interactive Zork Explorer..."
echo ""
echo "📂 Web files: $(pwd)/web/"
echo "📜 Source files: $(pwd)/*.zil"
echo "🎮 Game file: $(pwd)/COMPILED/zork1.z3"
echo ""
echo "🌐 Opening in browser: http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo "----------------------------------------"
echo ""

# Change to web directory and start server
cd web

# Try to open browser (works on macOS, Linux, Windows)
sleep 2 && (
    if command -v open &> /dev/null; then
        open http://localhost:8000
    elif command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:8000
    elif command -v start &> /dev/null; then
        start http://localhost:8000
    fi
) &

# Start Python HTTP server
$PYTHON_CMD -m http.server 8000
