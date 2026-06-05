import { useState } from 'react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import PageHeader from '../components/Layout/PageHeader';
import GeoMap from '../components/Map/GeoMap';
import { regions } from '../data/mockData';

export default function Maps() {
  const [selectedRegion, setSelectedRegion] = useState(null);

  return (
    <DashboardLayout>
      <PageHeader
        title="Interactive Maps"
        subtitle="Multi-layer geospatial mapping with region intelligence"
      />
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 h-[calc(100vh-200px)]">
        <div className="xl:col-span-3 h-full min-h-[500px]">
          <GeoMap
            height="100%"
            onRegionSelect={setSelectedRegion}
            selectedRegion={selectedRegion}
          />
        </div>
        <div className="glass rounded-2xl p-4 overflow-y-auto">
          <h3 className="text-sm font-semibold text-white mb-4">Regions</h3>
          <div className="space-y-2">
            {regions.map((region) => (
              <button
                key={region.id}
                onClick={() => setSelectedRegion(region)}
                className={`w-full text-left p-3 rounded-xl text-sm transition-all ${
                  selectedRegion?.id === region.id
                    ? 'bg-blue-500/15 border border-blue-500/30 text-blue-400'
                    : 'hover:bg-white/5 text-gray-300 border border-transparent'
                }`}
              >
                <p className="font-medium">{region.name}</p>
                <p className="text-xs text-gray-500 mt-1">{region.population} · {region.area}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
