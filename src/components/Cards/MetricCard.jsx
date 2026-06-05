import { motion } from 'framer-motion';

export default function MetricCard({ label, value, unit, color = 'text-blue-400', loading }) {
  if (loading) {
    return (
      <div className="glass rounded-xl p-4 animate-pulse">
        <div className="h-3 bg-gray-700 rounded w-2/3 mb-2" />
        <div className="h-6 bg-gray-700 rounded w-1/2" />
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="glass rounded-xl p-4 text-center"
    >
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <p className={`text-xl font-bold ${color}`}>
        {value}
        {unit && <span className="text-sm font-normal text-gray-500 ml-1">{unit}</span>}
      </p>
    </motion.div>
  );
}
