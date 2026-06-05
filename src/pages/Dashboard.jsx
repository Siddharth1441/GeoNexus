import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Waves, Leaf, CloudRain, Brain } from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import PageHeader from '../components/Layout/PageHeader';
import StatCard from '../components/Cards/StatCard';
import GeoMap from '../components/Map/GeoMap';
import {
  FloodRiskChart, CropHealthChart, WeatherTrendChart, AIPredictionChart,
} from '../components/Charts/ChartPanel';
import { dashboardStats } from '../data/mockData';
import { useDelayedData } from '../hooks/useApi';

export default function Dashboard() {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const { loading } = useDelayedData(dashboardStats, 600);

  return (
    <DashboardLayout>
      <PageHeader
        title="Intelligence Dashboard"
        subtitle="Real-time geospatial analytics and monitoring overview"
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
        <StatCard title="Total Regions" value={dashboardStats.totalRegions} icon={MapPin} color="blue" loading={loading} />
        <StatCard title="Flood Risk" value={`${dashboardStats.floodRisk}%`} icon={Waves} color="red" loading={loading} trend={12} />
        <StatCard title="Vegetation Index" value={`${dashboardStats.vegetationIndex}%`} icon={Leaf} color="green" loading={loading} trend={5} />
        <StatCard title="Weather Risk" value={`${dashboardStats.weatherRisk}%`} icon={CloudRain} color="yellow" loading={loading} trend={-3} />
        <StatCard title="AI Prediction Score" value={dashboardStats.aiPredictionScore} icon={Brain} color="purple" loading={loading} trend={8} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="xl:col-span-2 h-[400px] md:h-[500px]"
        >
          <GeoMap
            height="100%"
            onRegionSelect={setSelectedRegion}
            selectedRegion={selectedRegion}
          />
        </motion.div>

        <div className="space-y-4">
          {selectedRegion ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass rounded-2xl p-5"
            >
              <h3 className="text-lg font-semibold text-white mb-4">{selectedRegion.name}</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-400">Population</span><span className="text-white">{selectedRegion.population}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Area</span><span className="text-white">{selectedRegion.area}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Climate</span><span className="text-white">{selectedRegion.climate}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Agriculture</span><span className="text-white">{selectedRegion.agriculture}</span></div>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-800">
                <div className="text-center p-2 rounded-lg bg-red-500/10"><p className="text-xs text-gray-400">Flood Risk</p><p className="text-lg font-bold text-red-400">{selectedRegion.floodRisk}%</p></div>
                <div className="text-center p-2 rounded-lg bg-green-500/10"><p className="text-xs text-gray-400">Vegetation</p><p className="text-lg font-bold text-green-400">{selectedRegion.vegetation}%</p></div>
                <div className="text-center p-2 rounded-lg bg-yellow-500/10"><p className="text-xs text-gray-400">Weather Risk</p><p className="text-lg font-bold text-yellow-400">{selectedRegion.weatherRisk}%</p></div>
                <div className="text-center p-2 rounded-lg bg-purple-500/10"><p className="text-xs text-gray-400">AI Score</p><p className="text-lg font-bold text-purple-400">{selectedRegion.aiScore}</p></div>
              </div>
            </motion.div>
          ) : (
            <div className="glass rounded-2xl p-5 flex items-center justify-center h-full min-h-[200px]">
              <p className="text-gray-500 text-sm text-center">Click a region on the map to view detailed analytics</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FloodRiskChart />
        <CropHealthChart />
        <WeatherTrendChart />
        <AIPredictionChart />
      </div>
    </DashboardLayout>
  );
}
