/**
 * Data Validation Utility
 * Validates sensor data before storing in database
 */

export const validateSensorData = (data) => {
  const errors = [];

  // Validate AQI
  if (!data.aqi || typeof data.aqi !== 'number') {
    errors.push('AQI must be a valid number');
  }
  if (data.aqi < 0 || data.aqi > 500) {
    errors.push('AQI must be between 0 and 500');
  }

  // Validate Temperature
  if (!data.temperature || typeof data.temperature !== 'number') {
    errors.push('Temperature must be a valid number');
  }
  if (data.temperature < -50 || data.temperature > 70) {
    errors.push('Temperature must be between -50°C and 70°C');
  }

  // Validate Humidity
  if (!data.humidity || typeof data.humidity !== 'number') {
    errors.push('Humidity must be a valid number');
  }
  if (data.humidity < 0 || data.humidity > 100) {
    errors.push('Humidity must be between 0% and 100%');
  }

  return {
    isValid: errors.length === 0,
    errors: errors
  };
};
