import { Heart, MapPin, GitCompare } from 'lucide-react';

interface HeaderProps {
  favoritesCount: number;
  onShowComparison: () => void;
  centerLocation: string;
  onLocationChange: (location: string) => void;
}

export function Header({ favoritesCount, onShowComparison, centerLocation, onLocationChange }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-[1800px] mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Philadelphia Wedding Hotels</h1>
              <p className="text-sm text-gray-500">Find the perfect room block for your guests</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg">
              <MapPin className="w-4 h-4 text-gray-500" />
              <select value={centerLocation} onChange={(e) => onLocationChange(e.target.value)}
                className="bg-transparent text-sm font-medium text-gray-700 focus:outline-none cursor-pointer">
                <optgroup label="Philadelphia">
                  <option value="center-city">Center City</option>
                  <option value="old-city">Old City</option>
                  <option value="rittenhouse">Rittenhouse Square</option>
                  <option value="university-city">University City</option>
                  <option value="airport">Airport Area</option>
                </optgroup>
                <optgroup label="Suburbs">
                  <option value="bensalem">Bensalem</option>
                  <option value="king-of-prussia">King of Prussia</option>
                  <option value="cherry-hill">Cherry Hill, NJ</option>
                </optgroup>
              </select>
            </div>
            {favoritesCount > 0 && (
              <button onClick={onShowComparison} className="btn-primary flex items-center gap-2">
                <GitCompare className="w-4 h-4" /> Compare ({favoritesCount})
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}