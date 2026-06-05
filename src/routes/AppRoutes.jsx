import { Routes, Route, Navigate } from 'react-router-dom';
import Home from '../pages/Home';
import Dashboard from '../pages/Dashboard';
import Maps from '../pages/Maps';
import Analytics from '../pages/Analytics';
import FloodMonitoring from '../pages/FloodMonitoring';
import WildfireMonitoring from '../pages/WildfireMonitoring';
import CropHealth from '../pages/CropHealth';
import Weather from '../pages/Weather';
import Predictions from '../pages/Predictions';
import Settings from '../pages/Settings';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/maps" element={<Maps />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/flood-monitoring" element={<FloodMonitoring />} />
      <Route path="/wildfire-monitoring" element={<WildfireMonitoring />} />
      <Route path="/crop-health" element={<CropHealth />} />
      <Route path="/weather" element={<Weather />} />
      <Route path="/predictions" element={<Predictions />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
