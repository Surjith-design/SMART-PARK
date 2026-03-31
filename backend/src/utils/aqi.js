/**
 * AQI (Air Quality Index) Calculation Utility
 * Converts PPM (Parts Per Million) values to AQI score
 */

/**
 * Calculate AQI from PPM value
 * Formula based on EPA standards:
 * AQI = (Ih - Il) / (BPh - BPl) * (Cp - BPl) + Il
 */
export const calculateAQI = (ppm) => {
  let aqi;

  if (ppm <= 50) {
    // Good (50 PPM or less)
    aqi = (ppm / 50) * 50;
  } else if (ppm <= 100) {
    // Moderate (50-100 PPM)
    aqi = ((ppm - 50) / 50) * 50 + 50;
  } else if (ppm <= 150) {
    // Unhealthy for Sensitive Groups (100-150 PPM)
    aqi = ((ppm - 100) / 50) * 50 + 100;
  } else if (ppm <= 200) {
    // Unhealthy (150-200 PPM)
    aqi = ((ppm - 150) / 50) * 50 + 150;
  } else {
    // Very Unhealthy (200+ PPM)
    aqi = 200 + (ppm - 200) * 0.5;
  }

  return Math.round(aqi);
};

/**
 * Get AQI classification based on score
 */
export const getAQIClassification = (aqi) => {
  if (aqi <= 50) return { status: 'Good', color: 'green', risk: 'Air quality is satisfactory' };
  if (aqi <= 100) return { status: 'Moderate', color: 'yellow', risk: 'Acceptable for most' };
  if (aqi <= 150) return { status: 'Unhealthy for Sensitive Groups', color: 'orange', risk: 'Sensitive individuals may experience effects' };
  if (aqi <= 200) return { status: 'Unhealthy', color: 'red', risk: 'General public may begin to experience effects' };
  return { status: 'Very Unhealthy', color: 'darkred', risk: 'Health alert: the entire population is more likely to be affected' };
};

/**
 * Calculate trend (increasing or decreasing)
 * Compares current reading with previous reading
 */
export const calculateTrend = (currentAQI, previousAQI) => {
  if (!previousAQI) return 'stable';
  const difference = currentAQI - previousAQI;

  if (difference > 10) return 'increasing';
  if (difference < -10) return 'decreasing';
  return 'stable';
};
