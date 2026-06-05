import * as Icons from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import PageHeader from '../components/Layout/PageHeader';
import MetricCard from '../components/Cards/MetricCard';
import { WeatherTrendChart } from '../components/Charts/ChartPanel';
import { weatherForecast, weatherAlerts } from '../data/mockData';

const alertStyles = {
  warning: 'border-yellow-500/30 bg-yellow-500/5',
  danger: 'border-red-500/30 bg-red-500/5',
  info: 'border-blue-500/30 bg-blue-500/5',
};

export default function Weather() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Weather Intelligence"
        subtitle="Hyperlocal weather monitoring, forecasting, and anomaly detection"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <MetricCard label="Temperature" value="32°C" color="text-orange-400" />
        <MetricCard label="Humidity" value="65%" color="text-blue-400" />
        <MetricCard label="Rainfall" value="12mm" color="text-blue-400" />
        <MetricCard label="Wind Speed" value="18 km/h" color="text-gray-300" />
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-white mb-4">7-Day Forecast</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {weatherForecast.map((day) => {
            const iconName = day.icon
              .split('-')
              .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
              .join('');
            const DayIcon = Icons[iconName] || Icons.CloudSun;

            return (
              <div key={day.day} className="glass rounded-2xl p-4 text-center">
                <p className="text-xs text-gray-400 mb-2">{day.day}</p>
                <DayIcon className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-xs text-gray-500 mb-2">{day.condition}</p>
                <p className="text-lg font-bold text-white">{day.high}°</p>
                <p className="text-sm text-gray-500">{day.low}°</p>
                <p className="text-xs text-blue-400 mt-2">{day.rain}% rain</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <WeatherTrendChart />
        </div>
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Icons.AlertTriangle className="w-4 h-4 text-yellow-400" />
            Weather Alerts
          </h3>
          <div className="space-y-3">
            {weatherAlerts.map((alert, i) => (
              <div key={i} className={`p-4 rounded-xl border ${alertStyles[alert.type]}`}>
                <div className="flex items-start justify-between">
                  <h4 className="text-sm font-semibold text-white">{alert.title}</h4>
                  <span className="text-xs text-gray-500">{alert.time}</span>
                </div>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">{alert.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
