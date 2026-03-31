/**
 * Dashboard Page Component - MODERN FUNKY VERSION
 * Real-time air quality monitoring with animations
 */

import React, { useState, useEffect } from 'react';
import DataCard from '../components/DataCard';
import * as api from '../services/api';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [latestData, setLatestData] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updateCount, setUpdateCount] = useState(0);

  const fetchData = async () => {
    try {
      setError(null);
      const latest = await api.getLatestData();
      
      if (latest) {
        setLatestData(latest);
        setHistoricalData(prev => [...prev, latest].slice(-50));
        setUpdateCount(c => c + 1);
      }
    } catch (err) {
      setError('Connection issue - retrying...');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const getQualityStatus = (value) => {
    if (value <= 50) return { label: '🌿 GOOD', color: '#00ff00', class: 'good' };
    if (value <= 100) return { label: '😐 MODERATE', color: '#ffff00', class: 'moderate' };
    if (value <= 150) return { label: '⚠️ UNHEALTHY', color: '#ff8800', class: 'unhealthy' };
    return { label: '🔴 DANGER', color: '#ff0000', class: 'danger' };
  };

  const status = latestData ? getQualityStatus(latestData.airQuality) : null;

  return (
    <div className="dashboard-modern">
      {/* HEADER */}
      <div className="header-funky">
        <h1>🌍 AIR QUALITY MONITOR</h1>
        <p className="subtitle">Real-time Sensor Data • Live Updates</p>
      </div>

      {/* MAIN STATUS CARD - BIG & BOLD */}
      {latestData && status && (
        <div className={`status-card-big ${status.class}`}>
          <div className="pulse-ring"></div>
          <div className="quality-number">
            <span className="big-aq">{latestData.airQuality?.toFixed(1)}</span>
            <span className="unit">PPM</span>
          </div>
          <h2 className="quality-label">{status.label}</h2>
          <p className="last-update">Updated {updateCount} times</p>
        </div>
      )}

      {/* 3 CARDS ROW */}
      <div className="cards-grid">
        {latestData ? (
          <>
            <div className="metric-card temperature">
              <div className="card-icon">🌡️</div>
              <h3>Temperature</h3>
              <p className="value">{latestData.temperature?.toFixed(1)}°C</p>
            </div>

            <div className="metric-card humidity">
              <div className="card-icon">💧</div>
              <h3>Humidity</h3>
              <p className="value">{latestData.humidity?.toFixed(1)}%</p>
            </div>

            <div className="metric-card airquality">
              <div className="card-icon">💨</div>
              <h3>Air Quality</h3>
              <p className="value">{latestData.airQuality?.toFixed(1)} PPM</p>
            </div>
          </>
        ) : (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Connecting to sensors...</p>
          </div>
        )}
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="error-banner">
          <span>⚠️ {error}</span>
        </div>
      )}

      {/* FOOTER STATS */}
      {historicalData.length > 0 && (
        <div className="stats-footer">
          <div className="stat">
            <span className="label">Readings Received:</span>
            <span className="value">{historicalData.length}</span>
          </div>
          <div className="stat">
            <span className="label">Updates/5s:</span>
            <span className="value">{updateCount}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
