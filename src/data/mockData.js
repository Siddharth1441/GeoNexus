export const regions = [
  {
    id: 1,
    name: 'Northern Plains',
    lat: 28.6139,
    lng: 77.209,
    population: '2.4M',
    area: '45,200 km²',
    climate: 'Semi-arid, 22°C avg',
    agriculture: 'Wheat, Rice, Cotton',
    floodRisk: 72,
    vegetation: 65,
    weatherRisk: 45,
    aiScore: 78,
  },
  {
    id: 2,
    name: 'Coastal Delta',
    lat: 19.076,
    lng: 72.8777,
    population: '4.1M',
    area: '12,800 km²',
    climate: 'Tropical, 28°C avg',
    agriculture: 'Rice, Coconut, Fisheries',
    floodRisk: 89,
    vegetation: 82,
    weatherRisk: 67,
    aiScore: 65,
  },
  {
    id: 3,
    name: 'Western Highlands',
    lat: 23.0225,
    lng: 72.5714,
    population: '1.8M',
    area: '38,500 km²',
    climate: 'Arid, 32°C avg',
    agriculture: 'Millet, Groundnut',
    floodRisk: 23,
    vegetation: 41,
    weatherRisk: 78,
    aiScore: 52,
  },
  {
    id: 4,
    name: 'Eastern Forest Belt',
    lat: 26.8467,
    lng: 80.9462,
    population: '3.2M',
    area: '52,100 km²',
    climate: 'Humid subtropical, 25°C avg',
    agriculture: 'Tea, Sugarcane, Maize',
    floodRisk: 56,
    vegetation: 91,
    weatherRisk: 34,
    aiScore: 88,
  },
  {
    id: 5,
    name: 'Southern Peninsula',
    lat: 13.0827,
    lng: 80.2707,
    population: '5.6M',
    area: '28,400 km²',
    climate: 'Tropical wet, 30°C avg',
    agriculture: 'Rice, Spices, Rubber',
    floodRisk: 45,
    vegetation: 76,
    weatherRisk: 52,
    aiScore: 71,
  },
];

export const dashboardStats = {
  totalRegions: 247,
  floodRisk: 68,
  vegetationIndex: 74,
  weatherRisk: 42,
  aiPredictionScore: 82,
};

export const floodRiskData = [
  { month: 'Jan', risk: 32, historical: 28 },
  { month: 'Feb', risk: 38, historical: 35 },
  { month: 'Mar', risk: 45, historical: 42 },
  { month: 'Apr', risk: 58, historical: 52 },
  { month: 'May', risk: 72, historical: 65 },
  { month: 'Jun', risk: 85, historical: 78 },
  { month: 'Jul', risk: 92, historical: 88 },
  { month: 'Aug', risk: 88, historical: 82 },
  { month: 'Sep', risk: 75, historical: 70 },
  { month: 'Oct', risk: 55, historical: 48 },
  { month: 'Nov', risk: 40, historical: 38 },
  { month: 'Dec', risk: 35, historical: 32 },
];

export const cropHealthData = [
  { month: 'Jan', ndvi: 0.42, health: 65 },
  { month: 'Feb', ndvi: 0.48, health: 68 },
  { month: 'Mar', ndvi: 0.55, health: 72 },
  { month: 'Apr', ndvi: 0.62, health: 78 },
  { month: 'May', ndvi: 0.71, health: 82 },
  { month: 'Jun', ndvi: 0.78, health: 85 },
  { month: 'Jul', ndvi: 0.82, health: 88 },
  { month: 'Aug', ndvi: 0.79, health: 86 },
  { month: 'Sep', ndvi: 0.74, health: 83 },
  { month: 'Oct', ndvi: 0.68, health: 79 },
  { month: 'Nov', ndvi: 0.58, health: 74 },
  { month: 'Dec', ndvi: 0.45, health: 67 },
];

export const weatherTrendData = [
  { day: 'Mon', temp: 28, humidity: 65, rainfall: 12 },
  { day: 'Tue', temp: 30, humidity: 58, rainfall: 5 },
  { day: 'Wed', temp: 32, humidity: 52, rainfall: 0 },
  { day: 'Thu', temp: 31, humidity: 55, rainfall: 8 },
  { day: 'Fri', temp: 29, humidity: 68, rainfall: 25 },
  { day: 'Sat', temp: 27, humidity: 72, rainfall: 42 },
  { day: 'Sun', temp: 26, humidity: 75, rainfall: 38 },
];

export const aiPredictionData = [
  { week: 'W1', flood: 45, wildfire: 22, crop: 78, weather: 35 },
  { week: 'W2', flood: 52, wildfire: 28, crop: 75, weather: 42 },
  { week: 'W3', flood: 68, wildfire: 35, crop: 72, weather: 55 },
  { week: 'W4', flood: 75, wildfire: 42, crop: 68, weather: 62 },
  { week: 'W5', flood: 82, wildfire: 48, crop: 65, weather: 58 },
  { week: 'W6', flood: 78, wildfire: 52, crop: 70, weather: 48 },
];

export const affectedDistricts = [
  { district: 'Coastal Delta North', risk: 'Critical', population: '420,000', status: 'Evacuation Advisory' },
  { district: 'River Basin East', risk: 'High', population: '285,000', status: 'Flood Warning' },
  { district: 'Lowland Central', risk: 'High', population: '198,000', status: 'Flood Watch' },
  { district: 'Marshland South', risk: 'Moderate', population: '156,000', status: 'Alert' },
  { district: 'Delta West', risk: 'Moderate', population: '124,000', status: 'Monitoring' },
  { district: 'Floodplain North', risk: 'Low', population: '89,000', status: 'Advisory' },
];

export const historicalFloodData = [
  { year: '2019', events: 12, damage: 45 },
  { year: '2020', events: 18, damage: 72 },
  { year: '2021', events: 15, damage: 58 },
  { year: '2022', events: 22, damage: 85 },
  { year: '2023', events: 19, damage: 68 },
  { year: '2024', events: 25, damage: 92 },
  { year: '2025', events: 14, damage: 48 },
];

export const wildfireHotspots = [
  { id: 1, lat: 34.0522, lng: -118.2437, intensity: 'high', area: '2,400 ha' },
  { id: 2, lat: 37.7749, lng: -122.4194, intensity: 'medium', area: '890 ha' },
  { id: 3, lat: 36.7783, lng: -119.4179, intensity: 'critical', area: '5,200 ha' },
];

export const temperatureData = [
  { hour: '00:00', temp: 18, wind: 12 },
  { hour: '04:00', temp: 15, wind: 18 },
  { hour: '08:00', temp: 22, wind: 25 },
  { hour: '12:00', temp: 35, wind: 32 },
  { hour: '16:00', temp: 38, wind: 28 },
  { hour: '20:00', temp: 28, wind: 15 },
];

export const ndviTrendData = [
  { week: 'W1', ndvi: 0.45 },
  { week: 'W2', ndvi: 0.52 },
  { week: 'W3', ndvi: 0.58 },
  { week: 'W4', ndvi: 0.65 },
  { week: 'W5', ndvi: 0.72 },
  { week: 'W6', ndvi: 0.78 },
  { week: 'W7', ndvi: 0.75 },
  { week: 'W8', ndvi: 0.71 },
];

export const moistureTrendData = [
  { week: 'W1', moisture: 42 },
  { week: 'W2', moisture: 48 },
  { week: 'W3', moisture: 55 },
  { week: 'W4', moisture: 62 },
  { week: 'W5', moisture: 58 },
  { week: 'W6', moisture: 52 },
  { week: 'W7', moisture: 48 },
  { week: 'W8', moisture: 45 },
];

export const cropGrowthData = [
  { month: 'Jan', growth: 15 },
  { month: 'Feb', growth: 22 },
  { month: 'Mar', growth: 35 },
  { month: 'Apr', growth: 48 },
  { month: 'May', growth: 62 },
  { month: 'Jun', growth: 78 },
  { month: 'Jul', growth: 85 },
  { month: 'Aug', growth: 82 },
];

export const weatherForecast = [
  { day: 'Mon', high: 32, low: 24, condition: 'Partly Cloudy', icon: 'cloud-sun', rain: 20 },
  { day: 'Tue', high: 34, low: 26, condition: 'Sunny', icon: 'sun', rain: 5 },
  { day: 'Wed', high: 33, low: 25, condition: 'Thunderstorm', icon: 'cloud-lightning', rain: 85 },
  { day: 'Thu', high: 29, low: 22, condition: 'Heavy Rain', icon: 'cloud-rain', rain: 95 },
  { day: 'Fri', high: 28, low: 21, condition: 'Rain', icon: 'cloud-drizzle', rain: 70 },
  { day: 'Sat', high: 30, low: 23, condition: 'Cloudy', icon: 'cloud', rain: 30 },
  { day: 'Sun', high: 31, low: 24, condition: 'Clear', icon: 'sun', rain: 10 },
];

export const weatherAlerts = [
  { type: 'warning', title: 'Flood Watch', message: 'Heavy rainfall expected in coastal regions within 48 hours.', time: '2h ago' },
  { type: 'danger', title: 'Heat Advisory', message: 'Temperatures exceeding 40°C in western highlands.', time: '5h ago' },
  { type: 'info', title: 'Wind Alert', message: 'Strong winds (45 km/h) forecast for delta region.', time: '8h ago' },
];

export const aiPredictions = [
  {
    id: 1,
    type: 'Flood',
    probability: 78,
    confidence: 92,
    risk: 'High',
    timeframe: '72 hours',
    recommendation: 'Deploy early warning systems in coastal delta. Pre-position emergency supplies.',
  },
  {
    id: 2,
    type: 'Wildfire',
    probability: 45,
    confidence: 85,
    risk: 'Moderate',
    timeframe: '5 days',
    recommendation: 'Increase patrol frequency in western highlands. Restrict open burning.',
  },
  {
    id: 3,
    type: 'Crop Yield',
    probability: 82,
    confidence: 88,
    risk: 'Low',
    timeframe: 'Season',
    recommendation: 'Favorable conditions for rice cultivation. Optimize irrigation schedules.',
  },
  {
    id: 4,
    type: 'Weather Anomaly',
    probability: 62,
    confidence: 79,
    risk: 'Moderate',
    timeframe: '48 hours',
    recommendation: 'Unusual temperature gradient detected. Monitor atmospheric pressure.',
  },
];

export const features = [
  { title: 'Interactive Maps', description: 'Explore geospatial data with multi-layer interactive mapping.', icon: 'Map' },
  { title: 'Satellite Intelligence', description: 'Real-time satellite imagery and remote sensing analytics.', icon: 'Satellite' },
  { title: 'AI Analytics', description: 'Machine learning powered insights and pattern detection.', icon: 'Brain' },
  { title: 'Flood Detection', description: 'Early warning flood monitoring with risk assessment.', icon: 'Waves' },
  { title: 'Wildfire Monitoring', description: 'Fire hotspot detection and spread prediction models.', icon: 'Flame' },
  { title: 'Crop Health Monitoring', description: 'NDVI analysis and agricultural intelligence dashboards.', icon: 'Sprout' },
  { title: 'Weather Intelligence', description: 'Hyperlocal weather forecasting and anomaly detection.', icon: 'CloudSun' },
  { title: 'Predictive Analytics', description: 'AI-driven predictions for proactive decision making.', icon: 'TrendingUp' },
];

export const technologies = [
  'React', 'FastAPI', 'Python', 'GIS', 'Leaflet', 'Satellite Systems', 'AI Models',
];
