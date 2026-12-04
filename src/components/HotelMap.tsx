import { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import type { Hotel, DateRange } from '../types/hotel';
import { getAveragePrice, formatCurrency } from '../utils/pricing';
import 'leaflet/dist/leaflet.css';

interface HotelMapProps {
  hotels: Hotel[];
  dateRange: DateRange;
  center: { lat: number; lng: number };
  radius: number;
  selectedHotel: Hotel | null;
  onSelectHotel: (hotel: Hotel) => void;
  favorites: string[];
}

function createPriceIcon(price: number, isFavorite: boolean, isSelected: boolean) {
  const bgColor = isSelected ? '#3b82f6' : isFavorite ? '#ef4444' : '#ffffff';
  const textColor = isSelected || isFavorite ? '#ffffff' : '#1f2937';
  const borderColor = isSelected ? '#1d4ed8' : isFavorite ? '#dc2626' : '#3b82f6';
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background:${bgColor};border:2px solid ${borderColor};border-radius:8px;padding:4px 8px;font-weight:600;font-size:12px;white-space:nowrap;box-shadow:0 2px 4px rgba(0,0,0,0.15);color:${textColor};">${formatCurrency(price)}</div>`,
    iconSize: [80, 32], iconAnchor: [40, 32],
  });
}

export function HotelMap({ hotels, dateRange, center, radius, selectedHotel, onSelectHotel, favorites }: HotelMapProps) {
  const markers = useMemo(() => hotels.map(hotel => ({
    hotel,
    price: getAveragePrice(hotel, dateRange, hotel.weddingBlockAvailable),
    isFavorite: favorites.includes(hotel.id),
    isSelected: selectedHotel?.id === hotel.id,
  })).map(m => ({ ...m, icon: createPriceIcon(m.price, m.isFavorite, m.isSelected) })), [hotels, dateRange, favorites, selectedHotel]);

  return (
    <div className="h-full w-full rounded-xl overflow-hidden shadow-sm border border-gray-200">
      <MapContainer center={[center.lat, center.lng]} zoom={14} className="h-full w-full" zoomControl={true}>
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
        <Circle center={[center.lat, center.lng]} radius={radius * 1609.34}
          pathOptions={{ color: '#3b82f6', fillColor: '#3b82f6', fillOpacity: 0.05, weight: 2, dashArray: '5, 10' }} />
        <Marker position={[center.lat, center.lng]}
          icon={L.divIcon({ className: 'center-marker', html: `<div style="width:12px;height:12px;background:#3b82f6;border:2px solid white;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,0.3);"></div>`, iconSize: [12, 12], iconAnchor: [6, 6] })}>
          <Popup><div className="text-sm font-medium">Center City Philadelphia</div></Popup>
        </Marker>
        {markers.map(({ hotel, price, isFavorite, isSelected, icon }) => (
          <Marker key={hotel.id} position={[hotel.lat, hotel.lng]} icon={icon}
            eventHandlers={{ click: () => onSelectHotel(hotel) }} zIndexOffset={isSelected ? 1000 : isFavorite ? 500 : 0}>
            <Popup>
              <div className="p-1">
                <h3 className="font-semibold text-gray-900">{hotel.name}</h3>
                <p className="text-sm text-gray-600">{hotel.brand}</p>
                <p className="text-sm mt-2"><span className="font-medium">{formatCurrency(price)}</span><span className="text-gray-500">/night avg</span></p>
                <p className="text-xs text-gray-500">{hotel.distanceFromCenter} mi from center</p>
                {hotel.weddingBlockAvailable && <p className="text-xs text-purple-600 font-medium">Wedding blocks available</p>}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}