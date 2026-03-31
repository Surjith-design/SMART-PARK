#!/bin/bash

# QUICK START GUIDE - macOS / Linux
# ==================================
# Run: bash SETUP_UNIX.sh
# This script automatically sets up all components

echo "🚀 Air Quality Monitoring System - Setup Guide"
echo "=============================================="
echo ""

# Check Node.js version
echo "✓ Checking Node.js installation..."
NODE_VERSION=$(node --version)
NPM_VERSION=$(npm --version)
echo "  Node.js: $NODE_VERSION"
echo "  npm: $NPM_VERSION"
echo ""

# Check if MongoDB is running (optional)
if command -v mongod &> /dev/null; then
    echo "✓ MongoDB found on system"
    echo ""
fi

# ==================== STEP 1: Backend Setup ====================
echo "STEP 1: Setting up Backend..."
echo "------------------------------"

cd backend
echo "  Installing backend dependencies..."
npm install

echo "  ✓ Backend dependencies installed"
echo ""
echo "  📝 Configure backend .env file:"
echo "     - Copy .env.example to .env"
echo "     - Update MONGODB_URI with your connection string"
echo "     - Save and close"
echo ""

# ==================== STEP 2: Frontend Setup ====================
echo "STEP 2: Setting up Frontend..."
echo "------------------------------"

cd ../frontend
echo "  Installing frontend dependencies..."
npm install

echo "  ✓ Frontend dependencies installed"
echo ""

# ==================== STEP 3: IoT Simulator Setup ====================
echo "STEP 3: Setting up IoT Simulator..."
echo "------------------------------------"

cd ../iot-simulator
echo "  Installing simulator dependencies..."
npm install

echo "  ✓ Simulator dependencies installed"
echo ""

# ==================== Final Instructions ====================
echo "✅ Setup Complete!"
echo "==============================================="
echo ""
echo "📋 Next Steps:"
echo ""
echo "1️⃣  Start Backend (in Terminal 1):"
echo "    cd backend"
echo "    npm run dev"
echo ""
echo "2️⃣  Start Frontend (in Terminal 2):"
echo "    cd frontend"
echo "    npm run dev"
echo ""
echo "3️⃣  Start IoT Simulator (in Terminal 3):"
echo "    cd iot-simulator"
echo "    npm start"
echo ""
echo "4️⃣  Open Dashboard:"
echo "    Browser: http://localhost:5173"
echo ""
echo "📚 Documentation:"
echo "   - Main README: README.md"
echo "   - Backend: backend/README.md"
echo "   - Frontend: frontend/README.md"
echo "   - Simulator: iot-simulator/README.md"
echo ""
echo "🎯 Features:"
echo "   ✓ Real-time air quality monitoring"
echo "   ✓ Live dashboard with charts"
echo "   ✓ Alert system for poor air quality"
echo "   ✓ Historical data tracking"
echo "   ✓ RESTful API"
echo ""
echo "💡 Tips:"
echo "   • Keep .env files secure - never commit to git"
echo "   • Use MongoDB Atlas for cloud database"
echo "   • Deploy backend to Railway or Render"
echo "   • Deploy frontend to Vercel or Netlify"
echo ""
