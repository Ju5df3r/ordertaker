import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import BranchMap from '../components/BranchMap';

export default function BranchesMapPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['all-branches'],
    queryFn: async () => apiClient.get('/branches.php?status=all'),
  });

  const branches = Array.isArray(data?.data) ? data.data : [];

  // debug: print returned branches to console for troubleshooting
  if (typeof window !== 'undefined') {
    console.debug('BranchesMapPage: fetched branches', branches);
  }

  const [latInput, setLatInput] = useState('');
  const [lonInput, setLonInput] = useState('');
  const [searchLocation, setSearchLocation] = useState<{ lat: number; lon: number } | null>(null);

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Branches Map</h1>
      {isLoading ? (
        <div className="h-64 flex items-center justify-center">Loading...</div>
      ) : (
        <div className="panel-surface p-6">
          <BranchMap branches={branches} searchLocation={searchLocation} />
          <div className="mt-4">
            <div className="font-semibold mb-2">Search by lat / lon</div>
            <div className="flex gap-2 items-center">
              <input className="input" placeholder="latitude" value={latInput} onChange={(e) => setLatInput(e.target.value)} />
              <input className="input" placeholder="longitude" value={lonInput} onChange={(e) => setLonInput(e.target.value)} />
              <button
                className="btn btn-primary"
                onClick={() => {
                  const lat = Number(latInput);
                  const lon = Number(lonInput);
                  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return alert('Invalid lat/lon');
                  setSearchLocation({ lat, lon });
                }}
              >
                Go
              </button>
              <button className="btn" onClick={() => { setSearchLocation(null); setLatInput(''); setLonInput(''); }}>Clear</button>
            </div>
          </div>
          <div className="mt-4 text-sm text-stone-700">
            <div className="font-semibold mb-2">Debug — branches returned:</div>
            {branches.length === 0 ? (
              <div className="text-stone-500">No branches in API response.</div>
            ) : (
              <ul className="space-y-1 max-h-40 overflow-auto">
                {branches.map((b: any) => (
                  <li key={b.id || b.branch_id || b.code} className="px-2 py-1 bg-white/40 rounded">
                    <div className="font-medium">{b.branch_name || b.name || b.code || 'Branch'}</div>
                    <div className="text-xs text-stone-500">lat: {String(b.latitude ?? b.lat ?? '')} — lon: {String(b.longitude ?? b.lng ?? b.lon ?? '')}</div>
                    <div className="text-xs text-stone-400">raw id: {String(b.id ?? b.branch_id ?? '')}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
