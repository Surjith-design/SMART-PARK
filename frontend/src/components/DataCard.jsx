/**
 * DataCard Component
 * Displays a single metric (AQI, Temperature, or Humidity)
 */

import React from 'react';
import '../styles/DataCard.css';

export const DataCard = ({ 
  title, 
  value, 
  unit, 
  icon, 
  status = 'normal',
  description = ''
}) => {
  return (
    <div className={`data-card data-card--${status}`}>
      <div className="data-card__icon">{icon}</div>
      <div className="data-card__content">
        <h3 className="data-card__title">{title}</h3>
        <div className="data-card__value">
          {typeof value === 'number' ? value.toFixed(1) : value}
          <span className="data-card__unit">{unit}</span>
        </div>
        {description && (
          <p className="data-card__description">{description}</p>
        )}
      </div>
    </div>
  );
};

export default DataCard;
