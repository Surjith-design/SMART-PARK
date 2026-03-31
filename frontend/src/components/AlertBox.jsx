/**
 * AlertBox Component
 * Displays air quality alert status and warnings
 */

import React from 'react';
import '../styles/AlertBox.css';

export const AlertBox = ({ 
  classification = {}, 
  alertTriggered = false,
  aqi = 0 
}) => {
  const getAlertIcon = (status) => {
    switch (status) {
      case 'Good':
        return '✓';
      case 'Moderate':
        return '⚠';
      case 'Unhealthy for Sensitive Groups':
        return '⚠⚠';
      case 'Unhealthy':
        return '🚨';
      case 'Very Unhealthy':
        return '⛔';
      default:
        return 'ℹ';
    }
  };

  return (
    <div className={`alert-box alert-box--${classification.status?.toLowerCase().replace(/\s+/g, '-') || 'unknown'}`}>
      <div className="alert-box__header">
        <span className="alert-box__icon">
          {getAlertIcon(classification.status)}
        </span>
        <h2 className="alert-box__status">
          {classification.status || 'Unknown Status'}
        </h2>
      </div>

      <div className="alert-box__aqi">
        <span className="alert-box__aqi-label">AQI Score:</span>
        <span className="alert-box__aqi-value">{aqi}</span>
      </div>

      <p className="alert-box__description">
        {classification.risk || 'Monitoring air quality...'}
      </p>

      {alertTriggered && (
        <div className="alert-box__alert-banner">
          ⚠️ ALERT: Air quality has exceeded safe threshold!
        </div>
      )}
    </div>
  );
};

export default AlertBox;
