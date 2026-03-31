# 📋 QUICK REFERENCE CARD

## 🚀 START ALL SERVICES (3 Terminals)

### Terminal 1: Backend API
```bash
cd backend
npm run dev
# Runs on: http://localhost:5000
# Health: http://localhost:5000/health
```

### Terminal 2: Frontend Dashboard
```bash
cd frontend
npm run dev
# Opens on: http://localhost:5173
```

### Terminal 3: IoT Simulator
```bash
cd iot-simulator
npm start
# Sends data every 5 seconds to backend
```

---

## 🌐 URLS

| Service | URL | Purpose |
|---------|-----|---------|
| Dashboard | http://localhost:5173 | Main UI |
| Backend API | http://localhost:5000/api | API endpoints |
| Health Check | http://localhost:5000/health | API status |
| Vite HMR | http://localhost:5173 | Hot reload |

---

## 📡 API ENDPOINTS

```bash
# Health Check
GET /health

# Sensor Endpoints
POST /api/sensor-data              # Send sensor data
GET  /api/data                      # Get historical data
GET  /api/data/latest               # Get latest reading
GET  /api/data/stats                # Get statistics
GET  /api/alerts                    # Get alerts
```

---

## 🧪 TESTING WITH CURL

```bash
# Send test data
curl -X POST http://localhost:5000/api/sensor-data \
  -H "Content-Type: application/json" \
  -d '{"gasPPM": 75, "temperature": 22, "humidity": 55}'

# Get latest
curl http://localhost:5000/api/data/latest

# Get last 24 hours
curl "http://localhost:5000/api/data?hours=24&limit=100"

# Get stats
curl "http://localhost:5000/api/data/stats?hours=24"

# Get alerts
curl "http://localhost:5000/api/alerts"
```

---

## 🛠️ COMMON COMMANDS

### Backend
```bash
cd backend

npm install                # Install dependencies
npm run dev               # Start with auto-reload
npm start                 # Start production
npm test                  # Run tests (add test suite)
```

### Frontend
```bash
cd frontend

npm install               # Install dependencies
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Lint code (optional)
```

### Simulator
```bash
cd iot-simulator

npm install              # Install dependencies
npm start               # Run simulator
# Press Ctrl+C to stop
```

---

## 📁 KEY FILES

### Backend
- `backend/src/server.js` - Main server entry
- `backend/.env` - Environment config
- `backend/src/controllers/sensorController.js` - Business logic
- `backend/src/utils/aqi.js` - AQI calculations

### Frontend
- `frontend/src/main.jsx` - React entry
- `frontend/src/pages/Dashboard.jsx` - Main page
- `frontend/src/services/api.js` - API client
- `frontend/vite.config.js` - Vite config

### Simulator
- `iot-simulator/simulator.js` - Main simulator

---

## 🔐 ENVIRONMENT VARIABLES

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/airquality
NODE_ENV=development
AQI_ALERT_THRESHOLD=150
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

### Simulator (.env)
```env
BACKEND_URL=http://localhost:5000/api
SEND_INTERVAL=5000
SENSOR_DATA_VARIATION=true
```

---

## 🗄️ DATABASE

### Local MongoDB
```bash
# Windows
NET START MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### MongoDB Commands
```bash
# Connect to local database
mongo

# Select database
use airquality

# View collections
show collections

# View data
db.sensordatas.find().limit(5)

# Count documents
db.sensordatas.countDocuments()

# Delete old data
db.sensordatas.deleteMany({ timestamp: { $lt: new Date(Date.now() - 30*24*60*60*1000) } })
```

---

## 📊 SAMPLE DATA STRUCTURE

### Request (POST /api/sensor-data)
```json
{
  "gasPPM": 75.5,
  "temperature": 22.3,
  "humidity": 55.2
}
```

### Response
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "aqi": 85,
    "temperature": 22.3,
    "humidity": 55.2,
    "gasPPM": 75.5,
    "alertTriggered": false,
    "timestamp": "2024-03-31T10:30:00.000Z",
    "classification": {
      "status": "Moderate",
      "color": "yellow",
      "risk": "Acceptable for most"
    }
  }
}
```

---

## 🎨 AQI CLASSIFICATIONS

| AQI Score | Status | Color | Meaning |
|-----------|--------|-------|---------|
| 0-50 | Good | Green | Safe |
| 51-100 | Moderate | Yellow | Acceptable |
| 101-150 | Unhealthy for SG | Orange | Groups at risk |
| 151-200 | Unhealthy | Red | Everyone affected |
| 201+ | Very Unhealthy | Dark Red | Emergency |

---

## 💾 FILE STRUCTURE

```
smart park/
├── backend/
│   ├── src/
│   │   ├── server.js
│   │   ├── controllers/sensorController.js
│   │   ├── models/SensorData.js
│   │   ├── routes/sensorRoutes.js
│   │   ├── utils/(aqi.js, validation.js)
│   │   └── middleware/errorHandler.js
│   ├── package.json
│   ├── .env
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── components/
│   │   ├── pages/Dashboard.jsx
│   │   ├── services/api.js
│   │   └── styles/
│   ├── package.json
│   └── README.md
├── iot-simulator/
│   ├── simulator.js
│   ├── package.json
│   └── README.md
└── README.md
```

---

## 🐛 TROUBLESHOOTING

### Backend won't start
```bash
# Check if port 5000 is in use
lsof -i :5000        # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process
kill -9 <PID>
```

### MongoDB connection error
```bash
# Verify MongoDB is running
mongo

# Check connection string in .env
MONGODB_URI=mongodb://localhost:27017/airquality
```

### Frontend not connecting to backend
```bash
# Check API URL in .env
VITE_API_URL=http://localhost:5000/api

# Check CORS in backend middleware
```

### Simulator connection refused
```bash
# Make sure backend is running first
# Check BACKEND_URL in iot-simulator/.env
BACKEND_URL=http://localhost:5000/api
```

---

## 📈 MONITORING

### Check All Services
```bash
# Backend health
curl http://localhost:5000/health

# Frontend (open browser)
http://localhost:5173

# Simulator output
# Watch console for ✓ success messages
```

---

## 🚀 DEPLOYMENT CHECKLIST

- [ ] Update `.env` with production values
- [ ] Set production NODE_ENV
- [ ] Update MONGODB_URI to Atlas
- [ ] Set FRONTEND_URL to production domain
- [ ] Build frontend: `npm run build`
- [ ] Test production build locally
- [ ] Deploy backend to Railway/Render
- [ ] Deploy frontend to Vercel/Netlify
- [ ] Test all API endpoints
- [ ] Monitor logs and errors

---

## 📞 PROJECT STRUCTURE

```
Documentation
├── README.md (Main)
├── backend/README.md
├── frontend/README.md
├── iot-simulator/README.md
├── PROJECT_SUMMARY.md
└── QUICK_REFERENCE.md (this file)

Setup Guides
├── SETUP_WINDOWS.ps1
└── SETUP_UNIX.sh
```

---

## 💡 TIPS

1. **Keep terminals organized** - Use labels or separate windows
2. **Monitor console** - Watch for errors in all 3 services
3. **Test via browser** - Dashboard is the best testing ground
4. **Use developer tools** - Send test data from dashboard
5. **Check logs** - Backend console shows all requests
6. **Customize simulator** - Edit patterns in simulator.js

---

## 🎯 TESTING WORKFLOW

1. ✅ Start backend: `npm run dev`
2. ✅ Wait for "Server running" message
3. ✅ Start frontend: `npm run dev`
4. ✅ Open browser: http://localhost:5173
5. ✅ Start simulator: `npm start`
6. ✅ Watch data flow to dashboard
7. ✅ Check backend console for requests
8. ✅ Send test data from developer tools

---

**Version**: 1.0.0  
**Last Updated**: March 2026  
**Status**: Ready for Production ✅
