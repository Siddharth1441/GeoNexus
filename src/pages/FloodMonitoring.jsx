import { motion } from 'framer-motion';
import { AlertTriangle, Users, Shield } from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import PageHeader from '../components/Layout/PageHeader';
import StatCard from '../components/Cards/StatCard';
import GeoMap from '../components/Map/GeoMap';
import { HistoricalFloodChart } from '../components/Charts/ChartPanel';
import { affectedDistricts } from '../data/mockData';

const riskColors = {
  Critical: 'text-red-400 bg-red-500/10',
  High: 'text-orange-400 bg-orange-500/10',
  Moderate: 'text-yellow-400 bg-yellow-500/10',
  Low: 'text-green-400 bg-green-500/10',
};

export default function FloodMonitoring() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Flood Monitoring"
        subtitle="Real-time flood risk assessment and early warning system"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard title="Risk Level" value="High" subtitle="Regional average: 68%" icon={AlertTriangle} color="red" />
        <StatCard title="Affected Population" value="1.27M" subtitle="Across 6 districts" icon={Users} color="yellow" />
        <StatCard title="Warning Status" value="Active" subtitle="Flood Watch in effect" icon={Shield} color="red" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-[400px]">
          <div className="glass rounded-2xl p-4 h-full flex flex-col">
            <h3 className="text-sm font-semibold text-white mb-3">Flood Risk Heatmap</h3>
            <div className="flex-1 relative">
              <GeoMap height="100%" showControls={false} />
              <div className="absolute bottom-4 left-4 glass rounded-lg p-3 z-[1000]">
                <p className="text-xs text-gray-400 mb-2">Risk Index</p>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 rounded-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" />
                  <span className="text-xs text-gray-400">Low → High</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        <HistoricalFloodChart />
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-800">
          <h3 className="text-sm font-semibold text-white">Affected Districts</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-gray-800">
                <th className="text-left px-5 py-3 font-medium">District</th>
                <th className="text-left px-5 py-3 font-medium">Risk Level</th>
                <th className="text-left px-5 py-3 font-medium">Population</th>
                <th className="text-left px-5 py-3 font-medium">Warning Status</th>
              </tr>
            </thead>
            <tbody>
              {affectedDistricts.map((row) => (
                <tr key={row.district} className="border-b border-gray-800/50 hover:bg-white/5 transition-colors">
                  <td className="px-5 py-3 text-white font-medium">{row.district}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${riskColors[row.risk]}`}>
                      {row.risk}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-gray-300">{row.population}</td>
                  <td className="px-5 py-3 text-gray-400">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
