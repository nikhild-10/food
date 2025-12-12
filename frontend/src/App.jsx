import React, { useState } from 'react';
import MapWrapper from './components/MapWrapper';
import { solveRoute } from './optimizer';

function App() {
  const [mode, setMode] = useState('depot'); // 'depot' or 'stop'
  const [depot, setDepot] = useState(null);
  const [stops, setStops] = useState([]);
  const [route, setRoute] = useState(null);

  const handleAddPoint = (latlng) => {
    if (mode === 'depot') {
      setDepot({ lat: latlng.lat, lng: latlng.lng });
      setMode('stop'); // Auto switch
      setRoute(null); // Reset route on change
    } else {
      const newStop = {
        id: stops.length + 1,
        lat: latlng.lat,
        lng: latlng.lng
      };
      setStops([...stops, newStop]);
      setRoute(null);
    }
  };

  const handleOptimize = () => {
    if (!depot) return;
    const result = solveRoute(depot, stops);
    setRoute(result);
  };

  const handleClear = () => {
    setDepot(null);
    setStops([]);
    setRoute(null);
    setMode('depot');
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <div className="w-full md:w-1/3 p-6 bg-white shadow-xl z-10 flex flex-col">
        <h1 className="text-2xl font-bold text-indigo-700 mb-6">Route Optimizer</h1>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Mode</label>
          <div className="flex space-x-2">
            <button
              onClick={() => setMode('depot')}
              className={`flex-1 py-2 px-4 rounded transition-colors ${mode === 'depot' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-800'}`}
            >
              Set Depot
            </button>
            <button
              onClick={() => setMode('stop')}
              className={`flex-1 py-2 px-4 rounded transition-colors ${mode === 'stop' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-800'}`}
            >
              Add Stop
            </button>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-xs font-medium text-gray-500 mb-1">Upload CSV (lat,lng)</label>
          <input type="file" accept=".csv" onChange={(e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (evt) => {
              const text = evt.target.result;
              const lines = text.split('\n');
              const newStops = [];
              lines.forEach((line, idx) => {
                const parts = line.split(',');
                if (parts.length >= 2) {
                  const lat = parseFloat(parts[0]);
                  const lng = parseFloat(parts[1]);
                  if (!isNaN(lat) && !isNaN(lng)) {
                    newStops.push({ id: stops.length + idx + 1, lat, lng });
                  }
                }
              });
              if (newStops.length > 0) {
                setStops(prev => [...prev, ...newStops]);
                setRoute(null);
              }
            };
            reader.readAsText(file);
          }} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
        </div>

        <div className="flex-1 overflow-y-auto mb-6 border-t border-b border-gray-100 py-4">
          <h3 className="font-semibold text-gray-700 mb-2">Locations</h3>
          <ul className="space-y-2 text-sm">
            {!depot && stops.length === 0 && <li className="text-gray-400 italic">No locations yet.</li>}
            {depot && (
              <li className="flex justify-between text-indigo-700 font-medium">
                <span>🏠 Depot</span>
                <span>{depot.lat.toFixed(4)}, {depot.lng.toFixed(4)}</span>
              </li>
            )}
            {stops.map(stop => (
              <li key={stop.id} className="flex justify-between text-gray-600">
                <span>📍 Stop #{stop.id}</span>
                <span>{stop.lat.toFixed(4)}, {stop.lng.toFixed(4)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleOptimize}
            disabled={!depot || stops.length === 0}
            className={`w-full py-3 text-white font-bold rounded-lg shadow transition-transform transform active:scale-95 ${(!depot || stops.length === 0) ? 'bg-green-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
          >
            Optimize Route
          </button>

          <button
            onClick={handleClear}
            className="w-full py-2 text-red-500 hover:text-red-700 text-sm underline"
          >
            Clear All
          </button>
        </div>

        {route && (
          <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-100 animate-fade-in">
            <h3 className="font-bold text-gray-800 mb-2">Results</h3>
            <p className="text-sm">Total Distance: <span className="font-bold">{route.dist.toFixed(2)} km</span></p>
            <p className="text-sm">Est. Time: <span className="font-bold">{Math.round((route.dist / 30) * 60)} mins</span></p>
          </div>
        )}
      </div>

      {/* Map Area */}
      <div className="flex-1 relative">
        <MapWrapper
          depot={depot}
          stops={stops}
          routePath={route ? route.path : null}
          mode={mode}
          onAddPoint={handleAddPoint}
        />
      </div>
    </div>
  );
}

export default App;
