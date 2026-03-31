/**
 * Sensor Routes
 * Defines all API endpoints for sensor data operations
 */

import express from 'express';
import * as sensorController from '../controllers/sensorController.js';

const router = express.Router();

/**
 * POST /sensor-data
 * Receive sensor data from IoT devices
 * Body: { gasPPM, temperature, humidity }
 */
router.post('/sensor-data', sensorController.receiveSensorData);

/**
 * GET /data
 * Fetch historical sensor data
 * Query params: limit, offset, hours
 */
router.get('/data', sensorController.getHistoricalData);

/**
 * GET /data/latest
 * Get the most recent sensor reading
 */
router.get('/data/latest', sensorController.getLatestData);

/**
 * GET /data/stats
 * Get statistical data (averages, min, max, etc.)
 * Query params: hours
 */
router.get('/data/stats', sensorController.getStatistics);

/**
 * GET /alerts
 * Get all readings that triggered alerts
 * Query params: limit, offset
 */
router.get('/alerts', sensorController.getAlerts);

export default router;
