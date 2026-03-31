/**
 * SensorData Model
 * Defines the structure for storing air quality sensor readings in MongoDB
 */

import mongoose from 'mongoose';

const sensorDataSchema = new mongoose.Schema(
  {
    /**
     * Air Quality Index (0-500)
     * Calculated from gas sensor raw values
     */
    aqi: {
      type: Number,
      required: true,
      min: 0,
      max: 500
    },

    /**
     * Temperature in Celsius
     * From DHT11 sensor
     */
    temperature: {
      type: Number,
      required: true,
      min: -50,
      max: 70
    },

    /**
     * Humidity as percentage (0-100)
     * From DHT11 sensor
     */
    humidity: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },

    /**
     * Raw gas sensor value (PPM)
     * For reference and debugging
     */
    gasPPM: {
      type: Number,
      default: 0
    },

    /**
     * Alert status
     * Whether this reading exceeded the threshold
     */
    alertTriggered: {
      type: Boolean,
      default: false
    },

    /**
     * Timestamp when the reading was taken
     * Automatically set to current time
     */
    timestamp: {
      type: Date,
      default: Date.now,
      index: true // Index for faster queries
    }
  },
  {
    timestamps: true // Adds createdAt and updatedAt fields
  }
);

// Create TTL index to auto-delete data older than 30 days (for demo purposes)
sensorDataSchema.index({ timestamp: 1 }, { expireAfterSeconds: 30 * 24 * 60 * 60 });

const SensorData = mongoose.model('SensorData', sensorDataSchema);

export default SensorData;
