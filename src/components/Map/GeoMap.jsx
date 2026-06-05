import { useEffect, useRef, useState, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import L from 'leaflet';
import { ZoomIn, ZoomOut, RotateCcw, Layers, Satellite, Mountain, Map as MapIcon } from 'lucide-react';
import { regions } from '../../data/mockData';

const defaultCenter = [22.5, 78.5];
const defaultZoom = 5;

const layerConfigs = {
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    label: 'Satellite',
    icon: Satellite,
  },
  terrain: {
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    label: 'Terrain',
    icon: Mountain,
  },
  street: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    label: 'Street',
    icon: MapIcon,
  },
};

const markerIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function MapController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  return null;
}

function MapControls({ onZoomIn, onZoomOut, onReset, activeLayer, onLayerChange, showDistrict, showState, onToggleDistrict, onToggleState }) {
  const [showLayers, setShowLayers] = useState(false);

  return (
    <div className="absolute top-3 right-3 z-[1000] flex flex-col gap-2">
      <div className="glass rounded-xl overflow-hidden shadow-xl">
        <button onClick={onZoomIn} className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:bg-white/10 w-full border-b border-gray-700/50">
          <ZoomIn className="w-4 h-4" /> Zoom In
        </button>
        <button onClick={onZoomOut} className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:bg-white/10 w-full border-b border-gray-700/50">
          <ZoomOut className="w-4 h-4" /> Zoom Out
        </button>
        <button onClick={onReset} className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:bg-white/10 w-full">
          <RotateCcw className="w-4 h-4" /> Reset View
        </button>
      </div>

      <div className="relative">
        <button
          onClick={() => setShowLayers(!showLayers)}
          className="glass flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-gray-300 hover:bg-white/10 shadow-xl"
        >
          <Layers className="w-4 h-4" /> Layers
        </button>
        {showLayers && (
          <div className="absolute right-0 top-full mt-2 glass rounded-xl shadow-xl overflow-hidden min-w-[160px]">
            {Object.entries(layerConfigs).map(([key, { label, icon: Icon }]) => (
              <button
                key={key}
                onClick={() => { onLayerChange(key); setShowLayers(false); }}
                className={`flex items-center gap-2 px-3 py-2 text-sm w-full hover:bg-white/10 ${
                  activeLayer === key ? 'text-blue-400 bg-blue-500/10' : 'text-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
            <div className="border-t border-gray-700/50">
              <label className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 cursor-pointer hover:bg-white/10">
                <input type="checkbox" checked={showDistrict} onChange={onToggleDistrict} className="accent-blue-500" />
                District Boundaries
              </label>
              <label className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 cursor-pointer hover:bg-white/10">
                <input type="checkbox" checked={showState} onChange={onToggleState} className="accent-blue-500" />
                State Boundaries
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function GeoMap({ height = '100%', onRegionSelect, selectedRegion, showControls = true }) {
  const mapRef = useRef(null);
  const [activeLayer, setActiveLayer] = useState('satellite');
  const [showDistrict, setShowDistrict] = useState(true);
  const [showState, setShowState] = useState(false);
  const [center, setCenter] = useState(defaultCenter);
  const [zoom, setZoom] = useState(defaultZoom);

  const handleZoomIn = useCallback(() => {
    const map = mapRef.current;
    if (map) map.setZoom(map.getZoom() + 1);
  }, []);

  const handleZoomOut = useCallback(() => {
    const map = mapRef.current;
    if (map) map.setZoom(map.getZoom() - 1);
  }, []);

  const handleReset = useCallback(() => {
    setCenter(defaultCenter);
    setZoom(defaultZoom);
  }, []);

  const handleMarkerClick = (region) => {
    setCenter([region.lat, region.lng]);
    setZoom(8);
    onRegionSelect?.(region);
  };

  const layer = layerConfigs[activeLayer];

  return (
    <div className="relative rounded-2xl overflow-hidden border border-gray-800" style={{ height }}>
      {showControls && (
        <MapControls
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onReset={handleReset}
          activeLayer={activeLayer}
          onLayerChange={setActiveLayer}
          showDistrict={showDistrict}
          showState={showState}
          onToggleDistrict={() => setShowDistrict((p) => !p)}
          onToggleState={() => setShowState((p) => !p)}
        />
      )}

      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
        zoomControl={false}
      >
        <MapController center={center} zoom={zoom} />
        <TileLayer attribution='&copy; GeoNexus' url={layer.url} />

        {showDistrict &&
          regions.map((region) => (
            <Circle
              key={`district-${region.id}`}
              center={[region.lat, region.lng]}
              radius={50000}
              pathOptions={{
                color: selectedRegion?.id === region.id ? '#3B82F6' : '#6B7280',
                fillColor: selectedRegion?.id === region.id ? '#3B82F6' : '#374151',
                fillOpacity: 0.15,
                weight: selectedRegion?.id === region.id ? 2 : 1,
                dashArray: '5, 5',
              }}
              eventHandlers={{ click: () => handleMarkerClick(region) }}
            />
          ))}

        {showState &&
          regions.map((region) => (
            <Circle
              key={`state-${region.id}`}
              center={[region.lat, region.lng]}
              radius={120000}
              pathOptions={{ color: '#F59E0B', fillOpacity: 0, weight: 2 }}
            />
          ))}

        {regions.map((region) => (
          <Marker
            key={region.id}
            position={[region.lat, region.lng]}
            icon={markerIcon}
            eventHandlers={{ click: () => handleMarkerClick(region) }}
          >
            <Popup>
              <div className="min-w-[200px]">
                <h3 className="font-bold text-base mb-2">{region.name}</h3>
                <div className="space-y-1 text-sm">
                  <p><span className="text-gray-400">Population:</span> {region.population}</p>
                  <p><span className="text-gray-400">Area:</span> {region.area}</p>
                  <p><span className="text-gray-400">Climate:</span> {region.climate}</p>
                  <p><span className="text-gray-400">Agriculture:</span> {region.agriculture}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-gray-700 grid grid-cols-2 gap-2 text-xs">
                  <div><span className="text-gray-400">Flood Risk</span><p className="text-red-400 font-semibold">{region.floodRisk}%</p></div>
                  <div><span className="text-gray-400">Vegetation</span><p className="text-green-400 font-semibold">{region.vegetation}%</p></div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
