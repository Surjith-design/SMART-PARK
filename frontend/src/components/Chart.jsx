/**
 * Chart Component
 * Displays real-time charts using Recharts
 */

import React from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import '../styles/Chart.css';

/**
 * AQI Trend Chart - Shows AQI changes over time
 */
export const AQITrendChart = ({ data = [] }) => {
  if (!data || data.length === 0) {
    return (
      <div className="chart-container">
        <p className="chart-placeholder">No data available yet</p>
      </div>
    );
  }

  // Format data for chart
  const chartData = data.map(item => ({
    time: new Date(item.timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    }),
    aqi: item.aqi,
    timestamp: new Date(item.timestamp).getTime()
  }));

  return (
    <div className="chart-container">
      <h3 className="chart-title">AQI Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorAQI" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ff6b6b" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#ff6b6b" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Area 
            type="monotone" 
            dataKey="aqi" 
            stroke="#ff6b6b" 
            fillOpacity={1} 
            fill="url(#colorAQI)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

/**
 * Temperature & Humidity Chart - Shows climate data over time
 */
export const ClimateTrendChart = ({ data = [] }) => {
  if (!data || data.length === 0) {
    return (
      <div className="chart-container">
        <p className="chart-placeholder">No data available yet</p>
      </div>
    );
  }

  // Format data for chart
  const chartData = data.map(item => ({
    time: new Date(item.timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit'
    }),
    temperature: item.temperature,
    humidity: item.humidity
  }));

  return (
    <div className="chart-container">
      <h3 className="chart-title">Temperature & Humidity Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="temperature" 
            stroke="#ff9f43" 
            name="Temp (°C)"
            strokeWidth={2}
          />
          <Line 
            type="monotone" 
            dataKey="humidity" 
            stroke="#4ecdc4" 
            name="Humidity (%)"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default { AQITrendChart, ClimateTrendChart };
