import { MapContainer, TileLayer, Circle, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Flame, AlertTriangle, Map as MapIcon, TrendingUp } from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import PageHeader from '../components/Layout/PageHeader';
import StatCard from '../components/Cards/StatCard';
import { TemperatureWindChart } from '../components/Charts/ChartPanel';
import { wildfireHotspots } from '../data/mockData';

const fireIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const intensityColors = {
  low: { color: '#F59E0B', fill: '#F59E0B' },
  medium: { color: '#F97316', fill: '#F97316' },
  high: { color: '#EF4444', fill: '#EF4444' },
  critical: { color: '#DC2626', fill: '#DC2626' },
};

export default function WildfireMonitoring() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Wildfire Monitoring"
        subtitle="Fire hotspot detection, risk zones, and spread prediction"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard title="Active Fires" value="12" subtitle="3 critical zones" icon={Flame} color="red" />
        <StatCard title="Risk Level" value="High" subtitle="Western region" icon={AlertTriangle} color="yellow" />
        <StatCard title="Affected Area" value="8,490 ha" subtitle="Total burn area" icon={MapIcon} color="red" />
        <StatCard title="Predicted Spread" value="2,100 ha" subtitle="Next 48 hours" icon={TrendingUp} color="yellow" trend={15} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        <div className="glass rounded-2xl p-4 h-[450px] flex flex-col">
          <h3 className="text-sm font-semibold text-white mb-3">Fire Hotspot Map</h3>
          <div className="flex-1 rounded-xl overflow-hidden">
            <MapContainer center={[36, -120]} zoom={5} style={{ height: '100%', width: '100%' }} zoomControl={false}>
              <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" />
              {wildfireHotspots.map((spot) => {
                const colors = intensityColors[spot.intensity] || intensityColors.medium;
                return (
                  <Circle
                    key={spot.id}
                    center={[spot.lat, spot.lng]}
                    radius={30000}
                    pathOptions={{ color: colors.color, fillColor: colors.fill, fillOpacity: 0.3, weight: 2 }}
                  />
                );
              })}
              {wildfireHotspots.map((spot) => (
                <Marker key={`marker-${spot.id}`} position={[spot.lat, spot.lng]} icon={fireIcon}>
                  <Popup>
                    <div>
                      <p className="font-bold">Fire Hotspot #{spot.id}</p>
                      <p>Intensity: {spot.intensity}</p>
                      <p>Area: {spot.area}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
          <div className="flex gap-4 mt-3 text-xs">
            {Object.entries(intensityColors).map(([level, c]) => (
              <div key={level} className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full" style={{ background: c.color }} />
                <span className="text-gray-400 capitalize">{level}</span>
              </div>
            ))}
          </div>
        </div>
        <TemperatureWindChart />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { zone: 'Northern Sector', risk: 85, temp: '38°C', wind: '32 km/h' },
          { zone: 'Central Valley', risk: 62, temp: '35°C', wind: '18 km/h' },
          { zone: 'Coastal Range', risk: 41, temp: '28°C', wind: '45 km/h' },
        ].map((zone) => (
          <div key={zone.zone} className="glass rounded-2xl p-5">
            <h4 className="font-semibold text-white mb-3">{zone.zone}</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-400">Risk Score</span><span className="text-red-400 font-bold">{zone.risk}%</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Temperature</span><span className="text-white">{zone.temp}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Wind Speed</span><span className="text-white">{zone.wind}</span></div>
            </div>
            <div className="mt-3 h-2 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-yellow-500 to-red-500 rounded-full" style={{ width: `${zone.risk}%` }} />
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
