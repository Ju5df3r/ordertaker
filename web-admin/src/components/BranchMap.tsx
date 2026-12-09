import React, { useEffect, useRef } from 'react';

export default function BranchMap({ branches, searchLocation }: { branches: any[]; searchLocation?: { lat: number; lon: number } | null; }) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const leafletRef = useRef<any>(null);
  const noMarkersRef = useRef<HTMLDivElement | null>(null);
  const tempMarkerRef = useRef<any>(null);
  const branchesRef = useRef<any[]>([]);

  useEffect(() => {
    if (!mapRef.current) return;

    let isMounted = true;

    (async () => {
      // inject leaflet css if not present
      if (!document.querySelector("link[data-injected='leaflet']")) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        link.setAttribute('data-injected', 'leaflet');
        document.head.appendChild(link);
      }

      // inject script
      const existing = document.querySelector("script[data-injected='leaflet']");
      if (!existing) {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        script.async = true;
        script.setAttribute('data-injected', 'leaflet');
        document.body.appendChild(script);

        await new Promise<void>((resolve, reject) => {
          script.onload = () => resolve();
          script.onerror = () => reject(new Error('Failed to load Leaflet'));
        });
      } else {
        await new Promise<void>((resolve) => {
          const check = () => { if ((window as any).L) resolve(); else setTimeout(check, 50); };
          check();
        });
      }

      if (!isMounted) return;
      const L = (window as any).L;
      if (!L || !mapRef.current) return;

      // initialize map
      const map = L.map(mapRef.current).setView([14.5995, 120.9842], 7);
      leafletRef.current = map;
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

      // allow users to click the map to place a single draggable marker
      const mapClickHandler = async (event: any) => {
        try {
          const { lat, lng } = event.latlng;
          if (tempMarkerRef.current) {
            try { map.removeLayer(tempMarkerRef.current); } catch (_) {}
            tempMarkerRef.current = null;
          }
          tempMarkerRef.current = L.marker([lat, lng], { draggable: true })
            .addTo(map)
            .bindPopup(`Pinned: ${lat.toFixed(6)}, ${lng.toFixed(6)}`)
            .openPopup();

          tempMarkerRef.current.on('dragend', () => {
            const pos = tempMarkerRef.current.getLatLng();
            console.debug('BranchMap: marker moved to', pos);
            tempMarkerRef.current.setPopupContent(`Pinned: ${pos.lat.toFixed(6)}, ${pos.lng.toFixed(6)}`);
          });

          console.debug('BranchMap: placed marker at', lat, lng);

          // reverse geocode the clicked location to get an address
          try {
            const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`);
            if (resp.ok) {
              const json = await resp.json();
              const display = json.display_name || '';

              // find nearest branch (if any) within 200 meters
              const nearest = (() => {
                const bs = branchesRef.current || [];
                if (!bs.length) return null;
                const toRad = (v: number) => (v * Math.PI) / 180;
                const getDist = (lat1: number, lon1: number, lat2: number, lon2: number) => {
                  const R = 6371000; // meters
                  const dLat = toRad(lat2 - lat1);
                  const dLon = toRad(lon2 - lon1);
                  const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon/2) * Math.sin(dLon/2);
                  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
                  return R * c;
                };

                let best: any = null;
                let bestDist = Infinity;
                for (const b of bs) {
                  const bl = b.latitude == null ? (b.lat ?? b.latitude) : b.latitude;
                  const bLo = b.longitude == null ? (b.lon ?? b.longitude ?? b.lng) : b.longitude;
                  if (bl == null || bLo == null) continue;
                  const d = getDist(lat, lng, Number(bl), Number(bLo));
                  if (d < bestDist) {
                    bestDist = d;
                    best = { branch: b, dist: d };
                  }
                }
                if (best && best.dist <= 200) return best;
                return null;
              })();

              let popupText = `<b>Pinned</b><br/>${display}`;
              if (nearest) {
                const title = nearest.branch.branch_name || nearest.branch.name || nearest.branch.code || 'Branch';
                popupText += `<br/><b>Nearest branch:</b> ${title} (${Math.round(nearest.dist)} m)`;
              }
              tempMarkerRef.current.setPopupContent(popupText);
              tempMarkerRef.current.openPopup();
            }
          } catch (e) {
            console.warn('BranchMap: reverse geocode failed', e);
          }
        } catch (e) {
          console.warn('BranchMap: error placing marker', e);
        }
      };

      map.on('click', mapClickHandler);
    })();

    return () => {
      isMounted = false;
      if (leafletRef.current) {
        try { leafletRef.current.remove(); } catch (_) {}
        leafletRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const L = (window as any).L;
    if (!leafletRef.current || !L) return;

    // remove existing markers
    (leafletRef.current._layers || {}) && Object.keys(leafletRef.current._layers).forEach((k: any) => {
      const layer = leafletRef.current._layers[k];
      if (layer && layer._icon) {
        try { leafletRef.current.removeLayer(layer); } catch (e) {}
      }
    });

    const markers: any[] = [];
    // keep a copy for reverse-geocode nearest-branch lookup
    branchesRef.current = branches;
    branches.forEach((b) => {
      // support both `latitude`/`longitude` and ensure null/undefined are rejected
      if (b.latitude == null || b.longitude == null) return;
      const lat = Number(b.latitude);
      const lon = Number(b.longitude);
      if (Number.isNaN(lat) || Number.isNaN(lon)) return;

      const title = b.branch_name || b.name || b.branch || 'Branch';
      const locationText = b.location || b.address || '';

      const m = L.marker([lat, lon])
        .addTo(leafletRef.current)
        .bindPopup(`<b>${title}</b><br/>${locationText}`);
      markers.push(m);
    });

    if (markers.length > 0) {
      if (noMarkersRef.current) noMarkersRef.current.style.display = 'none';
      const group = L.featureGroup(markers);
      leafletRef.current.fitBounds(group.getBounds(), { padding: [40, 40] });
    } else {
      // show a small overlay when no markers available
      if (noMarkersRef.current) noMarkersRef.current.style.display = 'flex';
      // reset view to a reasonable default
      try {
        leafletRef.current.setView([14.5995, 120.9842], 6);
      } catch (e) {}
    }
  }, [branches]);

  // respond to external searchLocation prop: place marker and center
  useEffect(() => {
    if (!searchLocation) return;
    const L = (window as any).L;
    if (!leafletRef.current || !L) return;

    const { lat, lon } = searchLocation as any;
    try {
      // remove existing temp marker
      const map = leafletRef.current;
      if (tempMarkerRef.current) {
        try { map.removeLayer(tempMarkerRef.current); } catch (_) {}
        tempMarkerRef.current = null;
      }
      tempMarkerRef.current = L.marker([lat, lon], { draggable: true })
        .addTo(map)
        .bindPopup(`Pinned: ${Number(lat).toFixed(6)}, ${Number(lon).toFixed(6)}`)
        .openPopup();

      tempMarkerRef.current.on('dragend', () => {
        const pos = tempMarkerRef.current.getLatLng();
        console.debug('BranchMap: marker moved to', pos);
        tempMarkerRef.current.setPopupContent(`Pinned: ${pos.lat.toFixed(6)}, ${pos.lng.toFixed(6)}`);
      });

      map.setView([lat, lon], 14);

      // trigger reverse-geocode + nearest-branch lookup (reuse same code path)
      (async () => {
        try {
          const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`);
          if (resp.ok) {
            const json = await resp.json();
            const display = json.display_name || '';

            const nearest = (() => {
              const bs = branchesRef.current || [];
              if (!bs.length) return null;
              const toRad = (v: number) => (v * Math.PI) / 180;
              const getDist = (lat1: number, lon1: number, lat2: number, lon2: number) => {
                const R = 6371000;
                const dLat = toRad(lat2 - lat1);
                const dLon = toRad(lon2 - lon1);
                const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon/2) * Math.sin(dLon/2);
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
                return R * c;
              };

              let best: any = null;
              let bestDist = Infinity;
              for (const b of bs) {
                const bl = b.latitude == null ? (b.lat ?? b.latitude) : b.latitude;
                const bLo = b.longitude == null ? (b.lon ?? b.longitude ?? b.lng) : b.longitude;
                if (bl == null || bLo == null) continue;
                const d = getDist(lat, lon, Number(bl), Number(bLo));
                if (d < bestDist) {
                  bestDist = d;
                  best = { branch: b, dist: d };
                }
              }
              if (best && best.dist <= 200) return best;
              return null;
            })();

            let popupText = `<b>Pinned</b><br/>${display}`;
            if (nearest) {
              const title = nearest.branch.branch_name || nearest.branch.name || nearest.branch.code || 'Branch';
              popupText += `<br/><b>Nearest branch:</b> ${title} (${Math.round(nearest.dist)} m)`;
            }
            tempMarkerRef.current.setPopupContent(popupText);
            tempMarkerRef.current.openPopup();
          }
        } catch (e) {
          console.warn('BranchMap: reverse geocode failed', e);
        }
      })();
    } catch (e) {
      console.warn('BranchMap: searchLocation handling failed', e);
    }
  }, [searchLocation]);

  return (
    <div style={{ position: 'relative' }}>
      <div ref={mapRef as any} style={{ width: '100%', height: 360 }} />
      <div
        ref={noMarkersRef as any}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          display: 'none',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div className="text-sm text-stone-500 bg-white/70 rounded px-3 py-1">No branch coordinates available</div>
      </div>
    </div>
  );
}
