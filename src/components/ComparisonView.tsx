import { X, Star, MapPin, Phone, Mail, Users, Check, Minus } from 'lucide-react';
import type { Hotel, DateRange } from '../types/hotel';
import { getAveragePrice, getTotalPrice, getNightCount, formatCurrency } from '../utils/pricing';

interface ComparisonViewProps {
  hotels: Hotel[];
  dateRange: DateRange;
  onRemove: (id: string) => void;
  onClose: () => void;
}

export function ComparisonView({ hotels, dateRange, onRemove, onClose }: ComparisonViewProps) {
  if (hotels.length === 0) return null;
  const nights = getNightCount(dateRange);
  const allAmenities = [...new Set(hotels.flatMap(h => h.amenities))].sort();

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Compare Hotels</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5 text-gray-500" /></button>
        </div>
        <div className="flex-1 overflow-auto">
          <div className="min-w-max">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="p-4 text-left bg-gray-50 sticky left-0 min-w-[200px]"><span className="text-sm font-medium text-gray-500">Property</span></th>
                  {hotels.map(h => (
                    <th key={h.id} className="p-4 min-w-[280px]">
                      <div className="relative">
                        <button onClick={() => onRemove(h.id)} className="absolute -top-1 -right-1 p-1 bg-gray-100 hover:bg-gray-200 rounded-full"><X className="w-4 h-4 text-gray-500" /></button>
                        <img src={h.photos[0]} alt={h.name} className="w-full h-32 object-cover rounded-lg mb-3" />
                        <h3 className="font-semibold text-gray-900 text-left">{h.name}</h3>
                        <p className="text-sm text-gray-500 text-left">{h.brand}</p>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-4 bg-gray-50 sticky left-0"><span className="text-sm font-medium text-gray-700">Rating</span></td>
                  {hotels.map(h => <td key={h.id} className="p-4"><div className="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /><span className="font-medium">{h.rating}</span></div></td>)}
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-4 bg-gray-50 sticky left-0"><span className="text-sm font-medium text-gray-700">Distance</span></td>
                  {hotels.map(h => <td key={h.id} className="p-4"><div className="flex items-center gap-1 text-gray-600"><MapPin className="w-4 h-4" /><span>{h.distanceFromCenter} mi</span></div></td>)}
                </tr>
                <tr className="border-b border-gray-100 bg-blue-50">
                  <td className="p-4 bg-gray-50 sticky left-0"><span className="text-sm font-medium text-gray-700">Public Rate</span></td>
                  {hotels.map(h => {
                    const price = getAveragePrice(h, dateRange, false);
                    const total = getTotalPrice(h, dateRange, false);
                    return <td key={h.id} className="p-4"><div><span className="font-semibold text-gray-900">{formatCurrency(price)}</span><span className="text-gray-500 text-sm">/night</span></div><div className="text-sm text-gray-500">{formatCurrency(total)} total ({nights} nights)</div></td>;
                  })}
                </tr>
                <tr className="border-b border-gray-100 bg-purple-50">
                  <td className="p-4 bg-gray-50 sticky left-0"><span className="text-sm font-medium text-gray-700">Wedding Block Rate</span></td>
                  {hotels.map(h => {
                    if (!h.weddingBlockAvailable) return <td key={h.id} className="p-4 text-gray-400 text-sm">Not available</td>;
                    const price = getAveragePrice(h, dateRange, true);
                    const total = getTotalPrice(h, dateRange, true);
                    const publicPrice = getAveragePrice(h, dateRange, false);
                    const savings = (publicPrice - price) * nights;
                    return <td key={h.id} className="p-4"><div><span className="font-semibold text-purple-700">{formatCurrency(price)}</span><span className="text-purple-600 text-sm">/night</span></div><div className="text-sm text-purple-600">{formatCurrency(total)} total</div>{savings > 0 && <div className="text-sm text-green-600 font-medium">Save {formatCurrency(savings)} total</div>}</td>;
                  })}
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-4 bg-gray-50 sticky left-0"><span className="text-sm font-medium text-gray-700">Min Rooms</span></td>
                  {hotels.map(h => <td key={h.id} className="p-4">{h.weddingBlockRateRange ? <div className="flex items-center gap-1 text-gray-600"><Users className="w-4 h-4" /><span>{h.weddingBlockRateRange.minRooms} rooms</span></div> : <span className="text-gray-400">N/A</span>}</td>)}
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-4 bg-gray-50 sticky left-0"><span className="text-sm font-medium text-gray-700">Contact</span></td>
                  {hotels.map(h => <td key={h.id} className="p-4"><div className="space-y-1">{h.weddingCoordinator && <p className="text-sm text-gray-600">{h.weddingCoordinator}</p>}<div className="flex items-center gap-1 text-sm text-gray-600"><Phone className="w-3 h-3" /><a href={`tel:${h.contactPhone}`} className="hover:text-blue-600">{h.contactPhone}</a></div><div className="flex items-center gap-1 text-sm text-gray-600"><Mail className="w-3 h-3" /><a href={`mailto:${h.contactEmail}`} className="hover:text-blue-600 text-xs break-all">{h.contactEmail}</a></div></div></td>)}
                </tr>
                <tr><td colSpan={hotels.length + 1} className="p-4 bg-gray-100"><span className="text-sm font-semibold text-gray-700">Amenities</span></td></tr>
                {allAmenities.map(a => (
                  <tr key={a} className="border-b border-gray-100">
                    <td className="p-3 bg-gray-50 sticky left-0"><span className="text-sm text-gray-600">{a}</span></td>
                    {hotels.map(h => <td key={h.id} className="p-3 text-center">{h.amenities.includes(a) ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <Minus className="w-5 h-5 text-gray-300 mx-auto" />}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="p-4 border-t border-gray-200 bg-gray-50"><p className="text-xs text-gray-500 text-center">* All rates are estimates. Contact hotels directly for current pricing.</p></div>
      </div>
    </div>
  );
}