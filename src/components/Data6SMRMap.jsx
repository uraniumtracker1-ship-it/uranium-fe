import { useState, useEffect } from 'react';
import { Map, NavigationControl, Marker } from 'react-map-gl';
import "mapbox-gl/dist/mapbox-gl.css";

const MAPBOX_TOKEN = 'pk.eyJ1IjoiYW50aHJvcGljLWFpIiwiYSI6ImNscTExNm44NzFnOG4ya250eGRwNTloY2IifQ.7bOuE4PyBIxRbxNUZG6RzQ';

const Data6SMRMap = () => {
  const [viewState, setViewState] = useState({
    longitude: 0,
    latitude: 20,
    zoom: 1.5,
    pitch: 0,
    bearing: 0
  });

  const locations = [
    { id: 1, lat: 51.5074, lng: -0.1278, type: 'Operable', projectType: 'Specific project' },
    { id: 2, lat: 40.7128, lng: -74.0060, type: 'Under construction', projectType: 'Cooperation agreement' },
    { id: 3, lat: 35.6762, lng: 139.6503, type: 'FID', projectType: 'Specific project' },
    { id: 4, lat: 22.3193, lng: 114.1694, type: 'Pre-investment', projectType: 'Cooperation agreement' }
  ];

  const [filters, setFilters] = useState({
    projectType: 'All',
    projectStatus: 'All',
    technology: 'All',
    vendor: 'All',
    reactorModel: 'All'
  });

  const markerColors = {
    'Operable': '#1e3a8a',
    'Under construction': '#60a5fa',
    'FID': '#fb923c',
    'Pre-investment': '#fcd34d'
  };

  const getMarkerStyle = (type, projectType) => ({
    width: '12px',
    height: '12px',
    borderRadius: projectType === 'Specific project' ? '0' : '50%',
    backgroundColor: markerColors[type] || '#666',
    border: '1px solid #fff',
    cursor: 'pointer'
  });

  return (
    <div className="w-full h-screen bg-gray-900 relative">
      <Map
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        mapboxAccessToken={MAPBOX_TOKEN}
        style={{ width: '100%', height: '100%' }}
      >
        <NavigationControl position="top-right" />
        
        {locations.map(location => (
          <Marker 
            key={location.id}
            latitude={location.lat}
            longitude={location.lng}
          >
            <div 
              style={getMarkerStyle(location.type, location.projectType)}
              onClick={() => console.log(`Clicked marker ${location.id}`)}
            />
          </Marker>
        ))}
      </Map>

      {/* Filters Panel */}
      <div className="absolute top-4 right-4 bg-zinc-800/20 p-4 rounded shadow-lg w-64 space-y-4">
        <div>
          <h3 className="text-sm font-semibold mb-2 text-gray-300">Project type</h3>
          <select 
            className="w-full border rounded p-1 text-sm bg-gray-700 text-gray-200 border-gray-600"
            value={filters.projectType}
            onChange={(e) => setFilters({...filters, projectType: e.target.value})}
          >
            <option>All</option>
            <option>Specific project</option>
            <option>Cooperation agreement</option>
          </select>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-2 text-gray-300">Project status</h3>
          <select 
            className="w-full border rounded p-1 text-sm bg-gray-700 text-gray-200 border-gray-600"
            value={filters.projectStatus}
            onChange={(e) => setFilters({...filters, projectStatus: e.target.value})}
          >
            <option>All</option>
            <option>Operable</option>
            <option>Under construction</option>
            <option>FID</option>
            <option>Pre-investment</option>
          </select>
        </div>

        {/* Additional Filters */}
        {/* Add remaining filters here following the same pattern */}
      </div>

      {/* Legend */}
      <div className="absolute bottom-8 left-8 bg-zinc-800/20 p-4 rounded shadow-lg">
        <div className="text-xs text-gray-400 mb-2">Notes:</div>
        <div className="text-xs text-gray-400 mb-2">Click on map dots to see source information.</div>
        
        <div className="space-y-1 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-900" />
            <span className="text-xs text-gray-200">Operable = connected to the grid</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-400" />
            <span className="text-xs text-gray-200">Under construction = first concrete poured (or keel layed for floating plants)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-400" />
            <span className="text-xs text-gray-200">FID = final investment decision made, decision to proceed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-amber-300" />
            <span className="text-xs text-gray-200">Pre-investment = project identification, feasibility studies, economic appraisal</span>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-400" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
            <span className="text-xs text-gray-200">Specific project</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-400" />
            <span className="text-xs text-gray-200">Cooperation agreement / other</span>
          </div>
        </div>

        <div className="text-[10px] text-gray-400 mt-4">
          © 2024 Mapbox © OpenStreetMap
        </div>
      </div>
    </div>
  );
};

export default Data6SMRMap;
