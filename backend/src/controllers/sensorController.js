/**
 * Sensor Data Controller
 * Handles all sensor data operations (create, read, update)
 */

import SensorData from '../models/SensorData.js';
import { calculateAQI, getAQIClassification, calculateTrend } from '../utils/aqi.js';
import { validateSensorData } from '../utils/validation.js';

/**
 * POST /sensor-data
 * Receives sensor data from ESP32/IoT device
 * Validates, calculates AQI, stores in database, and checks for alerts
 */
export const receiveSensorData = async (req, res) => {
  try {
    const { gasPPM, temperature, humidity } = req.body;

    // Validate required fields
    if (!gasPPM || !temperature || !humidity) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: gasPPM, temperature, humidity'
      });
    }

    // Calculate AQI from gas PPM value
    const aqi = calculateAQI(gasPPM);

    // Create data object
    const sensorDataObj = {
      aqi,
      temperature,
      humidity,
      gasPPM,
      alertTriggered: aqi > parseInt(process.env.AQI_ALERT_THRESHOLD || 150)
    };

    // Validate sensor data
    const validation = validateSensorData(sensorDataObj);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors
      });
    }

    // Save to database
    const newSensorData = new SensorData(sensorDataObj);
    await newSensorData.save();

    // Get AQI classification
    const aqiInfo = getAQIClassification(aqi);

    res.status(201).json({
      success: true,
      message: 'Sensor data received and saved successfully',
      data: {
        ...newSensorData.toObject(),
        classification: aqiInfo
      }
    });
  } catch (error) {
    console.error('Error receiving sensor data:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing sensor data',
      error: error.message
    });
  }
};

/**
 * GET /data
 * Fetch historical sensor data with optional filtering
 * Query params:
 * - limit: number of records to fetch (default: 100)
 * - offset: pagination offset (default: 0)
 * - hours: fetch data from last N hours (default: fetch all)
 */
export const getHistoricalData = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const offset = parseInt(req.query.offset) || 0;
    const hours = parseInt(req.query.hours) || null;

    // Build query
    let query = {};

    if (hours) {
      const fromDate = new Date(Date.now() - hours * 60 * 60 * 1000);
      query.timestamp = { $gte: fromDate };
    }

    // Fetch data sorted by timestamp (newest first)
    const data = await SensorData.find(query)
      .sort({ timestamp: -1 })
      .limit(limit)
      .skip(offset)
      .lean(); // Use lean() for better performance

    // Get total count for pagination
    const total = await SensorData.countDocuments(query);

    // Add AQI classifications to each reading
    const enrichedData = data.map(reading => ({
      ...reading,
      classification: getAQIClassification(reading.aqi)
    }));

    res.status(200).json({
      success: true,
      data: enrichedData,
      pagination: {
        total,
        limit,
        offset,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching historical data:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching historical data',
      error: error.message
    });
  }
};

/**
 * GET /data/latest
 * Get the most recent sensor reading
 */
export const getLatestData = async (req, res) => {
  try {
    const latestData = await SensorData.findOne({})
      .sort({ timestamp: -1 })
      .lean();

    if (!latestData) {
      return res.status(404).json({
        success: false,
        message: 'No sensor data available yet'
      });
    }

    // Add AQI classification
    const enrichedData = {
      ...latestData,
      classification: getAQIClassification(latestData.aqi)
    };

    res.status(200).json({
      success: true,
      data: enrichedData
    });
  } catch (error) {
    console.error('Error fetching latest data:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching latest data',
      error: error.message
    });
  }
};

/**
 * GET /data/stats
 * Get statistical data (average, min, max, etc.)
 */
export const getStatistics = async (req, res) => {
  try {
    const hours = parseInt(req.query.hours) || 24;

    // Calculate date from N hours ago
    const fromDate = new Date(Date.now() - hours * 60 * 60 * 1000);

    // Aggregate statistics
    const stats = await SensorData.aggregate([
      {
        $match: {
          timestamp: { $gte: fromDate }
        }
      },
      {
        $group: {
          _id: null,
          avgAQI: { $avg: '$aqi' },
          maxAQI: { $max: '$aqi' },
          minAQI: { $min: '$aqi' },
          avgTemp: { $avg: '$temperature' },
          maxTemp: { $max: '$temperature' },
          minTemp: { $min: '$temperature' },
          avgHumidity: { $avg: '$humidity' },
          maxHumidity: { $max: '$humidity' },
          minHumidity: { $min: '$humidity' },
          dataPoints: { $sum: 1 },
          alertCount: {
            $sum: {
              $cond: ['$alertTriggered', 1, 0]
            }
          }
        }
      }
    ]);

    if (stats.length === 0) {
      return res.status(200).json({
        success: true,
        message: 'No data available for the specified period',
        data: {}
      });
    }

    res.status(200).json({
      success: true,
      data: stats[0],
      period: `Last ${hours} hours`
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
};

/**
 * GET /alerts
 * Get all readings that triggered alerts
 */
export const getAlerts = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const offset = parseInt(req.query.offset) || 0;

    const alerts = await SensorData.find({ alertTriggered: true })
      .sort({ timestamp: -1 })
      .limit(limit)
      .skip(offset)
      .lean();

    const total = await SensorData.countDocuments({ alertTriggered: true });

    const enrichedAlerts = alerts.map(alert => ({
      ...alert,
      classification: getAQIClassification(alert.aqi)
    }));

    res.status(200).json({
      success: true,
      data: enrichedAlerts,
      pagination: {
        total,
        limit,
        offset,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching alerts:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching alerts',
      error: error.message
    });
  }
};
