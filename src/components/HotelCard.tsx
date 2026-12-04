import { useState } from 'react';
import { Heart, MapPin, Star, ChevronDown, ChevronUp, Phone, Mail, Users } from 'lucide-react';
import type { Hotel, DateRange } from '../types/hotel';
import { getAveragePrice, getTotalPrice, getNightCount, formatCurrency } from '../utils/pricing';

interface HotelCardProps {
  hotel: Hotel;
  dateRange: DateRange;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (hotel: Hotel) => void;
  isSelected: boolean;
}

export function HotelCard({ hotel, dateRange, isFavorite, onToggleFavorite, onSelect, isSelected }: HotelCardProps) {
  const [expanded, setExpanded] = useState(false);
  const publicAvgPrice = getAveragePrice(hotel, dateRange, false);
  const blockAvgPrice = hotel.weddingBlockAvailable ? getAveragePrice(hotel, dateRange, true) : null;
  const nights = getNightCount(dateRange);
  const savings = blockAvgPrice ? publicAvgPrice - blockAvgPrice : 0;

  return (
    <div className={`card transition-all duration-200 ${isSelected ? 'ring-2 ring-blue-500' : ''} hover:shadow-md cursor-pointer`}
      onClick={() => onSelect(hotel)}>
      <div className="relative">
        <img src={hotel.photos[0]} alt={hotel.name} className="w-full h-48 object-cover" />
        <button onClick={(e) => { e.stopPropagation(); onToggleFavorite(hotel.id); }}
          className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${isFavorite ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-600 hover:text-red-500'}`}>
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        {hotel.weddingBlockAvailable && (
          <div className="absolute top-3 left-3 bg-purple-600 text-white text-xs font-medium px-2 py-1 rounded-full">Wedding Block</div>
        )}
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">{hotel.name}</h3>
            <p className="text-sm text-gray-500">{hotel.brand}</p>
          </div>
          <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-lg">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-medium text-gray-700">{hotel.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-gray-600 text-sm mb-3">
          <MapPin className="w-4 h-4" />
          <span>{hotel.distanceFromCenter} mi from center</span>
        </div>
        <div className="space-y-2 mb-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Public Rate</span>
            <div className="text-right">
              <span className="font-semibold text-gray-900">{formatCurrency(publicAvgPrice)}</span>
              <span className="text-gray-500 text-sm">/night</span>
            </div>
          </div>
          {hotel.weddingBlockAvailable && blockAvgPrice && (
            <div className="flex justify-between items-center bg-purple-50 -mx-4 px-4 py-2">
              <div>
                <span className="text-sm text-purple-700 font-medium">Wedding Block Rate</span>
                <span className="text-xs text-purple-600 block">Contact hotel to book</span>
              </div>
              <div className="text-right">
                <span className="font-semibold text-purple-700">{formatCurrency(blockAvgPrice)}</span>
                <span className="text-purple-600 text-sm">/night</span>
                {savings > 0 && <span className="text-xs text-green-600 block">Save {formatCurrency(savings)}/night</span>}
              </div>
            </div>
          )}
        </div>
        <div className="flex justify-between items-center text-sm text-gray-600 py-2 border-t border-gray-100">
          <span>{nights} night{nights !== 1 ? 's' : ''} total</span>
          <div className="text-right">
            <span className="font-semibold text-gray-900">{formatCurrency(getTotalPrice(hotel, dateRange, hotel.weddingBlockAvailable))}</span>
            <span className="text-xs text-gray-500 block">estimated total</span>
          </div>
        </div>
        <button onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
          className="w-full flex items-center justify-center gap-1 text-sm text-blue-600 hover:text-blue-700 mt-2 py-2">
          {expanded ? <><span>Show less</span><ChevronUp className="w-4 h-4" /></> : <><span>Show details</span><ChevronDown className="w-4 h-4" /></>}
        </button>
        {expanded && (
          <div className="mt-3 pt-3 border-t border-gray-100 space-y-4" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm text-gray-600">{hotel.description}</p>
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-2">Amenities</h4>
              <div className="flex flex-wrap gap-2">
                {hotel.amenities.map(a => <span key={a} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{a}</span>)}
              </div>
            </div>
            {hotel.weddingBlockRateRange && (
              <div className="bg-purple-50 p-3 rounded-lg">
                <h4 className="text-sm font-medium text-purple-900 mb-2">Wedding Block Info</h4>
                <div className="flex items-center gap-2 text-purple-700 text-sm">
                  <Users className="w-4 h-4" />
                  <span>Minimum {hotel.weddingBlockRateRange.minRooms} rooms</span>
                </div>
              </div>
            )}
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-gray-900">Contact</h4>
              {hotel.weddingCoordinator && <p className="text-sm text-gray-600">Coordinator: <span className="font-medium">{hotel.weddingCoordinator}</span></p>}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <a href={`tel:${hotel.contactPhone}`} className="hover:text-blue-600">{hotel.contactPhone}</a>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <a href={`mailto:${hotel.contactEmail}`} className="hover:text-blue-600 break-all">{hotel.contactEmail}</a>
              </div>
            </div>
            <p className="text-xs text-gray-400 italic">* Rates are estimates. Contact hotel for current pricing.</p>
          </div>
        )}
      </div>
    </div>
  );
}