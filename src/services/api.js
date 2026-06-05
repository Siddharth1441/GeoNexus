import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.geonexus.io/v1',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('geonexus-token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('[GeoNexus API]', error.message);
    return Promise.reject(error);
  }
);

export const endpoints = {
  dashboard: '/dashboard',
  regions: '/regions',
  flood: '/monitoring/flood',
  wildfire: '/monitoring/wildfire',
  crop: '/monitoring/crop',
  weather: '/monitoring/weather',
  predictions: '/ai/predictions',
  analytics: '/analytics',
};

export async function fetchDashboard() {
  const { data } = await api.get(endpoints.dashboard);
  return data;
}

export async function fetchRegions() {
  const { data } = await api.get(endpoints.regions);
  return data;
}

export async function fetchFloodData() {
  const { data } = await api.get(endpoints.flood);
  return data;
}

export async function fetchWildfireData() {
  const { data } = await api.get(endpoints.wildfire);
  return data;
}

export async function fetchCropData() {
  const { data } = await api.get(endpoints.crop);
  return data;
}

export async function fetchWeatherData() {
  const { data } = await api.get(endpoints.weather);
  return data;
}

export async function fetchPredictions() {
  const { data } = await api.get(endpoints.predictions);
  return data;
}

export default api;
