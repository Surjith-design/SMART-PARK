# QUICK START GUIDE - Windows PowerShell
# =====================================
# Run this script to quickly setup all components
# This guide uses PowerShell commands

# Prerequisites:
# - Node.js v18+ installed
# - npm v9+ installed  
# - MongoDB running locally or connection string ready

Write-Host "🚀 Air Quality Monitoring System - Setup Guide" -ForegroundColor Cyan
Write-Host "=" * 50 -ForegroundColor Cyan
Write-Host ""

# Check Node.js version
Write-Host "✓ Checking Node.js installation..." -ForegroundColor Green
$nodeVersion = node --version
$npmVersion = npm --version
Write-Host "  Node.js: $nodeVersion" -ForegroundColor Green
Write-Host "  npm: $npmVersion" -ForegroundColor Green
Write-Host ""

# ==================== STEP 1: Backend Setup ====================
Write-Host "STEP 1: Setting up Backend..." -ForegroundColor Yellow
Write-Host "-" * 50 -ForegroundColor Yellow

Set-Location backend
Write-Host "  Installing backend dependencies..." -ForegroundColor Cyan

npm install

Write-Host "  Backend dependencies installed ✓" -ForegroundColor Green
Write-Host ""
Write-Host "  📝 Configure backend .env file:" -ForegroundColor Magenta
Write-Host "     - Copy .env.example to .env" -ForegroundColor White
Write-Host "     - Update MONGODB_URI with your connection string" -ForegroundColor White
Write-Host "     - Save and close" -ForegroundColor White
Write-Host ""

# ==================== STEP 2: Frontend Setup ====================
Write-Host "STEP 2: Setting up Frontend..." -ForegroundColor Yellow
Write-Host "-" * 50 -ForegroundColor Yellow

Set-Location ../frontend
Write-Host "  Installing frontend dependencies..." -ForegroundColor Cyan

npm install

Write-Host "  Frontend dependencies installed ✓" -ForegroundColor Green
Write-Host ""

# ==================== STEP 3: IoT Simulator Setup ====================
Write-Host "STEP 3: Setting up IoT Simulator..." -ForegroundColor Yellow
Write-Host "-" * 50 -ForegroundColor Yellow

Set-Location ../iot-simulator
Write-Host "  Installing simulator dependencies..." -ForegroundColor Cyan

npm install

Write-Host "  Simulator dependencies installed ✓" -ForegroundColor Green
Write-Host ""

# ==================== Final Instructions ====================
Write-Host "✅ Setup Complete!" -ForegroundColor Green
Write-Host "=" * 50 -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1️⃣  Start Backend (in Terminal 1):" -ForegroundColor Cyan
Write-Host "    cd backend" -ForegroundColor White
Write-Host "    npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "2️⃣  Start Frontend (in Terminal 2):" -ForegroundColor Cyan
Write-Host "    cd frontend" -ForegroundColor White
Write-Host "    npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "3️⃣  Start IoT Simulator (in Terminal 3):" -ForegroundColor Cyan
Write-Host "    cd iot-simulator" -ForegroundColor White
Write-Host "    npm start" -ForegroundColor White
Write-Host ""
Write-Host "4️⃣  Open Dashboard:" -ForegroundColor Cyan
Write-Host "    Browser: http://localhost:5173" -ForegroundColor White
Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Yellow
Write-Host "   - Main README: README.md" -ForegroundColor White
Write-Host "   - Backend: backend/README.md" -ForegroundColor White
Write-Host "   - Frontend: frontend/README.md" -ForegroundColor White
Write-Host "   - Simulator: iot-simulator/README.md" -ForegroundColor White
Write-Host ""
Write-Host "🎯 Features:" -ForegroundColor Green
Write-Host "   ✓ Real-time air quality monitoring" -ForegroundColor Green
Write-Host "   ✓ Live dashboard with charts" -ForegroundColor Green
Write-Host "   ✓ Alert system for poor air quality" -ForegroundColor Green
Write-Host "   ✓ Historical data tracking" -ForegroundColor Green
Write-Host "   ✓ RESTful API" -ForegroundColor Green
Write-Host ""
Write-Host "💡 Tips:" -ForegroundColor Cyan
Write-Host "   • Keep .env files secure - never commit to git" -ForegroundColor White
Write-Host "   • Use MongoDB Atlas for cloud database" -ForegroundColor White
Write-Host "   • Deploy backend to Railway or Render" -ForegroundColor White
Write-Host "   • Deploy frontend to Vercel or Netlify" -ForegroundColor White
Write-Host ""
