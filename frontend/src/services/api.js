/**
 * API Service
 * Handles all backend API calls
 */

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Get the latest sensor reading
 */
export const getLatestData = async () => {
  try {
    const response = await apiClient.get('/data/latest');
    return response.data.data || response.data;
  } catch (error) {
    console.error('Error fetching latest data:', error);
    return null;
  }
};

/**
 * Get all historical sensor data
 */
export const getHistoricalData = async (limit = 100, offset = 0, hours = null) => {
  try {
    const response = await apiClient.get('/data/all');
    return { data: response.data.data || [] };
  } catch (error) {
    console.error('Error fetching historical data:', error);
    return { data: [] };
  }
};

/**
 * Get statistical data
 */
export const getStatistics = async (hours = 24) => {
  try {
    const response = await apiClient.get('/data/summary');
    return response.data.summary || response.data;
  } catch (error) {
    console.error('Error fetching statistics:', error);
    return null;
  }
};

/**
 * Get all triggered alerts
 * @param {number} limit - Number of alerts to fetch
 * @param {number} offset - Pagination offset
 */
export const getAlerts = async (limit = 50, offset = 0) => {
  try {
    const response = await apiClient.get('/alerts', { params: { limit, offset } });
    return response.data;
  } catch (error) {
    console.error('Error fetching alerts:', error);
    throw error;
  }
};

/**
 * Send test sensor data (for development/testing)
 * @param {object} sensorData - { gasPPM, temperature, humidity }
 */
export const sendTestData = async (sensorData) => {
  try {
    const response = await apiClient.post('/sensor-data', sensorData);
    return response.data;
  } catch (error) {
    console.error('Error sending test data:', error);
    throw error;
  }
};

/**
 * Check backend health status
 */
export const checkHealth = async () => {
  try {
    const response = await axios.get('http://localhost:5000/health');
    return response.data;
  } catch (error) {
    console.error('Error checking health:', error);
    throw error;
  }
};

export default {
  getLatestData,
  getHistoricalData,
  getStatistics,
  getAlerts,
  sendTestData,
  checkHealth
};
