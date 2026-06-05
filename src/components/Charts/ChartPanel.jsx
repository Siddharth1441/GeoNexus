import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  floodRiskData, cropHealthData, weatherTrendData, aiPredictionData,
  historicalFloodData, ndviTrendData, moistureTrendData, cropGrowthData, temperatureData,
} from '../../data/mockData';

const tooltipStyle = {
  contentStyle: {
    background: '#111827',
    border: '1px solid #1f2937',
    borderRadius: '12px',
    color: '#f9fafb',
  },
};

function ChartWrapper({ title, children, className = '' }) {
  return (
    <div className={`glass rounded-2xl p-4 md:p-5 ${className}`}>
      <h3 className="text-sm font-semibold text-white mb-4">{title}</h3>
      <div className="h-[220px] md:h-[260px]">{children}</div>
    </div>
  );
}

export function FloodRiskChart() {
  return (
    <ChartWrapper title="Flood Risk Analysis">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={floodRiskData}>
          <defs>
            <linearGradient id="floodGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip {...tooltipStyle} />
          <Legend />
          <Area type="monotone" dataKey="risk" stroke="#3B82F6" fill="url(#floodGrad)" name="Current Risk" />
          <Area type="monotone" dataKey="historical" stroke="#6B7280" fill="none" strokeDasharray="5 5" name="Historical" />
        </AreaChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}

export function CropHealthChart() {
  return (
    <ChartWrapper title="Crop Health Index (NDVI)">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={cropHealthData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip {...tooltipStyle} />
          <Legend />
          <Line type="monotone" dataKey="ndvi" stroke="#22C55E" strokeWidth={2} dot={{ fill: '#22C55E' }} name="NDVI" />
          <Line type="monotone" dataKey="health" stroke="#3B82F6" strokeWidth={2} dot={{ fill: '#3B82F6' }} name="Health %" />
        </LineChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}

export function WeatherTrendChart() {
  return (
    <ChartWrapper title="Weather Trends">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={weatherTrendData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip {...tooltipStyle} />
          <Legend />
          <Bar dataKey="temp" fill="#F59E0B" name="Temp °C" radius={[4, 4, 0, 0]} />
          <Bar dataKey="rainfall" fill="#3B82F6" name="Rainfall mm" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}

export function AIPredictionChart() {
  return (
    <ChartWrapper title="AI Prediction Trends">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={aiPredictionData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="week" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip {...tooltipStyle} />
          <Legend />
          <Bar dataKey="flood" fill="#3B82F6" name="Flood %" radius={[4, 4, 0, 0]} />
          <Bar dataKey="wildfire" fill="#EF4444" name="Wildfire %" radius={[4, 4, 0, 0]} />
          <Line type="monotone" dataKey="crop" stroke="#22C55E" strokeWidth={2} name="Crop %" />
          <Line type="monotone" dataKey="weather" stroke="#F59E0B" strokeWidth={2} name="Weather %" />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}

export function HistoricalFloodChart() {
  return (
    <ChartWrapper title="Historical Flood Events">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={historicalFloodData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="year" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip {...tooltipStyle} />
          <Legend />
          <Bar dataKey="events" fill="#3B82F6" name="Events" radius={[4, 4, 0, 0]} />
          <Bar dataKey="damage" fill="#EF4444" name="Damage Index" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}

export function NDVITrendChart() {
  return (
    <ChartWrapper title="NDVI Trend">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={ndviTrendData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="week" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} domain={[0, 1]} />
          <Tooltip {...tooltipStyle} />
          <Line type="monotone" dataKey="ndvi" stroke="#22C55E" strokeWidth={2} dot={{ fill: '#22C55E' }} />
        </LineChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}

export function MoistureTrendChart() {
  return (
    <ChartWrapper title="Soil Moisture Trend">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={moistureTrendData}>
          <defs>
            <linearGradient id="moistureGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="week" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip {...tooltipStyle} />
          <Area type="monotone" dataKey="moisture" stroke="#3B82F6" fill="url(#moistureGrad)" />
        </AreaChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}

export function CropGrowthChart() {
  return (
    <ChartWrapper title="Crop Growth Index">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={cropGrowthData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip {...tooltipStyle} />
          <Bar dataKey="growth" fill="#22C55E" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}

export function TemperatureWindChart() {
  return (
    <ChartWrapper title="Temperature & Wind Analytics">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={temperatureData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="hour" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip {...tooltipStyle} />
          <Legend />
          <Line type="monotone" dataKey="temp" stroke="#EF4444" strokeWidth={2} name="Temp °C" />
          <Bar dataKey="wind" fill="#F59E0B" name="Wind km/h" radius={[4, 4, 0, 0]} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}
