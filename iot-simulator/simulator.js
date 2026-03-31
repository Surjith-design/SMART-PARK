/**
 * IoT Sensor Simulator
 * Simulates ESP32 with MQ135 (Air Quality) and DHT11 (Temp/Humidity) sensors
 * Sends realistic sensor data to backend API every 5 seconds
 */

import axios from 'axios';
import 'dotenv/config';

/**
 * ==================== CONFIGURATION ====================
 */

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000/api';
const SEND_INTERVAL = parseInt(process.env.SEND_INTERVAL) || 5000;
const USE_VARIATION = process.env.SENSOR_DATA_VARIATION !== 'false';

/**
 * ==================== SENSOR DATA GENERATOR ====================
 */

/**
 * Simulates MQ135 Gas Sensor (PPM - Parts Per Million)
 * Range: 0-200 PPM (normal air is ~0-50 PPM)
 * Adds realistic variations and trends
 */
class MQ135Simulator {
  constructor() {
    this.basePPM = 50;
    this.currentPPM = 50;
    this.trend = 0;
    this.volatility = 2;
  }

  /**
   * Generate next sensor reading
   * Simulates gradual changes and sudden spikes
   */
  read() {
    // Randomly decide on trend
    if (Math.random() > 0.7) {
      this.trend = (Math.random() - 0.5) * 10;
    }

    // Add Gaussian noise for realistic variation
    const noise = (Math.random() + Math.random() - 1) * this.volatility;
    
    // Apply trend and noise
    this.currentPPM = Math.max(20, Math.min(200, this.currentPPM + this.trend * 0.1 + noise));

    // Occasionally simulate air quality spikes (pollution events)
    if (Math.random() > 0.95) {
      this.currentPPM = Math.min(200, this.currentPPM + Math.random() * 30);
    }

    // Occasionally simulate air quality improvement
    if (Math.random() > 0.97) {
      this.currentPPM = Math.max(20, this.currentPPM - Math.random() * 20);
    }

    return parseFloat(this.currentPPM.toFixed(2));
  }
}

/**
 * Simulates DHT11 Temperature Sensor
 * Range: 0-50°C (typical room: 18-28°C)
 */
class DHT11TemperatureSimulator {
  constructor() {
    this.baseTemp = 22;
    this.currentTemp = 22;
    this.hourOfDay = new Date().getHours();
  }

  /**
   * Generate temperature with daily cycle
   * Temperature varies throughout the day (lower at night, higher during day)
   */
  read() {
    const hour = new Date().getHours();
    
    // Simulate daily temperature cycle
    const cycleVariation = 8 * Math.sin((hour - 6) * Math.PI / 12);
    
    // Add random variation
    const noise = (Math.random() - 0.5) * 0.5;
    
    this.currentTemp = 20 + cycleVariation + noise;

    return parseFloat(this.currentTemp.toFixed(1));
  }
}

/**
 * Simulates DHT11 Humidity Sensor
 * Range: 20-95% (typical indoor: 40-60%)
 */
class DHT11HumiditySimulator {
  constructor() {
    this.baseHumidity = 55;
    this.currentHumidity = 55;
  }

  /**
   * Generate humidity with realistic variations
   * Humidity often correlates inversely with temperature
   */
  read() {
    // Random walk for humidity
    const change = (Math.random() - 0.5) * 2;
    this.currentHumidity = Math.max(20, Math.min(95, this.currentHumidity + change));

    // Occasional dips and spikes
    if (Math.random() > 0.95) {
      this.currentHumidity = Math.max(20, this.currentHumidity - Math.random() * 10);
    }
    if (Math.random() > 0.97) {
      this.currentHumidity = Math.min(95, this.currentHumidity + Math.random() * 15);
    }

    return parseFloat(this.currentHumidity.toFixed(1));
  }
}

/**
 * ==================== SIMULATOR INSTANCE ====================
 */

const gasSensor = new MQ135Simulator();
const tempSensor = new DHT11TemperatureSimulator();
const humiditySensor = new DHT11HumiditySimulator();

/**
 * Read all sensors
 */
const readAllSensors = () => {
  return {
    airQuality: gasSensor.read(),
    temperature: tempSensor.read(),
    humidity: humiditySensor.read(),
    timestamp: new Date().toISOString()
  };
};

/**
 * ==================== SENDING DATA ====================
 */

let dataCount = 0;
let successCount = 0;
let errorCount = 0;

/**
 * Send sensor data to backend
 */
const sendSensorData = async () => {
  try {
    const sensorData = readAllSensors();
    
    // Send POST request to backend
    const response = await axios.post(
      `${BACKEND_URL}/sensor-data`,
      sensorData,
      {
        timeout: 5000,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    dataCount++;
    successCount++;

    // Log success
    const aqi = response.data.data?.airQuality;
    
    console.log(`\n✓ [${new Date().toLocaleTimeString()}] Data sent successfully`);
    console.log(`  AQ: ${sensorData.airQuality.toFixed(1)} PPM | Temp: ${sensorData.temperature.toFixed(1)}°C | Humidity: ${sensorData.humidity.toFixed(1)}%`);
    console.log(`  Status: ${response.status}`);
    console.log(`  Stats: ${successCount}/${dataCount} successful`);

  } catch (error) {
    dataCount++;
    errorCount++;
    
    console.error(`\n✗ [${new Date().toLocaleTimeString()}] Error sending data`);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('  ✗ Connection refused - Backend not running');
      console.error('  Make sure backend is running on ' + BACKEND_URL);
    } else if (error.response) {
      console.error(`  Status: ${error.response.status}`);
      console.error(`  Message: ${error.response.data?.message || error.message}`);
    } else {
      console.error(`  ${error.message}`);
    }
    
    console.error(`  Stats: ${successCount}/${dataCount} successful, ${errorCount} errors`);
  }
};

/**
 * ==================== STARTUP ====================
 */

const startSimulator = () => {
  console.log('\n╔════════════════════════════════════════════════╗');
  console.log('║     IoT Air Quality Sensor Simulator v1.0      ║');
  console.log('╚════════════════════════════════════════════════╝\n');

  console.log('Configuration:');
  console.log(`  Backend URL: ${BACKEND_URL}`);
  console.log(`  Send Interval: ${SEND_INTERVAL}ms (every ${SEND_INTERVAL / 1000}s)`);
  console.log(`  Data Variation: ${USE_VARIATION ? 'Enabled' : 'Disabled'}`);
  console.log(`  Sensor Types:`);
  console.log(`    - MQ135 Gas Sensor (0-200 PPM)`);
  console.log(`    - DHT11 Temperature (0-50°C)`);
  console.log(`    - DHT11 Humidity (20-95%)`);
  console.log(`\nInitializing sensors...\n`);

  // Send initial data
  sendSensorData();

  // Setup interval to send data
  const interval = setInterval(sendSensorData, SEND_INTERVAL);

  // Handle graceful shutdown
  process.on('SIGINT', () => {
    console.log('\n\nShutting down simulator...');
    clearInterval(interval);
    
    console.log('\n╔════════════════════════════════════════════════╗');
    console.log('║            Simulator Summary                   ║');
    console.log('╠════════════════════════════════════════════════╣');
    console.log(`║ Total Readings: ${dataCount.toString().padEnd(31)} ║`);
    console.log(`║ Successful: ${successCount.toString().padEnd(34)} ║`);
    console.log(`║ Failed: ${errorCount.toString().padEnd(37)} ║`);
    console.log(`║ Success Rate: ${((successCount / dataCount) * 100).toFixed(1)}%${' '.repeat(28)} ║`);
    console.log('╚════════════════════════════════════════════════╝\n');
    
    process.exit(0);
  });
};

/**
 * ==================== RUN ====================
 */

startSimulator();

export { readAllSensors, gasSensor, tempSensor, humiditySensor };
