import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Map,
  BarChart3,
  Waves,
  Flame,
  Sprout,
  CloudSun,
  Brain,
  Settings,
  Globe2,
  X,
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/maps', label: 'Maps', icon: Map },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/flood-monitoring', label: 'Flood Monitoring', icon: Waves },
  { to: '/wildfire-monitoring', label: 'Wildfire Monitoring', icon: Flame },
  { to: '/crop-health', label: 'Crop Health', icon: Sprout },
  { to: '/weather', label: 'Weather', icon: CloudSun },
  { to: '/predictions', label: 'Predictions', icon: Brain },
  { to: '/settings', label: 'Settings', icon: Settings },
];

function NavContent({ onNavigate }) {
  return (
    <>
      <div className="flex items-center gap-3 px-4 py-6 border-b border-gray-800">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Globe2 className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="font-bold text-white text-lg leading-tight">GeoNexus</h2>
          <p className="text-xs text-gray-500">Intelligence Platform</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-gray-800">
        <div className="glass-light rounded-xl p-3">
          <p className="text-xs text-gray-500">System Status</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-green-400 font-medium">All Systems Operational</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 bg-[#111827] border-r border-gray-800 shrink-0">
        <NavContent />
      </aside>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-64 bg-[#111827] border-r border-gray-800 z-50 flex flex-col lg:hidden"
            >
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              <NavContent onNavigate={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
