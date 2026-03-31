# Frontend Dashboard - Air Quality Monitoring System

Modern React + Vite dashboard for real-time air quality monitoring.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

Dashboard runs on `http://localhost:5173`

## Environment Variables

Create `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

For production:
```env
VITE_API_URL=https://your-backend-api.com/api
```

## Project Structure

```
src/
├── main.jsx                  # React entry point
├── App.jsx                   # Root component
├── components/
│   ├── DataCard.jsx         # Metric display
│   ├── AlertBox.jsx         # Alert status
│   └── Chart.jsx            # Chart components
├── pages/
│   └── Dashboard.jsx        # Main dashboard
├── services/
│   └── api.js               # API client
└── styles/
    ├── App.css              # Global styles
    ├── Dashboard.css        # Dashboard styles
    ├── DataCard.css         # Card styles
    ├── AlertBox.css         # Alert styles
    └── Chart.css            # Chart styles
```

## Components

### DataCard
Displays a single metric with icon and value.

```jsx
<DataCard 
  title="Air Quality"
  value={85}
  unit="AQI"
  icon="💨"
  status="moderate"
/>
```

### AlertBox
Shows AQI status and health risk classification.

```jsx
<AlertBox 
  classification={classificationObj}
  alertTriggered={true}
  aqi={180}
/>
```

### Charts
- `AQITrendChart` - Shows AQI over time
- `ClimateTrendChart` - Shows temperature and humidity trends

## Features

- ✅ Live data polling every 5 seconds
- ✅ Responsive design (mobile-friendly)
- ✅ Real-time alerts
- ✅ Interactive charts
- ✅ Historical data visualization
- ✅ Statistical summaries
- ✅ Automatic error handling
- ✅ Connection status indicator
- ✅ Dark/Light theme ready

## API Integration

The `api.js` service handles all backend communication:

```javascript
import * as api from './services/api';

// Get latest reading
const data = await api.getLatestData();

// Get historical data
const history = await api.getHistoricalData(100, 0, 24);

// Get statistics
const stats = await api.getStatistics(24);

// Get alerts
const alerts = await api.getAlerts(50, 0);
```

## Styling

Built with CSS3 and CSS Variables for easy customization:

```css
:root {
  --color-primary: #667eea;
  --color-success: #28a745;
  --color-warning: #ffc107;
  --color-danger: #dc3545;
}
```

## Responsive Design

- Desktop (1024px+) - 4 column grid
- Tablet (768px-1024px) - 2 column grid
- Mobile (480px-768px) - 1 column
- Small mobile (<480px) - Full width

## Building for Production

```bash
# Create optimized build
npm run build

# Output goes to dist/ folder
# Deploy to Vercel, Netlify, or any static host
```

### Deployment to Vercel

1. Push to GitHub
2. Sign up at Vercel.com
3. Select repository
4. Set `VITE_API_URL` environment variable
5. Deploy!

### Deployment to Netlify

1. Push to GitHub
2. Sign up at Netlify.com
3. Select repository
4. Set build command: `npm run build`
5. Set publish directory: `dist`
6. Add environment variable `VITE_API_URL`
7. Deploy!

## Performance Optimizations

- ✅ Vite for fast HMR and builds
- ✅ React.lazy() for code splitting (can be added)
- ✅ Memoization for expensive components (can be added)
- ✅ Recharts for performant charting
- ✅ CSS-in-JS minimization

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

ISC License - See LICENSE file

---

**Version**: 1.0.0  
**Last Updated**: March 2026
