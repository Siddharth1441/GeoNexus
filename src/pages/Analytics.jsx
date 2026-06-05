import DashboardLayout from '../components/Layout/DashboardLayout';
import PageHeader from '../components/Layout/PageHeader';
import StatCard from '../components/Cards/StatCard';
import {
  FloodRiskChart, CropHealthChart, WeatherTrendChart, AIPredictionChart,
} from '../components/Charts/ChartPanel';
import { dashboardStats } from '../data/mockData';
import { MapPin, Waves, Leaf, CloudRain, Brain } from 'lucide-react';

export default function Analytics() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Analytics"
        subtitle="Comprehensive geospatial data analysis and insights"
      />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
        <StatCard title="Total Regions" value={dashboardStats.totalRegions} icon={MapPin} color="blue" />
        <StatCard title="Flood Risk" value={`${dashboardStats.floodRisk}%`} icon={Waves} color="red" trend={12} />
        <StatCard title="Vegetation Index" value={`${dashboardStats.vegetationIndex}%`} icon={Leaf} color="green" trend={5} />
        <StatCard title="Weather Risk" value={`${dashboardStats.weatherRisk}%`} icon={CloudRain} color="yellow" trend={-3} />
        <StatCard title="AI Prediction Score" value={dashboardStats.aiPredictionScore} icon={Brain} color="purple" trend={8} />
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
