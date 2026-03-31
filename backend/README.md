# Backend API - Air Quality Monitoring System

Express.js REST API for IoT air quality sensor data collection and processing.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server with auto-reload
npm run dev

# Start production server
npm start
```

Server runs on `http://localhost:5000`

## Environment Variables

Create `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/airquality
NODE_ENV=development
AQI_ALERT_THRESHOLD=150
FRONTEND_URL=http://localhost:5173
```

## API Endpoints

### Core Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/api/sensor-data` | Receive sensor data |
| GET | `/api/data` | Get historical data |
| GET | `/api/data/latest` | Get latest reading |
| GET | `/api/data/stats` | Get statistics |
| GET | `/api/alerts` | Get triggered alerts |

See main README for detailed documentation.

## Project Structure

```
src/
├── server.js                 # Main entry point
├── controllers/
│   └── sensorController.js  # Business logic
├── models/
│   └── SensorData.js        # MongoDB schema
├── routes/
│   └── sensorRoutes.js      # Route definitions
├── utils/
│   ├── aqi.js               # AQI calculations
│   └── validation.js        # Input validation
└── middleware/
    └── errorHandler.js      # Error handling
```

## Features

- ✅ RESTful API with proper HTTP status codes
- ✅ MongoDB integration with Mongoose
- ✅ AQI calculation and classification
- ✅ Alert triggering logic
- ✅ Data validation
- ✅ Error handling middleware
- ✅ Statistical aggregation
- ✅ CORS support
- ✅ Request logging

## Data Model

```javascript
{
  aqi: Number,                    // 0-500
  temperature: Number,             // °C
  humidity: Number,                // %
  gasPPM: Number,                  // Parts per million
  alertTriggered: Boolean,          // If AQI > threshold
  timestamp: Date,                  // When reading was taken
  createdAt: Date,                  // Database field
  updatedAt: Date                   // Database field
}
```

## Running Tests

```bash
# (Test suite to be added)
npm run test
```

## Database Setup

### Local MongoDB

```bash
# Install MongoDB Community
# (See https://www.mongodb.com/try/download/community)

# Start MongoDB daemon
mongod

# Connect to database
mongo
```

### MongoDB Atlas (Cloud)

1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Get connection string
4. Add to `.env`: `MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/airquality`

## Monitoring

Check server health:

```bash
curl http://localhost:5000/health
```

Response:
```json
{
  "success": true,
  "database": "connected",
  "timestamp": "2024-03-31T10:30:00.000Z"
}
```

## Deployment

### Railway

```bash
# Push to GitHub
git push origin main

# Add MongoDB URI in Railway dashboard
# Deploy!
```

### Environment Variables for Production

```env
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/airquality
NODE_ENV=production
AQI_ALERT_THRESHOLD=150
FRONTEND_URL=https://your-frontend.vercel.app
```

## License

ISC License - See LICENSE file

---

**Version**: 1.0.0  
**Last Updated**: March 2026
