import { motion } from 'framer-motion';
import { Brain, Waves, Flame, Sprout, CloudSun, Shield, Sparkles } from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import PageHeader from '../components/Layout/PageHeader';
import { AIPredictionChart } from '../components/Charts/ChartPanel';
import { aiPredictions } from '../data/mockData';

const typeIcons = {
  Flood: Waves,
  Wildfire: Flame,
  'Crop Yield': Sprout,
  'Weather Anomaly': CloudSun,
};

const riskColors = {
  High: 'text-red-400 bg-red-500/10 border-red-500/20',
  Moderate: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  Low: 'text-green-400 bg-green-500/10 border-green-500/20',
};

export default function Predictions() {
  return (
    <DashboardLayout>
      <PageHeader
        title="AI Predictions"
        subtitle="Machine learning powered geospatial intelligence and forecasting"
      />

      <div className="relative mb-8 overflow-hidden rounded-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-blue-600/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="relative glass p-6 md:p-8 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Brain className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              GeoNexus AI Engine <Sparkles className="w-5 h-5 text-blue-400" />
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Neural network models analyzing 2.4M data points across 247 regions
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {aiPredictions.map((pred, i) => {
          const Icon = typeIcons[pred.type] || Brain;
          return (
            <motion.div
              key={pred.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 border border-gray-800/50 hover:border-blue-500/20 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{pred.type}</h3>
                    <p className="text-xs text-gray-500">Timeframe: {pred.timeframe}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${riskColors[pred.risk]}`}>
                  {pred.risk} Risk
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Probability</p>
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold text-white">{pred.probability}%</span>
                  </div>
                  <div className="mt-2 h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pred.probability}%` }}
                      transition={{ duration: 1, delay: i * 0.15 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Confidence Score</p>
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-green-400" />
                    <span className="text-3xl font-bold text-green-400">{pred.confidence}%</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
                <p className="text-xs text-blue-400 font-medium mb-1">AI Recommendation</p>
                <p className="text-sm text-gray-300 leading-relaxed">{pred.recommendation}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <AIPredictionChart />
    </DashboardLayout>
  );
}
