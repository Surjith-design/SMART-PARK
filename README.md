# 🌍 IoT-Based Real-Time Air Quality Monitoring System

A complete, production-level system for monitoring air quality in real-time using IoT sensors (ESP32, MQ135, DHT11) with a modern web dashboard, REST API, and comprehensive analytics.

![Status](https://img.shields.io/badge/status-production%20ready-green)
![License](https://img.shields.io/badge/license-ISC-blue)
![Node](https://img.shields.io/badge/node-v18+-green)

## 📋 Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [API Documentation](#api-documentation)
- [Usage Guide](#usage-guide)
- [Deployment](#deployment)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

### Core Features
- **Real-Time Data Collection**: Collect air quality, temperature, and humidity data every 5 seconds
- **Live Dashboard**: Modern, responsive web interface with live data updates
- **AQI Classification**: Automatic classification (Good, Moderate, Unhealthy, Very Unhealthy)
- **Alert System**: Automatic alerts when air quality exceeds safe thresholds
- **Historical Analytics**: View trends over 24 hours with interactive charts
- **Statistical Analysis**: Real-time calculations of min, max, average values

### Advanced Features
- **Trend Prediction**: Simple trend analysis (increasing/decreasing air quality)
- **Database Persistence**: MongoDB for reliable data storage
- **Responsive Design**: Mobile-friendly dashboard (works on all devices)
- **IoT Simulation**: Built-in simulator for testing without hardware
- **RESTful API**: Complete API for third-party integrations
- **Error Handling**: Comprehensive error handling and logging
- **CORS Support**: Cross-origin requests enabled for frontend integration

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   ESP32 / IoT Simulator                      │
│        (MQ135 Gas Sensor, DHT11 Temp/Humidity)              │
└───────────────────────┬───────────────────────────────────────┘
                        │ HTTP POST (JSON)
                        ▼
┌─────────────────────────────────────────────────────────────┐
│                    Backend API Server                        │
│              (Node.js + Express + MongoDB)                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Routes: /sensor-data, /data, /data/latest, /alerts  │   │
│  │  Logic: Validation, AQI Calculation, Alert Checks    │   │
│  │  Database: MongoDB Collection (SensorData)           │   │
│  └──────────────────────────────────────────────────────┘   │
└───────────┬──────────────────────────────┬───────────────────┘
            │ HTTP GET (JSON)               │ Health Check
            ▼                               ▼
┌─────────────────────────────────────────────────────────────┐
│               Frontend React Dashboard                       │
│         (Vite + React + Recharts + Axios)                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Pages: Dashboard with Real-time Data               │   │
│  │  Components: DataCard, AlertBox, Charts             │   │
│  │  Services: API Client with Auto-refresh (5s)        │   │
│  │  UI: Modern, Responsive, Animated                   │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js v18+
- **Framework**: Express.js 4.18
- **Database**: MongoDB 5.0+
- **Validation**: express-validator 7.0
- **CORS**: cors 2.8

### Frontend
- **Framework**: React 18.2
- **Build Tool**: Vite 5.0
- **HTTP Client**: Axios 1.5
- **Charts**: Recharts 2.8
- **Styling**: CSS3 with CSS Variables

### IoT Simulator
- **Language**: Node.js
- **HTTP Client**: Axios 1.5

### Deployment Ready
- **Backend**: Railway, Render, Heroku
- **Frontend**: Vercel, Netlify
- **Database**: MongoDB Atlas (Cloud)

---

## 📁 Project Structure

```
smart park/
├── backend/                          # Express API Server
│   ├── src/
│   │   ├── server.js                # Main server entry point
│   │   ├── controllers/
│   │   │   └── sensorController.js  # Business logic for sensor data
│   │   ├── models/
│   │   │   └── SensorData.js        # MongoDB schema and model
│   │   ├── routes/
│   │   │   └── sensorRoutes.js      # API route definitions
│   │   ├── utils/
│   │   │   ├── aqi.js               # AQI calculation logic
│   │   │   └── validation.js        # Data validation utilities
│   │   └── middleware/
│   │       └── errorHandler.js      # Error handling middleware
│   ├── package.json                 # Dependencies
│   ├── .env                         # Environment variables (local)
│   ├── .env.example                 # Environment template
│   └── README.md                    # Backend specific docs
│
├── frontend/                        # React Vite Dashboard
│   ├── src/
│   │   ├── main.jsx                # React entry point
│   │   ├── App.jsx                 # Root component
│   │   ├── components/
│   │   │   ├── DataCard.jsx        # Metric display card
│   │   │   ├── AlertBox.jsx        # Alert status display
│   │   │   └── Chart.jsx           # Chart components
│   │   ├── pages/
│   │   │   └── Dashboard.jsx       # Main dashboard page
│   │   ├── services/
│   │   │   └── api.js              # API client/service
│   │   └── styles/
│   │       ├── App.css             # Global styles
│   │       ├── Dashboard.css       # Dashboard page styles
│   │       ├── DataCard.css        # DataCard component styles
│   │       ├── AlertBox.css        # AlertBox component styles
│   │       └── Chart.css           # Chart component styles
│   ├── index.html                  # HTML template
│   ├── vite.config.js              # Vite configuration
│   ├── package.json                # Dependencies
│   └── .env.example                # Environment template
│
├── iot-simulator/                  # IoT Sensor Simulator
│   ├── simulator.js                # Main simulator script
│   ├── package.json                # Dependencies
│   ├── .env                        # Environment variables
│   └── README.md                   # Simulator documentation
│
└── README.md                       # This file
```

---

## 📋 Prerequisites

### Requirements
- **Node.js**: v18.0.0 or higher ([Download](https://nodejs.org/))
- **npm**: v9.0.0 or higher (included with Node.js)
- **MongoDB**: v5.0 or higher (local or cloud)
  - **Option 1**: Install locally ([Download](https://www.mongodb.com/try/download/community))
  - **Option 2**: Use MongoDB Atlas (Cloud) - Free tier: [Sign up](https://www.mongodb.com/cloud/atlas)

### Optional Hardware
- **ESP32 Development Board** - For real hardware deployment
- **MQ135 Gas Quality Sensor** - Air quality sensor module
- **DHT11 Temperature/Humidity Sensor** - Climate sensor module

---

## 🚀 Installation & Setup

### Step 1: Clone / Extract Project

```bash
cd smart\ park
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Configure environment variables
# Copy .env.example to .env and update values
cp .env.example .env

# Edit .env file with your MongoDB connection string
# If using MongoDB locally:
# MONGODB_URI=mongodb://localhost:27017/airquality
# 
# If using MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/airquality
```

**Backend Configuration (.env)**:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/airquality
NODE_ENV=development
AQI_ALERT_THRESHOLD=150
FRONTEND_URL=http://localhost:5173
```

**Start Backend**:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start

# Expected output:
# 🚀 Air Quality Monitoring Backend Server
# ================================
# Server running on: http://localhost:5000
# ...
```

### Step 3: Frontend Setup

```bash
# Navigate to frontend directory (in new terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Expected output:
# VITE v5.0.0
# ➜ Local: http://localhost:5173/
```

Open browser and navigate to: **http://localhost:5173**

### Step 4: IoT Simulator Setup (Optional)

```bash
# Navigate to iot-simulator directory (in new terminal)
cd iot-simulator

# Install dependencies
npm install

# Start simulator
npm start

# Expected output:
# ╔════════════════════════════════════════════════╗
# ║     IoT Air Quality Sensor Simulator v1.0      ║
# ╚════════════════════════════════════════════════╝
# ...
```

The simulator will start sending data to the backend every 5 seconds!

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. **Health Check** (No Auth Required)
```http
GET /health
```
Check if backend server is running and database is connected.

**Response**:
```json
{
  "success": true,
  "message": "Backend server is running",
  "timestamp": "2024-03-31T10:30:00.000Z",
  "database": "connected"
}
```

---

#### 2. **Post Sensor Data**
```http
POST /api/sensor-data
Content-Type: application/json

{
  "gasPPM": 75.5,
  "temperature": 22.3,
  "humidity": 55.2
}
```

**Description**: Receive sensor data from IoT device. Calculates AQI and stores in database.

**Request Body**:
| Field | Type | Required | Range | Description |
|-------|------|----------|-------|-------------|
| gasPPM | number | Yes | 0-200 | Gas concentration in PPM |
| temperature | number | Yes | -50 to 70 | Temperature in °C |
| humidity | number | Yes | 0-100 | Humidity percentage |

**Response** (201 Created):
```json
{
  "success": true,
  "message": "Sensor data received and saved successfully",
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

#### 3. **Get Historical Data**
```http
GET /api/data?limit=100&offset=0&hours=24
```

**Description**: Fetch historical sensor readings with pagination.

**Query Parameters**:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| limit | number | 100 | Records per page |
| offset | number | 0 | Pagination offset |
| hours | number | null | Fetch from last N hours (null = all) |

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "aqi": 85,
      "temperature": 22.3,
      "humidity": 55.2,
      "timestamp": "2024-03-31T10:30:00.000Z",
      "classification": {...}
    }
  ],
  "pagination": {
    "total": 288,
    "limit": 100,
    "offset": 0,
    "pages": 3
  }
}
```

---

#### 4. **Get Latest Data**
```http
GET /api/data/latest
```

**Description**: Get the most recent sensor reading.

**Response** (200 OK):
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
      "color": "yellow"
    }
  }
}
```

---

#### 5. **Get Statistics**
```http
GET /api/data/stats?hours=24
```

**Description**: Get statistical aggregates (min, max, average, etc.) for specified period.

**Query Parameters**:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| hours | number | 24 | Period to calculate stats for |

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "avgAQI": 87.5,
    "maxAQI": 150,
    "minAQI": 45,
    "avgTemp": 22.1,
    "maxTemp": 28.5,
    "minTemp": 18.3,
    "avgHumidity": 54.2,
    "maxHumidity": 75.3,
    "minHumidity": 42.1,
    "dataPoints": 288,
    "alertCount": 12
  },
  "period": "Last 24 hours"
}
```

---

#### 6. **Get Alerts**
```http
GET /api/alerts?limit=50&offset=0
```

**Description**: Fetch all readings that triggered air quality alerts.

**Query Parameters**:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| limit | number | 50 | Records per page |
| offset | number | 0 | Pagination offset |

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "aqi": 180,
      "temperature": 25.1,
      "humidity": 62.3,
      "alertTriggered": true,
      "timestamp": "2024-03-31T09:15:00.000Z",
      "classification": {
        "status": "Unhealthy",
        "color": "red"
      }
    }
  ],
  "pagination": {
    "total": 24,
    "limit": 50,
    "offset": 0,
    "pages": 1
  }
}
```

---

### Error Responses

**400 Bad Request**:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["AQI must be between 0 and 500"]
}
```

**404 Not Found**:
```json
{
  "success": false,
  "message": "Route /api/invalid not found"
}
```

**500 Internal Server Error**:
```json
{
  "success": false,
  "message": "Error processing sensor data",
  "error": "Database connection lost"
}
```

---

## 📖 Usage Guide

### For End Users

1. **Access Dashboard**: Open http://localhost:5173 in browser
2. **View Live Data**: Current AQI, temperature, and humidity displayed in cards
3. **Check Alerts**: Red alert banner appears when AQI exceeds threshold (150)
4. **View Trends**: Scroll down to see 24-hour trend charts
5. **Check Statistics**: View min/max/average values for the day

### For Developers

#### Testing API with cURL:

```bash
# Send test sensor data
curl -X POST http://localhost:5000/api/sensor-data \
  -H "Content-Type: application/json" \
  -d '{"gasPPM": 75, "temperature": 22, "humidity": 55}'

# Get latest reading
curl http://localhost:5000/api/data/latest

# Get data from last 12 hours
curl "http://localhost:5000/api/data?limit=100&hours=12"

# Get statistics
curl "http://localhost:5000/api/data/stats?hours=24"

# Get alerts
curl "http://localhost:5000/api/alerts?limit=10"
```

#### Testing with Postman:

1. Download [Postman](https://www.postman.com/)
2. Create new collection: "Air Quality Monitor"
3. Add requests for each endpoint above
4. Set environment variable: `baseURL=http://localhost:5000/api`
5. Test each endpoint

### Integrating Real ESP32

```cpp
// Arduino / ESP32 Code Example (C++)
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

const char* SSID = "YOUR_WIFI";
const char* PASSWORD = "YOUR_PASSWORD";
const char* BACKEND_URL = "http://192.168.1.100:5000/api/sensor-data";

void sendSensorData() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    
    StaticJsonDocument<200> doc;
    doc["gasPPM"] = analogRead(MQ135_PIN) / 10.24;  // Convert to PPM
    doc["temperature"] = readDHT11().temperature;
    doc["humidity"] = readDHT11().humidity;
    
    String payload;
    serializeJson(doc, payload);
    
    http.begin(BACKEND_URL);
    http.addHeader("Content-Type", "application/json");
    
    int httpResponseCode = http.POST(payload);
    
    Serial.print("Response code: ");
    Serial.println(httpResponseCode);
    
    http.end();
  }
}

void setup() {
  Serial.begin(115200);
  WiFi.begin(SSID, PASSWORD);
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  Serial.println("Connected to WiFi");
}

void loop() {
  sendSensorData();
  delay(5000); // Send every 5 seconds
}
```

---

## 🌐 Deployment

### Backend Deployment (Railway)

1. Push code to GitHub
2. Sign up at [Railway.app](https://railway.app/)
3. Create new project → Select "Deploy from GitHub"
4. Select your repository
5. Configure environment variables:
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `NODE_ENV=production`
   - `PORT=PORT` (Railway assigns automatically)
6. Deploy

**Production URL**: `https://your-project.up.railway.app`

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Sign up at [Vercel.com](https://vercel.com/)
3. Create new project → Select GitHub repository
4. Select `/frontend` directory
5. Set environment variable:
   - `VITE_API_URL=https://your-backend.up.railway.app/api`
6. Deploy

**Production URL**: `https://your-frontend.vercel.app`

### Database Setup (MongoDB Atlas)

1. Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create new cluster (Free tier available)
3. Create database user with credentials
4. Get connection string: `mongodb+srv://user:pass@cluster.mongodb.net/airquality`
5. Update `MONGODB_URI` in backend `.env`

---

## 🎯 Future Improvements

### Phase 2 Features
- [ ] **MQTT Protocol Support** - Alternative to REST for lower bandwidth
- [ ] **WebSocket Real-time** - Push updates instead of polling
- [ ] **User Authentication** - Login/signup system
- [ ] **Multiple Devices** - Support multiple sensors in different locations
- [ ] **Email Alerts** - Notify users when AQI exceeds threshold
- [ ] **SMS Notifications** - Real-time alerts via SMS

### Phase 3 Features
- [ ] **Historical Predictions** - ML-based air quality forecasting
- [ ] **Weather Integration** - Combine with weather API data
- [ ] **Mobile App** - React Native / Flutter mobile application
- [ ] **Data Export** - Export historical data as CSV/PDF
- [ ] **Admin Dashboard** - Device management and analytics
- [ ] **Real-time Heatmap** - Map visualization of air quality across regions

### Technical Improvements
- [ ] **Unit Tests** - Comprehensive test coverage (Jest)
- [ ] **Load Testing** - Performance optimization for scale
- [ ] **Docker** - Containerization for easy deployment
- [ ] **CI/CD Pipeline** - Automated testing and deployment
- [ ] **API Rate Limiting** - Prevent abuse
- [ ] **Caching** - Redis for performance optimization

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Submit a Pull Request

---

## 📝 License

This project is licensed under the ISC License - see the LICENSE file for details.

---

## 📞 Support

- **Documentation**: See detailed README files in each directory
- **Issues**: Report bugs on GitHub Issues
- **Questions**: Start a GitHub Discussion

---

## 👨‍💻 Author

Built with ❤️ as a production-level IoT demonstration project.

---

## 📊 AQI Classification

| AQI Range | Status | Color | Health Effect |
|-----------|--------|-------|----------------|
| 0-50 | Good | Green | No health effects |
| 51-100 | Moderate | Yellow | Acceptable for most |
| 101-150 | Unhealthy for Sensitive Groups | Orange | Sensitive individuals may experience effects |
| 151-200 | Unhealthy | Red | General public may experience effects |
| 201+ | Very Unhealthy | Dark Red | Health alert; entire population affected |

---

## 🔐 Security Considerations

- Store sensitive data (API keys, passwords) in `.env` files
- Never commit `.env` files to version control
- Use HTTPS in production
- Implement rate limiting to prevent API abuse
- Validate all user inputs
- Use CORS carefully in production
- Regular security audits recommended

---

**Last Updated**: March 2026  
**Version**: 1.0.0  
**Status**: Production Ready ✅
