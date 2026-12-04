import { useState, useMemo, useCallback } from 'react';
import { addDays } from 'date-fns';
import { Header } from './components/Header';
import { DateExplorer } from './components/DateExplorer';
import { FiltersPanel } from './components/FiltersPanel';
import { HotelCard } from './components/HotelCard';
import { HotelMap } from './components/HotelMap';
import { ComparisonView } from './components/ComparisonView';
import { hotels, getHotelsInRadius } from './data/hotels';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Hotel, DateRange, Filters } from './types/hotel';
import { getAveragePrice } from './utils/pricing';
import { ArrowUpDown, Heart } from 'lucide-react';

const LOCATION_CENTERS: Record<string, { lat: number; lng: number }> = {
  'center-city': { lat: 39.9526, lng: -75.1652 },
  'old-city': { lat: 39.9496, lng: -75.1468 },
  'rittenhouse': { lat: 39.9496, lng: -75.1715 },
  'university-city': { lat: 39.9522, lng: -75.1932 },
  'bensalem': { lat: 40.1046, lng: -74.9516 },
  'king-of-prussia': { lat: 40.0892, lng: -75.3890 },
  'cherry-hill': { lat: 39.9346, lng: -75.0307 },
  'airport': { lat: 39.8744, lng: -75.2424 },
};

type SortOption = 'price-asc' | 'price-desc' | 'distance' | 'rating';

function App() {
  const [dateRange, setDateRange] = useState<DateRange>({ checkIn: addDays(new Date(), 180), checkOut: addDays(new Date(), 182) });
  const [filters, setFilters] = useState<Filters>({ priceMin: 100, priceMax: 1200, distanceMax: 5, weddingBlockOnly: false });
  const [favorites, setFavorites] = useLocalStorage<string[]>('wedding-hotel-favorites', []);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [showComparison, setShowComparison] = useState(false);
  const [centerLocation, setCenterLocation] = useState('center-city');
  const [sortOption, setSortOption] = useState<SortOption>('price-asc');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const center = LOCATION_CENTERS[centerLocation];

  const filteredHotels = useMemo(() => {
    let result = getHotelsInRadius(center.lat, center.lng, filters.distanceMax);
    result = result.filter(h => {
      const price = getAveragePrice(h, dateRange, h.weddingBlockAvailable);
      if (price < filters.priceMin || price > filters.priceMax) return false;
      if (filters.weddingBlockOnly && !h.weddingBlockAvailable) return false;
      if (showFavoritesOnly && !favorites.includes(h.id)) return false;
      return true;
    });
    result.sort((a, b) => {
      switch (sortOption) {
        case 'price-asc': return getAveragePrice(a, dateRange, a.weddingBlockAvailable) - getAveragePrice(b, dateRange, b.weddingBlockAvailable);
        case 'price-desc': return getAveragePrice(b, dateRange, b.weddingBlockAvailable) - getAveragePrice(a, dateRange, a.weddingBlockAvailable);
        case 'distance': return a.distanceFromCenter - b.distanceFromCenter;
        case 'rating': return b.rating - a.rating;
        default: return 0;
      }
    });
    return result;
  }, [center, filters, dateRange, sortOption, showFavoritesOnly, favorites]);

  const toggleFavorite = useCallback((id: string) => setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]), [setFavorites]);
  const favoriteHotels = useMemo(() => hotels.filter(h => favorites.includes(h.id)), [favorites]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header favoritesCount={favorites.length} onShowComparison={() => setShowComparison(true)} centerLocation={centerLocation} onLocationChange={setCenterLocation} />
      <main className="max-w-[1800px] mx-auto p-4">
        <div className="flex gap-4">
          <aside className="w-full lg:w-80 xl:w-96 flex-shrink-0 space-y-4">
            <DateExplorer dateRange={dateRange} onDateRangeChange={setDateRange} selectedHotel={selectedHotel || undefined} hotels={filteredHotels} />
            <FiltersPanel filters={filters} onFiltersChange={setFilters} />
          </aside>
          <div className="flex-1 flex gap-4">
            <div className="w-1/2 hidden lg:block">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-gray-900">{filteredHotels.length} hotels</h2>
                  <button onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-colors ${showFavoritesOnly ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                    <Heart className={`w-4 h-4 ${showFavoritesOnly ? 'fill-current' : ''}`} /> Favorites
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-gray-500" />
                  <select value={sortOption} onChange={(e) => setSortOption(e.target.value as SortOption)}
                    className="text-sm text-gray-700 bg-white border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="distance">Distance</option>
                    <option value="rating">Rating</option>
                  </select>
                </div>
              </div>
              <div className="space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto pr-2">
                {filteredHotels.length === 0 ? (
                  <div className="card p-8 text-center">
                    <p className="text-gray-500">No hotels match your filters.</p>
                    <button onClick={() => { setFilters({ priceMin: 100, priceMax: 1200, distanceMax: 5, weddingBlockOnly: false }); setShowFavoritesOnly(false); }}
                      className="text-blue-600 hover:text-blue-700 text-sm mt-2">Reset filters</button>
                  </div>
                ) : filteredHotels.map(h => (
                  <HotelCard key={h.id} hotel={h} dateRange={dateRange} isFavorite={favorites.includes(h.id)}
                    onToggleFavorite={toggleFavorite} onSelect={setSelectedHotel} isSelected={selectedHotel?.id === h.id} />
                ))}
              </div>
            </div>
            <div className="w-1/2 hidden lg:block h-[calc(100vh-180px)] sticky top-24">
              <HotelMap hotels={filteredHotels} dateRange={dateRange} center={center} radius={filters.distanceMax}
                selectedHotel={selectedHotel} onSelectHotel={setSelectedHotel} favorites={favorites} />
            </div>
          </div>
        </div>
      </main>
      {showComparison && favoriteHotels.length > 0 && (
        <ComparisonView hotels={favoriteHotels} dateRange={dateRange} onRemove={toggleFavorite} onClose={() => setShowComparison(false)} />
      )}
    </div>
  );
}

export default App;