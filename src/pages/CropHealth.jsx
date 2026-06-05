import { Sprout, Droplets, TrendingUp, BarChart3 } from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import PageHeader from '../components/Layout/PageHeader';
import StatCard from '../components/Cards/StatCard';
import MetricCard from '../components/Cards/MetricCard';
import { NDVITrendChart, MoistureTrendChart, CropGrowthChart } from '../components/Charts/ChartPanel';

export default function CropHealth() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Crop Health"
        subtitle="Agricultural intelligence with NDVI analysis and yield prediction"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard title="NDVI Score" value="0.78" subtitle="Healthy vegetation" icon={Sprout} color="green" trend={8} />
        <StatCard title="Crop Condition" value="Good" subtitle="Above seasonal average" icon={BarChart3} color="green" />
        <StatCard title="Moisture Level" value="62%" subtitle="Optimal range" icon={Droplets} color="blue" />
        <StatCard title="Yield Prediction" value="+12%" subtitle="vs. last season" icon={TrendingUp} color="green" trend={12} />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <MetricCard label="Wheat" value="0.82" unit="NDVI" color="text-green-400" />
        <MetricCard label="Rice" value="0.75" unit="NDVI" color="text-green-400" />
        <MetricCard label="Cotton" value="0.68" unit="NDVI" color="text-yellow-400" />
        <MetricCard label="Maize" value="0.71" unit="NDVI" color="text-green-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <NDVITrendChart />
        <MoistureTrendChart />
        <CropGrowthChart />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {[
          { crop: 'Rice Paddies', health: 88, moisture: 72, yield: '+15%', status: 'Excellent' },
          { crop: 'Wheat Fields', health: 82, moisture: 58, yield: '+10%', status: 'Good' },
          { crop: 'Cotton Belt', health: 71, moisture: 45, yield: '+5%', status: 'Fair' },
          { crop: 'Sugarcane', health: 85, moisture: 65, yield: '+18%', status: 'Excellent' },
        ].map((item) => (
          <div key={item.crop} className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-white">{item.crop}</h4>
              <span className="text-xs px-2.5 py-1 rounded-lg bg-green-500/10 text-green-400">{item.status}</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              <div><p className="text-gray-400 text-xs">Health</p><p className="text-green-400 font-bold text-lg">{item.health}%</p></div>
              <div><p className="text-gray-400 text-xs">Moisture</p><p className="text-blue-400 font-bold text-lg">{item.moisture}%</p></div>
              <div><p className="text-gray-400 text-xs">Yield</p><p className="text-white font-bold text-lg">{item.yield}</p></div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
