/**
 * Main Express Server
 * Core backend application for Air Quality Monitoring System
 * Using In-Memory Storage for immediate deployment
 */

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import 'dotenv/config';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 5000;

// In-memory storage
let sensorData = [];
const MAX_RECORDS = 100; // Keep last 100 records

/**
 * ==================== MIDDLEWARE ====================
 */

// Body Parser - Parse incoming request bodies
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));

// CORS - Enable Cross-Origin Resource Sharing
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Request logging middleware
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

/**
 * ==================== API ROUTES ====================
 */

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend server is running',
    timestamp: new Date().toISOString(),
    database: 'in-memory',
    recordsStored: sensorData.length
  });
});

// POST: Receive sensor data
app.post('/api/sensor-data', (req, res) => {
  try {
    const { airQuality, temperature, humidity, timestamp } = req.body;

    // Validate input
    if (airQuality === undefined || temperature === undefined || humidity === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Missing required sensor data fields'
      });
    }

    // Create new record
    const newRecord = {
      _id: Date.now().toString(),
      airQuality: parseFloat(airQuality),
      temperature: parseFloat(temperature),
      humidity: parseFloat(humidity),
      timestamp: timestamp || new Date().toISOString(),
      createdAt: new Date()
    };

    // Add to in-memory storage
    sensorData.push(newRecord);

    // Keep only last MAX_RECORDS
    if (sensorData.length > MAX_RECORDS) {
      sensorData = sensorData.slice(-MAX_RECORDS);
    }

    res.status(201).json({
      success: true,
      message: 'Sensor data received successfully',
      data: newRecord
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error receiving sensor data',
      error: error.message
    });
  }
});

// GET: Fetch latest sensor data
app.get('/api/data/latest', (req, res) => {
  try {
    if (sensorData.length === 0) {
      return res.status(200).json({
        success: true,
        data: null,
        message: 'No sensor data available yet'
      });
    }

    const latest = sensorData[sensorData.length - 1];
    res.status(200).json({
      success: true,
      data: latest
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching latest data',
      error: error.message
    });
  }
});

// GET: Fetch all sensor data
app.get('/api/data/all', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      count: sensorData.length,
      data: sensorData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching all data',
      error: error.message
    });
  }
});

// GET: Fetch sensor data summary/statistics
app.get('/api/data/summary', (req, res) => {
  try {
    if (sensorData.length === 0) {
      return res.status(200).json({
        success: true,
        message: 'No data available',
        summary: null
      });
    }

    const airQualities = sensorData.map(d => d.airQuality);
    const temperatures = sensorData.map(d => d.temperature);
    const humidities = sensorData.map(d => d.humidity);

    const summary = {
      totalRecords: sensorData.length,
      airQuality: {
        current: airQualities[airQualities.length - 1],
        average: airQualities.reduce((a, b) => a + b, 0) / airQualities.length,
        min: Math.min(...airQualities),
        max: Math.max(...airQualities)
      },
      temperature: {
        current: temperatures[temperatures.length - 1],
        average: temperatures.reduce((a, b) => a + b, 0) / temperatures.length,
        min: Math.min(...temperatures),
        max: Math.max(...temperatures)
      },
      humidity: {
        current: humidities[humidities.length - 1],
        average: humidities.reduce((a, b) => a + b, 0) / humidities.length,
        min: Math.min(...humidities),
        max: Math.max(...humidities)
      },
      lastUpdate: sensorData[sensorData.length - 1].timestamp
    };

    res.status(200).json({
      success: true,
      summary
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching summary',
      error: error.message
    });
  }
});

/**
 * ==================== ERROR HANDLING ====================
 */

// 404 Not Found Handler
app.use(notFoundHandler);

// Global Error Handler (must be last)
app.use(errorHandler);

/**
 * ==================== SERVER STARTUP ====================
 */

const startServer = async () => {
  try {
    // Start listening
    app.listen(PORT, () => {
      console.log(`\n🚀 Air Quality Monitoring Backend Server`);
      console.log(`================================`);
      console.log(`Server running on: http://localhost:${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`API Base URL: http://localhost:${PORT}/api`);
      console.log(`Health Check: http://localhost:${PORT}/health`);
      console.log(`Storage: In-Memory Database`);
      console.log(`================================\n`);
    });
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});

// Handle graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

// Start the server
startServer();

export default app;
