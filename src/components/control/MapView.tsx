'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import type { MainController } from '@/lib/types';

const MapContainer = dynamic(() => import('react-leaflet').then((m) => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then((m) => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then((m) => m.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then((m) => m.Popup), { ssr: false });
const Tooltip = dynamic(() => import('react-leaflet').then((m) => m.Tooltip), { ssr: false });

interface MapViewProps {
  controllers: MainController[];
  onSelect: (mc: MainController) => void;
}

function MapInner({ controllers, onSelect }: MapViewProps) {
  const [L, setL] = useState<typeof import('leaflet') | null>(null);

  useEffect(() => {
    import('leaflet').then((mod) => {
      delete (mod.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;
      mod.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });
      setL(mod);
    });
  }, []);

  if (typeof window === 'undefined') return null;

  return (
    <MapContainer
      center={[-6.8, 110.5]}
      zoom={7}
      style={{ width: '100%', height: '100%', borderRadius: '0.75rem' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {L && controllers.map((mc) => {
        const color = mc.status === 'DISCONNECTED'
          ? 'red'
          : mc.health === 'DECAY'
          ? 'red'
          : mc.health === 'WARNING'
          ? 'gold'
          : 'green';

        const icon = L.divIcon({
          className: 'custom-marker',
          html: `<div style="
            width:20px;height:20px;border-radius:50%;background:${color};
            border:3px solid white;cursor:pointer;
          "></div>`,
          iconSize: [26, 26],
          iconAnchor: [13, 13],
        });

        return (
          <Marker
            key={mc.id}
            position={mc.location}
            icon={icon}
            eventHandlers={{ click: () => onSelect(mc) }}
          >
            <Popup>
              <div className="text-xs">
                <strong>{mc.name}</strong> ({mc.id})
                <br />
                Status: {mc.status} | Health: {mc.health}
              </div>
            </Popup>
            <Tooltip permanent direction="top" offset={[0, -12]}>
              <span className="text-[10px]">{mc.id}</span>
            </Tooltip>
          </Marker>
        );
      })}
    </MapContainer>
  );
}

export default function MapView(props: MapViewProps) {
  if (typeof window === 'undefined') {
    return <div className="w-full h-full bg-zinc-100 dark:bg-[#1e1e1e] rounded-xl animate-pulse" />;
  }
  return <MapInner {...props} />;
}
