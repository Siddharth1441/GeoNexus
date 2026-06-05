import { useState } from 'react';
import { User, Map, Palette, Bell, Shield } from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import PageHeader from '../components/Layout/PageHeader';
import { useTheme } from '../context/ThemeContext';

export default function Settings() {
  const { darkMode, toggleDarkMode, mapPreferences, updateMapPreferences } = useTheme();
  const [notifications, setNotifications] = useState({
    flood: true,
    wildfire: true,
    weather: true,
    ai: true,
  });
  const [account, setAccount] = useState({
    name: 'Admin User',
    email: 'admin@geonexus.io',
    role: 'System Administrator',
  });

  const layerOptions = [
    { value: 'satellite', label: 'Satellite' },
    { value: 'terrain', label: 'Terrain' },
    { value: 'street', label: 'Street' },
  ];

  return (
    <DashboardLayout>
      <PageHeader title="Settings" subtitle="Configure platform preferences and account" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl">
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Palette className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-white">Appearance</h3>
          </div>
          <div className="flex items-center justify-between p-4 rounded-xl bg-[#0B1120] border border-gray-800">
            <div>
              <p className="text-sm text-white font-medium">Dark Mode</p>
              <p className="text-xs text-gray-500 mt-1">Toggle between dark and light themes</p>
            </div>
            <button
              onClick={toggleDarkMode}
              className={`relative w-12 h-6 rounded-full transition-colors ${darkMode ? 'bg-blue-600' : 'bg-gray-600'}`}
            >
              <span
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform shadow ${
                  darkMode ? 'left-6' : 'left-0.5'
                }`}
              />
            </button>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Map className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-white">Map Preferences</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 block mb-2">Default Layer</label>
              <select
                value={mapPreferences.defaultLayer}
                onChange={(e) => updateMapPreferences({ defaultLayer: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#0B1120] border border-gray-800 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50"
              >
                {layerOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <label className="flex items-center justify-between p-4 rounded-xl bg-[#0B1120] border border-gray-800 cursor-pointer">
              <span className="text-sm text-white">Show Boundaries</span>
              <input
                type="checkbox"
                checked={mapPreferences.showBoundaries}
                onChange={(e) => updateMapPreferences({ showBoundaries: e.target.checked })}
                className="accent-blue-500 w-4 h-4"
              />
            </label>
            <label className="flex items-center justify-between p-4 rounded-xl bg-[#0B1120] border border-gray-800 cursor-pointer">
              <span className="text-sm text-white">Show Labels</span>
              <input
                type="checkbox"
                checked={mapPreferences.showLabels}
                onChange={(e) => updateMapPreferences({ showLabels: e.target.checked })}
                className="accent-blue-500 w-4 h-4"
              />
            </label>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-white">Notifications</h3>
          </div>
          <div className="space-y-3">
            {Object.entries(notifications).map(([key, enabled]) => (
              <label key={key} className="flex items-center justify-between p-4 rounded-xl bg-[#0B1120] border border-gray-800 cursor-pointer">
                <span className="text-sm text-white capitalize">{key} Alerts</span>
                <input
                  type="checkbox"
                  checked={enabled}
                  onChange={(e) => setNotifications((prev) => ({ ...prev, [key]: e.target.checked }))}
                  className="accent-blue-500 w-4 h-4"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <User className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-white">Account</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 block mb-2">Full Name</label>
              <input
                type="text"
                value={account.name}
                onChange={(e) => setAccount((p) => ({ ...p, name: e.target.value }))}
                className="w-full px-4 py-2.5 bg-[#0B1120] border border-gray-800 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400 block mb-2">Email</label>
              <input
                type="email"
                value={account.email}
                onChange={(e) => setAccount((p) => ({ ...p, email: e.target.value }))}
                className="w-full px-4 py-2.5 bg-[#0B1120] border border-gray-800 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50"
              />
            </div>
            <div className="flex items-center gap-2 p-4 rounded-xl bg-[#0B1120] border border-gray-800">
              <Shield className="w-4 h-4 text-green-400" />
              <span className="text-sm text-gray-300">{account.role}</span>
            </div>
            <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-xl transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
