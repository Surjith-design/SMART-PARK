# IoT Sensor Simulator

Simulates ESP32 with MQ135 (air quality) and DHT11 (temperature/humidity) sensors for development and testing.

## Quick Start

```bash
# Install dependencies
npm install

# Start simulator
npm start

# Press Ctrl+C to stop
```

Simulator sends data to backend every 5 seconds.

## Configuration

Edit `.env` file:

```env
BACKEND_URL=http://localhost:5000/api
SEND_INTERVAL=5000
SENSOR_DATA_VARIATION=true
```

## Sensor Simulation Details

### MQ135 Gas Sensor (PPM)
- **Range**: 0-200 PPM
- **Features**:
  - Realistic gradual changes
  - Random noise/variation
  - Occasional pollution spikes
  - Natural air quality improvements
- **Default Base**: 50 PPM

### DHT11 Temperature Sensor (°C)
- **Range**: 0-50°C
- **Features**:
  - Daily temperature cycle
  - Simulates warmer days, cooler nights
  - Small random variations
- **Default Base**: 22°C

### DHT11 Humidity Sensor (%)
- **Range**: 20-95%
- **Features**:
  - Random walk variations
  - Occasional dry/humid spikes
  - Realistic fluctuations
- **Default Base**: 55%

## Output Example

```
✓ [10:30:45 AM] Data sent successfully
  Gas: 75.2 PPM | Temp: 22.4°C | Humidity: 54.8%
  AQI: 85 (Moderate)
  Stats: 10/10 successful

✓ [10:30:50 AM] Data sent successfully
  Gas: 76.1 PPM | Temp: 22.3°C | Humidity: 55.1%
  AQI: 86 (Moderate)
  Stats: 11/11 successful
```

## Data Model

Sends this data structure to backend:

```json
{
  "gasPPM": 75.2,
  "temperature": 22.4,
  "humidity": 54.8,
  "timestamp": "2024-03-31T10:30:45.000Z"
}
```

## Environment Setup

### Prerequisites

- Node.js v14+
- npm v6+
- Backend API running on configured URL

### Installation

```bash
cd iot-simulator
npm install
```

## Running

### Default Mode

```bash
npm start
```

### With Debug Output

```bash
DEBUG=* npm start
```

## Customizing Sensor Behavior

Edit `simulator.js` to modify sensor behavior:

```javascript
// MQ135Simulator - Gas sensor range
gasSensor.volatility = 2;  // Increase for more variation

// DHT11TemperatureSimulator - Temperature range
tempSensor.baseTemp = 25;  // Warmer base temperature

// DHT11HumiditySimulator - Humidity range
humiditySensor.baseHumidity = 60;  // More humid
```

## Simulating Real Conditions

### High Pollution Event

```javascript
// In MQ135Simulator.read()
this.currentPPM = Math.min(200, this.currentPPM + Math.random() * 50);
```

### Very Low Humidity

```javascript
// In DHT11HumiditySimulator.read()
// Set base to 30 instead of 55
this.baseHumidity = 30;
```

### Temperature Extreme

```javascript
// In DHT11TemperatureSimulator.read()
// Simulate high heat
const cycleVariation = 15 * Math.sin((hour - 6) * Math.PI / 12);
```

## Stopping Simulator

```bash
# Graceful shutdown
Ctrl + C

# Shows summary:
# ╔════════════════════════════════════════════════╗
# ║            Simulator Summary                   ║
# ╠════════════════════════════════════════════════╣
# ║ Total Readings: 288                            ║
# ║ Successful: 288                                ║
# ║ Failed: 0                                      ║
# ║ Success Rate: 100.0%                           ║
# ╚════════════════════════════════════════════════╝
```

## Troubleshooting

### Connection Refused

```
✗ Connection refused - Backend not running
  Make sure backend is running on http://localhost:5000/api
```

**Solution**: Start backend server first
```bash
cd backend
npm run dev
```

### Timeout Error

```
Error: Socket hang up
```

**Solution**: Increase SEND_INTERVAL in .env
```env
SEND_INTERVAL=10000  # 10 seconds instead of 5
```

### MongoDB Connection Error

```
Database connection lost
```

**Solution**: Ensure MongoDB is running and connection string is correct in backend `.env`

## Production Use with Real Hardware

To use with actual ESP32 hardware in production:

1. Flash ESP32 with Arduino/MicroPython code
2. Update WiFi credentials
3. Change backend URL to production API
4. Adjust sensor pins to match your hardware setup

See main README for ESP32 Arduino code example.

## Performance Metrics

- **CPU Usage**: < 1%
- **Memory Usage**: ~20-30 MB
- **Network**: ~1-2 KB per request
- **Uptime**: Can run indefinitely

## License

ISC License - See LICENSE file

---

**Version**: 1.0.0  
**Last Updated**: March 2026

## Notes

- Simulator uses predictable random generation for testing consistency
- All sensor ranges match real hardware specifications
- Data sent in JSON format matching backend expectations
- Suitable for development, testing, and demos
